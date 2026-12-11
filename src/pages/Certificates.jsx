import { motion, useReducedMotion } from "motion/react";
import { useState } from "react";

export default function Certificates() {
  const [filter, setFilter] = useState("all");
  const shouldReduceMotion = useReducedMotion();

  const credentials = [
    {
      id: "techbridge",
      category: "awards",
      provider: "Women Techmakers & TechBridge Innovation Foundation",
      title: "Frontend Development Tech Mentorship Program 2026",
      subtitle: "Top-Performing Student · Frontend Track (Aug – Nov 2026)",
      pdfUrl: "/certificates/Nandi_Shandu_Frontend.png",
      downloadName: "Nandi_Shandu_Frontend_Mentorship_Certificate.png",
    },
    {
      id: "geekedon",
      category: "awards",
      provider: "Geekulcha",
      title: "Geeked-On Incubation Program",
      subtitle: "1st Place Award · Annual Geekulcha Hackathon 2026",
      pdfUrl: "/images/geekedon-certificate.jpeg",
      downloadName: "Nandi_Shandu_GeekedOn_Certificate.jpeg",
    },
    {
      id: "fnb-academy",
      category: "dev",
      provider: "FNB Academy",
      title: "FNB Academy Technical Training",
      subtitle: "Industry Preparation & App Development (FNB App of the Year Track)",
      pdfUrl: "/certificates/fnb-academy-certificate.pdf",
      downloadName: "Nandi_Shandu_FNB_Academy_Certificate.pdf",
    },
    {
      id: "cybersecurity",
      category: "security",
      provider: "Security",
      title: "Cybersecurity Certification",
      subtitle: "Foundations & Threat Defense",
      pdfUrl: "/certificates/cybersecurity-certificate.pdf",
      downloadName: "Nandi_Shandu_Cybersecurity_Certificate.pdf",
    },
    {
      id: "linux",
      category: "dev",
      provider: "Operating Systems",
      title: "Introduction to Linux",
      subtitle: "System Administration & CLI",
      pdfUrl: "/certificates/linux-certificate.pdf",
      downloadName: "Nandi_Shandu_Linux_Certificate.pdf",
    },
    {
      id: "cisco",
      category: "security",
      provider: "Cisco / Networking",
      title: "Cisco Packet Tracer",
      subtitle: "Network Architecture & Routing",
      pdfUrl: "/certificates/packet-tracer-certificate.pdf",
      downloadName: "Nandi_Shandu_Packet_Tracer_Certificate.pdf",
    },
  ];

  const filtered =
    filter === "all"
      ? credentials
      : credentials.filter((c) => c.category === filter);

  return (
    <div className="py-8 space-y-8 max-w-5xl mx-auto">
      <div>
        <p className="text-xs font-bold text-emerald-600 dark:text-emerald-400 tracking-widest uppercase">— CREDENTIALS</p>
        <h1 className="text-3xl sm:text-5xl font-extrabold text-zinc-900 dark:text-white tracking-tight mt-1">
          Verified <span className="text-emerald-600 dark:text-emerald-400">Certificates &amp; Awards.</span>
        </h1>
        <p className="text-sm sm:text-base text-zinc-600 dark:text-zinc-400 mt-2">
          Continuous technical training, networking credentials, and hackathon honors.
        </p>
      </div>

      <div className="flex flex-wrap gap-2">
        {[
          { label: "All", value: "all" },
          { label: "Security & Networking", value: "security" },
          { label: "Development & Systems", value: "dev" },
          { label: "Programs & Awards", value: "awards" },
        ].map((tab) => (
          <button
            key={tab.value}
            onClick={() => setFilter(tab.value)}
            className={`px-4 py-2 rounded-full text-xs font-semibold transition ${
              filter === tab.value
                ? "bg-emerald-600 text-white shadow-md shadow-emerald-600/20"
                : "bg-white/80 dark:bg-zinc-800/80 text-zinc-700 dark:text-zinc-300 border border-zinc-200 dark:border-zinc-700 hover:border-emerald-500"
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-12 gap-4">
        {filtered.map((item, index) => (
          <motion.div
            key={item.id}
            className={`p-6 rounded-3xl border border-zinc-200/80 dark:border-emerald-900/40 bg-white dark:bg-[#0b0f17] flex flex-col justify-between shadow-sm hover:border-emerald-500/50 transition ${index < 2 ? "md:col-span-6" : "md:col-span-4"}`}
            initial={shouldReduceMotion ? false : { opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.45, delay: Math.min(index * 0.06, 0.24) }}
          >
            <div className="space-y-2">
              <span className="text-xs font-bold text-emerald-600 dark:text-emerald-400 uppercase tracking-wide">
                {item.provider}
              </span>
              <h2 className="text-lg font-bold text-zinc-900 dark:text-white leading-snug">
                {item.title}
              </h2>
              <p className="text-xs text-zinc-500 dark:text-zinc-400 leading-relaxed">
                {item.subtitle}
              </p>
            </div>

            <div className="pt-4 mt-2 border-t border-zinc-100 dark:border-zinc-800/60">
              {item.inProgress ? (
                <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-800 text-emerald-800 dark:text-emerald-300 text-xs font-medium">
                  <span className="w-2 h-2 rounded-full bg-emerald-500 animate-ping" />
                  In Progress
                </span>
              ) : (
                <div className="flex items-center gap-3">
                  <a
                    href={item.pdfUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="text-xs font-semibold px-4 py-2 rounded-xl border border-zinc-200 dark:border-zinc-700 bg-white dark:bg-zinc-800 text-zinc-700 dark:text-zinc-300 hover:border-emerald-500 transition shadow-sm"
                  >
                    View
                  </a>
                  <a
                    href={item.pdfUrl}
                    download={item.downloadName}
                    className="text-xs font-semibold px-4 py-2 rounded-xl border border-zinc-200 dark:border-zinc-700 bg-white dark:bg-zinc-800 text-zinc-700 dark:text-zinc-300 hover:border-emerald-500 transition shadow-sm"
                  >
                    Download
                  </a>
                </div>
              )}
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}