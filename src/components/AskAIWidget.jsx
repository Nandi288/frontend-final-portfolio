import { useEffect, useRef, useState } from "react";
import { MessageCircle, Send, Sparkles, X } from "lucide-react";
import { useReducedMotion } from "motion/react";

const welcomeMessage = {
  id: "welcome",
  role: "assistant",
  content: "Hi! Ask me about Nandi's background, skills, projects, or experience.",
};

export default function AskAIWidget() {
  const [isOpen, setIsOpen] = useState(false);
  const [question, setQuestion] = useState("");
  const [messages, setMessages] = useState([welcomeMessage]);
  const [isLoading, setIsLoading] = useState(false);
  const shouldReduceMotion = useReducedMotion();
  const inputRef = useRef(null);
  const toggleButtonRef = useRef(null);
  const messagesEndRef = useRef(null);

  useEffect(() => {
    if (isOpen) inputRef.current?.focus();
  }, [isOpen]);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({
      behavior: shouldReduceMotion ? "auto" : "smooth",
      block: "end",
    });
  }, [isLoading, messages, shouldReduceMotion]);

  const closeWidget = () => {
    setIsOpen(false);
    toggleButtonRef.current?.focus();
  };

  const sendQuestion = async (event) => {
    event.preventDefault();
    const trimmedQuestion = question.trim();
    if (!trimmedQuestion || isLoading) return;

    const history = messages
      .filter((message) => message.id !== welcomeMessage.id && message.role !== "error")
      .slice(-6)
      .map(({ role, content }) => ({ role, content }));

    setMessages((current) => [
      ...current,
      { id: `${Date.now()}-question`, role: "user", content: trimmedQuestion },
    ]);
    setQuestion("");
    setIsLoading(true);

    try {
      const response = await fetch("/.netlify/functions/ask-ai", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ question: trimmedQuestion, history }),
      });

      let result;
      try {
        result = await response.json();
      } catch {
        throw new Error("The AI service returned an invalid response. Please try again.");
      }

      if (!response.ok || typeof result?.answer !== "string") {
        throw new Error(result?.error || "The AI assistant couldn't answer just now. Please try again.");
      }

      setMessages((current) => [
        ...current,
        { id: `${Date.now()}-answer`, role: "assistant", content: result.answer },
      ]);
    } catch (error) {
      setMessages((current) => [
        ...current,
        {
          id: `${Date.now()}-error`,
          role: "error",
          content: error instanceof Error ? error.message : "Something went wrong. Please try again.",
        },
      ]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <>
      {isOpen && (
        <section
          id="ask-ai-panel"
          role="dialog"
          aria-labelledby="ask-ai-title"
          aria-modal="false"
          className="fixed bottom-24 right-4 z-50 flex h-[min(34rem,calc(100dvh-7rem))] w-[calc(100vw-2rem)] max-w-sm flex-col overflow-hidden rounded-3xl border border-zinc-200 bg-white shadow-2xl shadow-zinc-950/20 dark:border-zinc-700 dark:bg-zinc-900"
          onKeyDown={(event) => {
            if (event.key === "Escape") closeWidget();
          }}
        >
          <div className="flex items-center justify-between bg-emerald-700 px-5 py-4 text-white">
            <div className="flex items-center gap-3">
              <span className="flex h-10 w-10 items-center justify-center rounded-2xl bg-white/15">
                <Sparkles size={20} aria-hidden="true" />
              </span>
              <div>
                <h2 id="ask-ai-title" className="font-bold">Ask AI About Nandi</h2>
                <p className="text-xs text-emerald-100">Portfolio assistant</p>
              </div>
            </div>
            <button
              type="button"
              onClick={closeWidget}
              className="rounded-xl p-2 text-white/90 transition hover:bg-white/15 hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-white"
              aria-label="Close chat"
            >
              <X size={20} aria-hidden="true" />
            </button>
          </div>

          <div
            className="flex-1 space-y-3 overflow-y-auto bg-zinc-50 p-4 dark:bg-zinc-950/60"
            role="log"
            aria-live="polite"
            aria-relevant="additions text"
            aria-label="Chat messages"
          >
            {messages.map((message) => (
              <div
                key={message.id}
                className={`flex ${message.role === "user" ? "justify-end" : "justify-start"}`}
              >
                <p
                  className={`max-w-[88%] whitespace-pre-wrap rounded-2xl px-4 py-3 text-sm leading-relaxed ${
                    message.role === "user"
                      ? "rounded-br-md bg-emerald-700 text-white"
                      : message.role === "error"
                        ? "rounded-bl-md border border-red-200 bg-red-50 text-red-800 dark:border-red-900 dark:bg-red-950/40 dark:text-red-200"
                        : "rounded-bl-md border border-zinc-200 bg-white text-zinc-700 shadow-sm dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-200"
                  }`}
                >
                  {message.content}
                </p>
              </div>
            ))}
            {isLoading && (
              <p className="w-fit rounded-2xl rounded-bl-md border border-zinc-200 bg-white px-4 py-3 text-sm text-zinc-500 shadow-sm dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-400">
                Thinking…
              </p>
            )}
            <div ref={messagesEndRef} />
          </div>

          <form onSubmit={sendQuestion} className="flex items-end gap-2 border-t border-zinc-200 bg-white p-3 dark:border-zinc-800 dark:bg-zinc-900">
            <label htmlFor="ask-ai-question" className="sr-only">Your question</label>
            <textarea
              id="ask-ai-question"
              ref={inputRef}
              value={question}
              onChange={(event) => setQuestion(event.target.value)}
              placeholder="Ask about Nandi..."
              maxLength={800}
              rows={1}
              className="max-h-24 min-h-11 flex-1 resize-y rounded-xl border border-zinc-200 bg-zinc-50 px-3 py-2.5 text-sm text-zinc-900 outline-none transition placeholder:text-zinc-400 focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20 dark:border-zinc-700 dark:bg-zinc-800 dark:text-white dark:placeholder:text-zinc-500"
            />
            <button
              type="submit"
              disabled={!question.trim() || isLoading}
              className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-emerald-700 text-white transition hover:bg-emerald-800 disabled:cursor-not-allowed disabled:opacity-50 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-600"
              aria-label="Send question"
            >
              <Send size={17} aria-hidden="true" />
            </button>
          </form>
        </section>
      )}

      <button
        ref={toggleButtonRef}
        type="button"
        onClick={() => setIsOpen((open) => !open)}
        className="fixed bottom-5 right-4 z-50 inline-flex items-center gap-2 rounded-full bg-emerald-700 px-4 py-3 text-sm font-bold text-white shadow-xl shadow-emerald-950/25 transition hover:-translate-y-0.5 hover:bg-emerald-800 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-600 sm:right-6"
        aria-expanded={isOpen}
        aria-controls={isOpen ? "ask-ai-panel" : undefined}
        aria-label={isOpen ? "Close Ask AI About Nandi" : "Ask AI About Nandi"}
      >
        {isOpen ? <X size={19} aria-hidden="true" /> : <MessageCircle size={19} aria-hidden="true" />}
        <span>Ask AI About Nandi</span>
      </button>
    </>
  );
}
