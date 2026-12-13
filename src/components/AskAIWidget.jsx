import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { ArrowUp, MessageCircle, Sparkles, X } from "lucide-react";

const CHAT_ENDPOINT = "/.netlify/functions/chat";
const CHAT_TIMEOUT_MS = 15_000;
const GENERIC_ERROR = "The AI Concierge is temporarily unavailable. Please try again.";

const suggestedPrompts = [
  "What is Nandi's role at CVSpan?",
  "Show her C# and React projects",
  "Tell me about her hackathon wins",
];

const welcomeMessage = {
  id: "welcome",
  role: "assistant",
  content: "Hi! I’m Nandi’s AI Concierge. What would you like to know about her?",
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

  const sendQuestion = async (rawQuestion) => {
    const trimmedQuestion = rawQuestion.trim();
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

    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), CHAT_TIMEOUT_MS);

    try {
      const response = await fetch(CHAT_ENDPOINT, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({ question: trimmedQuestion, history }),
        signal: controller.signal,
      });

      const rawBody = await response.text();
      let result = {};
      try {
        result = rawBody ? JSON.parse(rawBody) : {};
      } catch {
        // Not JSON (for example an HTML 404 page when the function isn't running).
      }

      if (!response.ok || typeof result?.answer !== "string") {
        console.error(
          `[AI Concierge] HTTP ${response.status}${result?.code ? ` (${result.code})` : ""}`,
          result?.detail ?? rawBody.slice(0, 200),
        );
        if (response.status === 404) {
          console.error(
            "[AI Concierge] The function was not found. Locally, run `netlify dev` and open http://localhost:8888 (plain `vite` does not serve Netlify functions).",
          );
        }
        throw new Error(result?.error || GENERIC_ERROR);
      }

      setMessages((current) => [
        ...current,
        { id: `${Date.now()}-answer`, role: "assistant", content: result.answer },
      ]);
    } catch (error) {
      let message = GENERIC_ERROR;
      if (error?.name === "AbortError") {
        console.error("[AI Concierge] Request timed out in the browser.");
        message = "The AI Concierge took too long to respond. Please try again.";
      } else if (error instanceof TypeError) {
        console.error("[AI Concierge] Network error:", error.message);
      } else if (error instanceof Error && error.message) {
        message = error.message;
      }
      setMessages((current) => [
        ...current,
        { id: `${Date.now()}-error`, role: "error", content: message },
      ]);
    } finally {
      clearTimeout(timeoutId);
      setIsLoading(false);
    }
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    sendQuestion(question);
  };

  const springTransition = shouldReduceMotion
    ? { duration: 0 }
    : { type: "spring", stiffness: 360, damping: 32 };

  return (
    <>
      <AnimatePresence>
        {isOpen && (
          <motion.aside
            id="ask-ai-panel"
            role="dialog"
            aria-labelledby="ask-ai-title"
            aria-modal="false"
            initial={shouldReduceMotion ? false : { opacity: 0, y: 24, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: 16, scale: 0.98 }}
            transition={springTransition}
            className="fixed bottom-24 right-4 z-50 flex h-[min(42rem,calc(100dvh-7rem))] w-[calc(100vw-2rem)] max-w-md flex-col overflow-hidden rounded-[28px] border border-zinc-200/90 bg-white/95 shadow-2xl shadow-zinc-950/20 backdrop-blur-xl dark:border-cyan-500/40 dark:bg-[#151e29]/95 dark:shadow-[0_0_50px_rgba(6,182,212,0.12)] sm:right-6"
            onKeyDown={(event) => {
              if (event.key === "Escape") closeWidget();
            }}
          >
            <div className="flex items-center justify-between border-b border-zinc-200/80 bg-gradient-to-r from-cyan-50 to-cyan-50/80 px-5 py-4 dark:border-cyan-500/40 dark:from-cyan-950/50 dark:to-cyan-950/30">
              <div className="flex items-center gap-3">
                <span className="flex h-11 w-11 items-center justify-center rounded-2xl border border-cyan-200/80 bg-white text-cyan-700 shadow-sm dark:border-cyan-500/40 dark:bg-[#151e29] dark:text-cyan-300">
                  <Sparkles size={20} aria-hidden="true" />
                </span>
                <div>
                  <h2 id="ask-ai-title" className="font-bold text-zinc-900 dark:text-white">
                    AI Concierge
                  </h2>
                  <p className="text-xs text-zinc-500 dark:text-zinc-400">
                    Ask about Nandi’s profile
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={closeWidget}
                className="rounded-xl p-2 text-zinc-500 transition hover:bg-white hover:text-zinc-900 focus-visible:outline focus-visible:outline-2 focus-visible:outline-cyan-500 dark:text-zinc-400 dark:hover:bg-zinc-800 dark:hover:text-white"
                aria-label="Close AI Concierge"
              >
                <X size={20} aria-hidden="true" />
              </button>
            </div>

            <div
              className="flex-1 space-y-4 overflow-y-auto bg-zinc-50/80 p-4 dark:bg-zinc-950/60 sm:p-5"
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
                        ? "rounded-br-md bg-cyan-600 text-white shadow-sm shadow-cyan-900/10"
                        : message.role === "error"
                          ? "rounded-bl-md border border-rose-200 bg-rose-50 text-rose-800 dark:border-rose-900/70 dark:bg-rose-950/40 dark:text-rose-200"
                          : "rounded-bl-md border border-zinc-200/80 bg-white text-zinc-700 shadow-sm dark:border-zinc-800 dark:bg-[#151e29] dark:text-zinc-200"
                    }`}
                  >
                    {message.content}
                  </p>
                </div>
              ))}

              {messages.length === 1 && !isLoading && (
                <div className="flex flex-wrap gap-2 pt-1">
                  {suggestedPrompts.map((prompt) => (
                    <button
                      key={prompt}
                      type="button"
                      onClick={() => sendQuestion(prompt)}
                      className="rounded-full border border-cyan-200 bg-white px-3 py-2 text-left text-xs font-medium text-cyan-800 transition hover:border-cyan-400 hover:bg-cyan-50 focus-visible:outline focus-visible:outline-2 focus-visible:outline-cyan-500 dark:border-cyan-500/40 dark:bg-[#151e29] dark:text-cyan-200 dark:hover:border-cyan-700 dark:hover:bg-cyan-950/60"
                    >
                      {prompt}
                    </button>
                  ))}
                </div>
              )}

              {isLoading && (
                <div className="flex items-center gap-2" role="status" aria-label="AI Concierge is typing">
                  <span className="sr-only">AI Concierge is typing</span>
                  <div className="flex items-center gap-1 rounded-2xl rounded-bl-md border border-zinc-200/80 bg-white px-4 py-3 dark:border-zinc-800 dark:bg-[#151e29]">
                    {[0, 1, 2].map((dot) => (
                      <motion.span
                        key={dot}
                        className="h-2 w-2 rounded-full bg-cyan-600 dark:bg-cyan-400"
                        animate={shouldReduceMotion ? {} : { y: [0, -4, 0], opacity: [0.45, 1, 0.45] }}
                        transition={{
                          duration: 0.8,
                          repeat: shouldReduceMotion ? 0 : Infinity,
                          delay: dot * 0.12,
                          ease: "easeInOut",
                        }}
                      />
                    ))}
                  </div>
                </div>
              )}
              <div ref={messagesEndRef} />
            </div>

            <form
              onSubmit={handleSubmit}
              className="flex items-end gap-2 border-t border-zinc-200/80 bg-white/90 p-3 backdrop-blur-xl dark:border-zinc-800 dark:bg-[#151e29]/95 sm:p-4"
            >
              <label htmlFor="ask-ai-question" className="sr-only">
                Your question
              </label>
              <textarea
                id="ask-ai-question"
                ref={inputRef}
                value={question}
                onChange={(event) => setQuestion(event.target.value)}
                placeholder="Ask a question..."
                maxLength={800}
                rows={1}
                className="max-h-28 min-h-11 flex-1 resize-y rounded-2xl border border-zinc-200 bg-zinc-50 px-4 py-3 text-sm text-zinc-900 outline-none transition placeholder:text-zinc-400 focus:border-cyan-500 focus:ring-2 focus:ring-cyan-500/15 dark:border-zinc-700 dark:bg-[#151e29] dark:text-white dark:placeholder:text-zinc-500"
              />
              <button
                type="submit"
                disabled={!question.trim() || isLoading}
                className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-cyan-600 text-white shadow-md shadow-cyan-900/15 transition hover:bg-cyan-800 disabled:cursor-not-allowed disabled:opacity-45 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-500"
                aria-label="Send question"
              >
                <ArrowUp size={19} aria-hidden="true" />
              </button>
            </form>
          </motion.aside>
        )}
      </AnimatePresence>

      <motion.button
        ref={toggleButtonRef}
        type="button"
        onClick={() => setIsOpen((open) => !open)}
        whileHover={shouldReduceMotion ? undefined : { y: -2 }}
        whileTap={shouldReduceMotion ? undefined : { scale: 0.97 }}
        transition={springTransition}
        className="fixed bottom-5 right-4 z-50 inline-flex items-center gap-2 rounded-full border border-cyan-500/20 bg-cyan-600 px-4 py-3 text-sm font-bold text-white shadow-xl shadow-cyan-950/25 backdrop-blur-xl hover:bg-cyan-800 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-500 sm:right-6"
        aria-expanded={isOpen}
        aria-controls={isOpen ? "ask-ai-panel" : undefined}
        aria-label={isOpen ? "Close AI Concierge" : "Ask AI About Nandi"}
      >
        {isOpen ? <X size={19} aria-hidden="true" /> : <MessageCircle size={19} aria-hidden="true" />}
        <span>Ask AI About Nandi</span>
      </motion.button>
    </>
  );
}
