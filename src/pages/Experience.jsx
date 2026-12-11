import { motion, useReducedMotion } from "motion/react";
import { experiences } from "../data/experience";

export default function Experience() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <div className="py-8 space-y-8 max-w-5xl mx-auto">
      <div>
        <p className="text-xs font-bold text-cyan-600 dark:text-cyan-400 tracking-widest uppercase">MILESTONES</p>
        <h1 className="text-3xl sm:text-5xl font-extrabold text-zinc-900 dark:text-white tracking-tight mt-1">
          Experience &amp; <span className="text-cyan-600 dark:text-cyan-400">Hackathons.</span>
        </h1>
        <p className="text-sm sm:text-base text-zinc-600 dark:text-zinc-400 mt-2">
          An overview of software engineering roles, national delegations, collaborative sprint teams, and hackathons.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-12 gap-4">
        {experiences.map((exp, index) => (
          <motion.div
            key={exp.id}
            className={`p-6 sm:p-8 rounded-3xl border transition duration-200 ${
              exp.isOngoing
                ? "bg-cyan-50 dark:bg-[#151e29] border-cyan-300 dark:border-cyan-500/40 shadow-lg shadow-cyan-500/5"
                : "bg-white dark:bg-[#151e29] border-zinc-200/80 dark:border-cyan-500/40 hover:border-cyan-500/50 shadow-sm"
            } ${index === 0 ? "md:col-span-12" : "md:col-span-6"}`}
            initial={shouldReduceMotion ? false : { opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.45, delay: Math.min(index * 0.06, 0.24) }}
          >
            <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4">
              <div>
                <span className="text-xs font-bold text-cyan-600 dark:text-cyan-400 uppercase tracking-wide">
                  {exp.organization}
                </span>
                <h2 className="text-xl font-bold text-zinc-900 dark:text-white mt-0.5">
                  {exp.role}
                </h2>
                <p className="text-xs text-zinc-400 dark:text-zinc-500 mt-0.5">{exp.period}</p>
              </div>
              <span
                className={`self-start px-3.5 py-1 rounded-full text-xs font-bold border ${
                  exp.isOngoing
                    ? "bg-cyan-100 dark:bg-cyan-950/60 text-cyan-800 dark:text-cyan-300 border-cyan-300 dark:border-cyan-500/40"
                    : "bg-cyan-50 dark:bg-cyan-950/60 text-cyan-700 dark:text-cyan-400 border-cyan-200 dark:border-cyan-500/40"
                }`}
              >
                {exp.badge}
              </span>
            </div>

            <p className="text-sm text-zinc-600 dark:text-zinc-400 leading-relaxed mt-4">
              {exp.description}
            </p>

            <div className="flex flex-wrap gap-2 pt-4 mt-4 border-t border-zinc-100 dark:border-zinc-800/60">
              {exp.highlights.map((highlight) => (
                <span
                  key={highlight}
                  className="text-xs px-3 py-1 rounded-lg bg-zinc-100 dark:bg-zinc-800/80 text-zinc-700 dark:text-zinc-300 font-medium"
                >
                  {highlight}
                </span>
              ))}
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}