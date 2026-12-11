import { Fragment } from "react";
import { motion, useReducedMotion } from "motion/react";
import { Link } from "react-router-dom";
import { projects } from "../data/projects";
import { experiences } from "../data/experience";

const heroWords = ["Full-Stack", "&", ".NET", "Developer"];
const headlineVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.12 } },
};
const wordVariants = {
  hidden: { opacity: 0, y: 14 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.45, ease: "easeOut" },
  },
};

const techStack = [
  { name: "React", badge: "⚛️" },
  { name: "C#", badge: "C#" },
  { name: "ASP.NET Core", badge: ".NET" },
  { name: "Azure", badge: "☁️" },
  { name: "SQL Server", badge: "🗄️" },
  { name: "JavaScript", badge: "JS" },
];

export default function Home() {
  const featuredProjects = projects.filter((p) => p.featured).slice(0, 3);
  const topProject = featuredProjects[0];
  const shouldReduceMotion = useReducedMotion();

  return (
    <div className="space-y-12 py-6">
      {/* Top 3-Column Bento Grid */}
      <section className="relative grid grid-cols-1 lg:grid-cols-12 gap-4">
        <div className="absolute top-0 right-1/4 w-80 h-80 bg-emerald-500/10 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute bottom-0 left-1/4 w-72 h-72 bg-teal-500/10 rounded-full blur-3xl pointer-events-none" />

        {/* COLUMN 1: Profile Card + Tech Stack Bento (4 cols) */}
        <div className="relative z-10 lg:col-span-4 flex flex-col gap-4">
          <motion.div
            className="flex flex-col justify-between gap-5 rounded-3xl border border-zinc-200 bg-white p-6 shadow-sm dark:border-emerald-500/40 dark:bg-[#0b0f17] dark:shadow-[0_0_35px_rgba(16,185,129,0.1)]"
            initial={shouldReduceMotion ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45 }}
          >
            <div className="space-y-4">
              <div className="mx-auto h-36 w-36 rounded-2xl bg-gradient-to-br from-emerald-400 via-emerald-100 to-teal-400 p-1 shadow-lg shadow-emerald-600/15 dark:from-emerald-400 dark:via-zinc-800 dark:to-teal-400 lg:mx-0">
                <img
                  src="/images/profile.jpg"
                  alt="Nandi-Gabriella Shandu"
                  className="h-full w-full rounded-[14px] object-cover object-top"
                />
              </div>

              <div className="space-y-1 text-center lg:text-left">
                <p className="text-sm font-medium text-zinc-500 dark:text-zinc-400">
                  Hi I am
                </p>
                <h1 className="text-2xl font-extrabold tracking-tight text-zinc-900 dark:text-white sm:text-3xl">
                  Nandi-Gabriella Shandu
                </h1>
                <motion.p
                  className="pt-0.5 text-xl font-extrabold leading-tight tracking-tight text-emerald-600 dark:text-emerald-400 sm:text-2xl"
                  variants={headlineVariants}
                  initial={shouldReduceMotion ? false : "hidden"}
                  animate="visible"
                >
                  {heroWords.map((word, index) => (
                    <Fragment key={word}>
                      {index > 0 && " "}
                      <motion.span className="inline-block" variants={wordVariants}>
                        {word}
                      </motion.span>
                    </Fragment>
                  ))}
                </motion.p>
              </div>

              <div className="inline-flex w-fit items-center gap-2 rounded-full border border-emerald-200 bg-emerald-50 px-3 py-1 text-[11px] font-semibold text-emerald-800 dark:border-emerald-500/30 dark:bg-emerald-950/50 dark:text-emerald-200">
                <span className="h-2 w-2 rounded-full bg-emerald-500 animate-pulse" />
                Incoming Intern @ CVSpan · Jan 2027
              </div>

              <p className="text-xs leading-relaxed text-zinc-600 dark:text-zinc-300 sm:text-sm">
                ICT Application Development graduate from Durban University of Technology and incoming Frontend Software Engineering Intern at CVSpan, starting January 2027. Specializing in C#, ASP.NET Core MVC, React, SQL Server, and Microsoft Azure cloud solutions.
              </p>
            </div>

            <div className="flex flex-wrap gap-2.5 pt-1">
              <Link
                to="/contact"
                className="flex-1 text-center rounded-xl bg-emerald-600 px-4 py-2.5 text-xs font-bold text-white shadow-md shadow-emerald-600/25 transition hover:bg-emerald-700 active:scale-95"
              >
                Hire Me
              </Link>
              <a
                href="/Nandi_Gabriella_Shandu_Resume.pdf"
                download
                className="flex-1 text-center rounded-xl border border-zinc-200 bg-white px-4 py-2.5 text-xs font-semibold text-zinc-800 shadow-sm transition hover:border-emerald-500 active:scale-95 dark:border-zinc-700 dark:bg-zinc-900/80 dark:text-zinc-200"
              >
                Download CV
              </a>
            </div>
          </motion.div>

          {/* Tech Stack Tile */}
          <motion.div
            className="rounded-3xl border border-zinc-200 bg-white p-5 shadow-sm dark:border-zinc-800 dark:bg-[#0b0f17]"
            initial={shouldReduceMotion ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.06 }}
          >
            <p className="text-[11px] font-bold uppercase tracking-wider text-zinc-400 dark:text-zinc-500 mb-3">
              Core Tech Stack
            </p>
            <div className="grid grid-cols-3 gap-2">
              {techStack.map((tech) => (
                <div
                  key={tech.name}
                  className="flex flex-col items-center justify-center gap-1 rounded-2xl border border-zinc-200/80 bg-zinc-50/80 p-2.5 text-center dark:border-zinc-800 dark:bg-zinc-900/80"
                >
                  <span className="text-xs font-extrabold text-emerald-600 dark:text-emerald-400">
                    {tech.badge}
                  </span>
                  <span className="text-[11px] font-semibold text-zinc-700 dark:text-zinc-300">
                    {tech.name}
                  </span>
                </div>
              ))}
            </div>
          </motion.div>
        </div>

        {/* COLUMN 2: Featured Spotlight + Track Record Stats (4 cols) */}
        <div className="relative z-10 lg:col-span-4 flex flex-col gap-4">
          {topProject && (
            <motion.div
              className="flex-1 flex flex-col justify-between rounded-3xl border border-zinc-200 bg-white overflow-hidden shadow-sm dark:border-zinc-800 dark:bg-[#0b0f17]"
              initial={shouldReduceMotion ? false : { opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.1 }}
            >
              <div>
                <div className="h-44 bg-zinc-100 dark:bg-zinc-800 border-b border-zinc-200/80 dark:border-zinc-800 overflow-hidden">
                  <img
                    src={topProject.image}
                    alt={topProject.title}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="p-5 space-y-2">
                  <span className="text-[11px] font-bold uppercase tracking-wider text-emerald-600 dark:text-emerald-400">
                    Featured Project
                  </span>
                  <h2 className="text-xl font-extrabold text-zinc-900 dark:text-white">
                    {topProject.title}
                  </h2>
                  <p className="text-xs leading-relaxed text-zinc-600 dark:text-zinc-400 line-clamp-3">
                    {topProject.description}
                  </p>
                </div>
              </div>
              <div className="px-5 pb-5 flex items-center justify-between">
                <Link
                  to={`/projects/${topProject.id}`}
                  className="text-xs font-bold text-emerald-600 dark:text-emerald-400 hover:underline"
                >
                  Open Case Study &rarr;
                </Link>
                <Link
                  to="/projects"
                  className="text-xs font-semibold text-zinc-500 hover:text-zinc-800 dark:text-zinc-400 dark:hover:text-white"
                >
                  All Systems ({projects.length})
                </Link>
              </div>
            </motion.div>
          )}

          {/* 3-Column Metrics Bento Strip */}
          <motion.div
            className="grid grid-cols-3 gap-3"
            initial={shouldReduceMotion ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.14 }}
          >
            <div className="rounded-2xl border border-zinc-200 bg-white p-4 text-center shadow-sm dark:border-zinc-800 dark:bg-[#0b0f17]">
              <p className="text-2xl font-extrabold text-emerald-600 dark:text-emerald-400">4+</p>
              <p className="text-[11px] font-medium text-zinc-500 dark:text-zinc-400 mt-0.5">Hackathons</p>
            </div>
            <div className="rounded-2xl border border-zinc-200 bg-white p-4 text-center shadow-sm dark:border-zinc-800 dark:bg-[#0b0f17]">
              <p className="text-2xl font-extrabold text-zinc-900 dark:text-white">5+</p>
              <p className="text-[11px] font-medium text-zinc-500 dark:text-zinc-400 mt-0.5">Systems Built</p>
            </div>
            <div className="rounded-2xl border border-zinc-200 bg-white p-4 text-center shadow-sm dark:border-zinc-800 dark:bg-[#0b0f17]">
              <p className="text-2xl font-extrabold text-emerald-600 dark:text-emerald-400">1st</p>
              <p className="text-[11px] font-medium text-zinc-500 dark:text-zinc-400 mt-0.5">Place Award</p>
            </div>
          </motion.div>
        </div>

        {/* COLUMN 3: Education & Career Timeline Bento (4 cols) */}
        <motion.div
          className="relative z-10 lg:col-span-4 flex flex-col justify-between rounded-3xl border border-zinc-200 bg-white p-6 shadow-sm dark:border-zinc-800 dark:bg-[#0b0f17]"
          initial={shouldReduceMotion ? false : { opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, delay: 0.16 }}
        >
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="text-base font-extrabold text-zinc-900 dark:text-white">
                Education &amp; Career Timeline
              </h2>
              <Link
                to="/experience"
                className="text-xs font-semibold text-emerald-600 dark:text-emerald-400 hover:underline"
              >
                Full View &rarr;
              </Link>
            </div>

            <div className="space-y-3">
              <div className="rounded-2xl border border-zinc-200/80 bg-zinc-50/70 p-3.5 dark:border-zinc-800 dark:bg-zinc-900/70">
                <span className="text-[11px] font-bold uppercase tracking-wide text-emerald-600 dark:text-emerald-400">
                  Durban University of Technology
                </span>
                <p className="text-sm font-bold text-zinc-900 dark:text-white mt-0.5">
                  ICT Application Development Diploma
                </p>
                <p className="text-xs text-zinc-500 dark:text-zinc-400 mt-0.5">
                  Graduate · Application Development
                </p>
              </div>

              {experiences.slice(0, 3).map((exp) => (
                <div
                  key={exp.id}
                  className="rounded-2xl border border-zinc-200/80 bg-zinc-50/70 p-3.5 dark:border-zinc-800 dark:bg-zinc-900/70"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-[11px] font-bold uppercase tracking-wide text-emerald-600 dark:text-emerald-400">
                      {exp.organization}
                    </span>
                    <span className="text-[10px] font-semibold px-2 py-0.5 rounded-full bg-emerald-50 text-emerald-700 dark:bg-emerald-950/60 dark:text-emerald-300">
                      {exp.badge}
                    </span>
                  </div>
                  <p className="text-sm font-bold text-zinc-900 dark:text-white mt-0.5">
                    {exp.role}
                  </p>
                  <p className="text-xs text-zinc-500 dark:text-zinc-400 mt-0.5">
                    {exp.period}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div className="pt-4 mt-4 border-t border-zinc-100 dark:border-zinc-800 flex items-center justify-between text-xs">
            <span className="text-zinc-500 dark:text-zinc-400">Certifications &amp; Badges</span>
            <Link
              to="/certificates"
              className="font-bold text-emerald-600 dark:text-emerald-400 hover:underline"
            >
              View Certificates &rarr;
            </Link>
          </div>
        </motion.div>
      </section>

      {/* Experience & Hackathons Section */}
      <section className="space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2 border-b border-zinc-200/80 dark:border-zinc-800 pb-4">
          <div>
            <p className="text-xs font-bold text-emerald-600 dark:text-emerald-400 tracking-widest uppercase">
              TRACK RECORD
            </p>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-zinc-900 dark:text-white tracking-tight mt-1">
              Experience &amp; Hackathons
            </h2>
          </div>
          <Link
            to="/experience"
            className="text-xs sm:text-sm font-semibold text-emerald-600 dark:text-emerald-400 hover:underline"
          >
            View Detailed Timeline &rarr;
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {experiences.map((exp) => (
            <motion.div
              key={exp.id}
              className={`p-6 rounded-3xl border transition duration-200 flex flex-col justify-between ${
                exp.isOngoing
                  ? "bg-emerald-50/70 dark:bg-zinc-900/80 border-emerald-300 dark:border-emerald-800/70 shadow-sm"
                  : "bg-white dark:bg-[#0b0f17] border-zinc-200/80 dark:border-zinc-800 hover:border-emerald-500/50 shadow-sm"
              }`}
              initial={shouldReduceMotion ? false : { opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.45 }}
            >
              <div className="space-y-3">
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <span className="text-xs font-bold text-emerald-600 dark:text-emerald-400 uppercase tracking-wide">
                      {exp.organization}
                    </span>
                    <h3 className="text-lg font-bold text-zinc-900 dark:text-white mt-0.5">
                      {exp.role}
                    </h3>
                    <p className="text-xs text-zinc-400 dark:text-zinc-500">{exp.period}</p>
                  </div>
                  <span
                    className={`shrink-0 px-3 py-1 rounded-full text-[11px] font-bold border ${
                      exp.isOngoing
                        ? "bg-emerald-100 dark:bg-emerald-950/60 text-emerald-800 dark:text-emerald-300 border-emerald-300 dark:border-emerald-800"
                        : "bg-emerald-50 dark:bg-emerald-950/40 text-emerald-700 dark:text-emerald-400 border-emerald-200 dark:border-emerald-800/40"
                    }`}
                  >
                    {exp.badge}
                  </span>
                </div>

                <p className="text-xs sm:text-sm text-zinc-600 dark:text-zinc-400 leading-relaxed">
                  {exp.description}
                </p>
              </div>

              <div className="flex flex-wrap gap-1.5 pt-4 mt-4 border-t border-zinc-100 dark:border-zinc-800/60">
                {exp.highlights.map((highlight) => (
                  <span
                    key={highlight}
                    className="text-[11px] px-2.5 py-0.5 rounded-lg bg-zinc-100 dark:bg-zinc-800/80 text-zinc-700 dark:text-zinc-300 font-medium"
                  >
                    {highlight}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Featured Projects Showcase */}
      <section className="space-y-6">
        <div className="flex items-center justify-between border-b border-zinc-200/80 dark:border-zinc-800 pb-4">
          <div>
            <p className="text-xs font-bold text-emerald-600 dark:text-emerald-400 tracking-widest uppercase">
              PORTFOLIO
            </p>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-zinc-900 dark:text-white tracking-tight mt-1">
              Featured Systems
            </h2>
          </div>
          <Link
            to="/projects"
            className="text-sm font-semibold text-emerald-600 dark:text-emerald-400 hover:underline"
          >
            View All Projects &rarr;
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {featuredProjects.map((project, index) => (
            <motion.div
              key={project.id}
              className="group border border-zinc-200/80 dark:border-emerald-900/40 rounded-3xl overflow-hidden bg-white dark:bg-[#0b0f17] flex flex-col justify-between shadow-sm hover:shadow-lg hover:border-emerald-500/50 transition duration-200"
              initial={shouldReduceMotion ? false : { opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: Math.min(index * 0.08, 0.24), ease: "easeOut" }}
            >
              <div>
                <div className="h-44 bg-zinc-100 dark:bg-zinc-800 border-b border-zinc-200/80 dark:border-zinc-800 overflow-hidden">
                  <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition duration-300"
                  />
                </div>
                <div className="p-5 space-y-2">
                  <span className="text-[11px] font-bold text-emerald-600 dark:text-emerald-400 uppercase tracking-wide">
                    {project.tagline}
                  </span>
                  <h3 className="text-lg font-bold text-zinc-900 dark:text-white">
                    {project.title}
                  </h3>
                  <p className="text-xs text-zinc-600 dark:text-zinc-400 line-clamp-3 leading-relaxed">
                    {project.description}
                  </p>
                </div>
              </div>
              <div className="p-5 pt-0">
                <Link
                  to={`/projects/${project.id}`}
                  className="text-xs font-bold text-emerald-600 dark:text-emerald-400 hover:underline inline-flex items-center gap-1"
                >
                  Case Study &rarr;
                </Link>
              </div>
            </motion.div>
          ))}
        </div>
      </section>
    </div>
  );
}