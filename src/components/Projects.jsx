import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import {
  Blocks,
  Bot,
  CalendarCheck,
  ChevronDown,
  ExternalLink,
  Github,
  Hospital,
  Landmark,
  LayoutDashboard,
  ListTodo,
  UserRound,
} from "lucide-react";
import { projects } from "../data";
import { Reveal, Section } from "./ui";

const icons = {
  finance: Landmark,
  calendar: CalendarCheck,
  bot: Bot,
  chart: LayoutDashboard,
  blocks: Blocks,
  tasks: ListTodo,
  profile: UserRound,
  hospital: Hospital,
};

function ProjectCard({ project, index, featured }) {
  const Icon = icons[project.icon] || LayoutDashboard;
  const isLead = project.title === "Finance ERP Development";

  return (
    <Reveal delay={Math.min(index, 3) * 0.07} className={`h-full ${isLead ? "md:col-span-2" : ""}`}>
      <motion.article
        whileHover={{ y: -5 }}
        transition={{ type: "spring", stiffness: 290, damping: 25 }}
        className={`project-card group relative h-full overflow-hidden rounded-[1.65rem] border border-white/[0.085] bg-[#11121a]/75 p-6 shadow-lg shadow-black/10 backdrop-blur-xl transition-colors duration-300 hover:border-violet-200/20 sm:p-7 ${isLead ? "lg:p-8" : ""}`}
      >
        <div className="project-card-glow pointer-events-none absolute -right-24 -top-24 h-64 w-64 rounded-full opacity-0 blur-[75px] transition-opacity duration-500 group-hover:opacity-100" aria-hidden="true" />

        <div className={`relative ${isLead ? "grid gap-8 lg:grid-cols-[0.86fr_1.14fr] lg:items-center" : ""}`}>
          <div className={isLead ? "lg:py-2" : ""}>
            <div className="flex items-start justify-between gap-4">
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl border border-violet-200/15 bg-gradient-to-br from-violet-300/[0.12] to-cyan-300/[0.06] text-violet-100 transition duration-300 group-hover:scale-105 group-hover:border-violet-200/30 group-hover:text-cyan-100">
                <Icon size={22} strokeWidth={1.7} />
              </div>
              {featured && (
                <span className="rounded-full border border-cyan-200/15 bg-cyan-200/[0.055] px-3 py-1.5 text-[10px] font-semibold uppercase tracking-[0.15em] text-cyan-100/80">
                  Featured
                </span>
              )}
            </div>
            <p className="mt-6 text-[10px] font-semibold uppercase tracking-[0.2em] text-slate-500">
              {project.tags.slice(0, 2).join(" · ")}
            </p>
            <h3 className={`mt-2 font-display font-medium tracking-tight text-white ${isLead ? "text-2xl sm:text-3xl" : "text-xl"}`}>
              {project.title}
            </h3>
            <p className="mt-3 text-sm leading-7 text-slate-400">{project.summary}</p>

            <ul className={`mt-4 space-y-2 text-[13px] leading-6 text-slate-400 ${isLead ? "lg:mt-5" : ""}`}>
              {project.highlights.map((highlight) => (
                <li key={highlight} className="flex gap-2.5">
                  <span className="mt-[9px] h-1 w-1 shrink-0 rounded-full bg-gradient-to-r from-violet-300 to-cyan-300" />
                  <span>{highlight}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className={`relative ${isLead ? "lg:pl-2" : ""}`}>
            {isLead && (
              <div className="project-art relative flex min-h-44 items-center justify-center overflow-hidden rounded-2xl border border-white/[0.07] bg-[#0c0d14] p-6 sm:min-h-52">
                <div className="absolute inset-0 opacity-70" aria-hidden="true">
                  <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_50%_100%,rgba(124,92,255,0.24),transparent_65%)]" />
                  <div className="project-art-grid absolute inset-0" />
                </div>
                <motion.div
                  aria-hidden="true"
                  className="absolute h-40 w-40 rounded-full border border-violet-200/15 sm:h-48 sm:w-48"
                  animate={{ rotate: 360 }}
                  transition={{ duration: 48, repeat: Infinity, ease: "linear" }}
                >
                  <span className="absolute -left-1 top-1/2 h-2 w-2 rounded-full bg-violet-200 shadow-[0_0_12px_rgba(196,181,253,0.8)]" />
                  <span className="absolute right-8 top-0 h-1.5 w-1.5 rounded-full bg-cyan-200 shadow-[0_0_10px_rgba(103,232,249,0.8)]" />
                </motion.div>
                <span className="absolute left-4 top-6 rounded-full border border-white/[0.08] bg-[#10111a]/80 px-3 py-1.5 text-[10px] text-slate-300 backdrop-blur sm:left-8">
                  Chart of Accounts
                </span>
                <span className="absolute bottom-6 right-4 rounded-full border border-white/[0.08] bg-[#10111a]/80 px-3 py-1.5 text-[10px] text-slate-300 backdrop-blur sm:bottom-8 sm:right-8">
                  Journal posting
                </span>
                <span className="relative z-10 flex h-16 w-16 items-center justify-center rounded-2xl border border-violet-200/20 bg-[#141520]/85 text-violet-100 shadow-[0_0_50px_rgba(139,92,246,0.18)] backdrop-blur">
                  <Landmark size={27} strokeWidth={1.4} />
                </span>
              </div>
            )}

            <ul className={`flex flex-wrap gap-2 ${isLead ? "mt-5" : "mt-6"}`}>
              {project.tags.map((tag) => (
                <li key={tag} className="rounded-lg border border-white/[0.075] bg-white/[0.035] px-2.5 py-1.5 text-[11px] text-slate-300">
                  {tag}
                </li>
              ))}
            </ul>

            {(project.repo || project.live) && (
              <div className="mt-5 flex flex-wrap gap-4 text-sm font-medium">
                {project.repo && (
                  <a href={project.repo} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 text-violet-200 transition-colors hover:text-white">
                    <Github size={15} /> Source code
                  </a>
                )}
                {project.live && (
                  <a href={project.live} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 text-cyan-200 transition-colors hover:text-white">
                    <ExternalLink size={15} /> Live demo
                  </a>
                )}
              </div>
            )}
          </div>
        </div>
      </motion.article>
    </Reveal>
  );
}

export default function Projects() {
  const [showAll, setShowAll] = useState(false);
  const featuredProjects = projects.filter((project) => project.featured);
  const additionalProjects = projects.filter((project) => !project.featured);

  return (
    <Section id="projects" eyebrow="Selected work" title="Projects built for real use">
      <p className="mb-8 max-w-2xl text-sm leading-7 text-slate-400 sm:text-base">
        A selection of backend, AI, and business workflow projects. Company work is described at a high level; no confidential implementation details are included.
      </p>
      <div className="grid gap-4 md:grid-cols-2">
        {featuredProjects.map((project, index) => (
          <ProjectCard key={project.title} project={project} index={index} featured />
        ))}
      </div>

      {additionalProjects.length > 0 && (
        <div className="mt-8">
          <button
            type="button"
            aria-expanded={showAll}
            aria-controls={showAll ? "additional-projects" : undefined}
            onClick={() => setShowAll((visible) => !visible)}
            className="group inline-flex items-center gap-2 rounded-xl border border-white/10 bg-white/[0.035] px-4 py-3 text-sm font-medium text-slate-200 transition hover:border-violet-200/20 hover:bg-white/[0.06]"
          >
            {showAll ? "Show fewer projects" : "Explore more projects"}
            <ChevronDown size={15} className={`transition-transform ${showAll ? "rotate-180" : "group-hover:translate-y-0.5"}`} />
          </button>
          <AnimatePresence initial={false}>
            {showAll && (
              <motion.div
                id="additional-projects"
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: "auto" }}
                exit={{ opacity: 0, height: 0 }}
                transition={{ duration: 0.35, ease: "easeInOut" }}
                className="overflow-hidden"
              >
                <div className="grid gap-4 pt-8 md:grid-cols-2">
                  {additionalProjects.map((project, index) => (
                    <ProjectCard key={project.title} project={project} index={index} />
                  ))}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      )}
    </Section>
  );
}
