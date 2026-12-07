import { motion } from "motion/react";
import {
  ArrowUpRight,
  Braces,
  Database,
  MapPin,
  ServerCog,
  Workflow,
} from "lucide-react";
import { about, profile } from "../data";
import { Reveal, Section } from "./ui";

const focusAreas = [
  { title: "Python", detail: "Backend applications", Icon: Braces },
  { title: "FastAPI & Django", detail: "APIs and web systems", Icon: ServerCog },
  { title: "Laravel", detail: "ERP functionality", Icon: Workflow },
  { title: "MySQL & PostgreSQL", detail: "Database-driven systems", Icon: Database },
];

export default function About() {
  return (
    <Section id="about" eyebrow="A little about me" title="Engineering with intention">
      <div className="about-layout grid gap-4 lg:grid-cols-[1.2fr_0.8fr]">
        <Reveal className="h-full">
          <motion.article
            whileHover={{ y: -3 }}
            transition={{ type: "spring", stiffness: 300, damping: 26 }}
            className="about-card about-intro-card relative h-full overflow-hidden rounded-[1.7rem] p-6 sm:p-8 lg:p-9"
          >
            <div className="about-card-glow pointer-events-none absolute -right-24 -top-28 h-72 w-72 rounded-full" aria-hidden="true" />
            <div className="relative">
              <div className="flex items-center gap-3">
                <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-violet-200/15 bg-violet-200/[0.07] text-violet-100">
                  <Braces size={19} />
                </span>
                <span className="bento-kicker">ABOUT ASMINA</span>
              </div>

              <p className="mt-7 max-w-2xl font-display text-xl font-medium leading-8 tracking-tight text-white sm:text-2xl sm:leading-9">
                Backend applications, APIs, and AI-driven solutions built with Python.
              </p>
              <p className="mt-5 max-w-2xl text-sm leading-7 text-slate-300 sm:text-base sm:leading-8">
                {about[0]}
              </p>
              <p className="mt-4 max-w-2xl text-sm leading-7 text-slate-400 sm:text-base sm:leading-8">
                {about[1]}
              </p>

              <div className="mt-7 flex flex-wrap gap-2">
                {["Backend development", "RESTful APIs", "Automation", "ERP systems"].map((item) => (
                  <span key={item} className="about-topic rounded-full border border-white/[0.08] bg-white/[0.035] px-3.5 py-2 text-xs text-slate-300">
                    {item}
                  </span>
                ))}
              </div>

              <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-white/[0.08] pt-5">
                <p className="inline-flex items-center gap-2 text-sm text-slate-400">
                  <MapPin size={15} className="text-cyan-200" />
                  {profile.location}
                </p>
                <a href="#projects" className="group inline-flex items-center gap-1.5 text-sm font-medium text-violet-200 transition-colors hover:text-cyan-200">
                  Explore my work
                  <ArrowUpRight size={15} className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                </a>
              </div>
            </div>
          </motion.article>
        </Reveal>

        <Reveal delay={0.1} className="h-full">
          <motion.aside
            whileHover={{ y: -3 }}
            transition={{ type: "spring", stiffness: 300, damping: 26 }}
            className="about-card about-focus-card relative h-full overflow-hidden rounded-[1.7rem] p-6 sm:p-8"
            aria-label="Technology focus"
          >
            <div className="about-focus-glow pointer-events-none absolute -bottom-20 -right-20 h-64 w-64 rounded-full" aria-hidden="true" />
            <div className="relative">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <span className="bento-kicker">TECHNOLOGY FOCUS</span>
                  <h3 className="mt-3 font-display text-xl font-medium tracking-tight text-white sm:text-2xl">
                    Tools I work with
                  </h3>
                </div>
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-cyan-200/15 bg-cyan-200/[0.06] text-cyan-100">
                  <Workflow size={18} />
                </span>
              </div>

              <ul className="mt-6 space-y-2.5">
                {focusAreas.map(({ title, detail, Icon }, index) => (
                  <li key={title}>
                    <motion.div
                      whileHover={{ x: 3 }}
                      transition={{ type: "spring", stiffness: 350, damping: 25 }}
                      className="about-tech-row flex items-center gap-3.5 rounded-2xl border border-white/[0.06] bg-[#0c0d14]/50 p-3.5 sm:p-4"
                    >
                      <span className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border ${
                        index % 2 === 0
                          ? "border-violet-200/10 bg-violet-200/[0.07] text-violet-200"
                          : "border-cyan-200/10 bg-cyan-200/[0.055] text-cyan-100"
                      }`}>
                        <Icon size={18} />
                      </span>
                      <span className="min-w-0">
                        <span className="block text-sm font-medium text-slate-100">{title}</span>
                        <span className="mt-1 block text-xs text-slate-500">{detail}</span>
                      </span>
                    </motion.div>
                  </li>
                ))}
              </ul>
              <p className="mt-5 text-xs leading-6 text-slate-500">
                Secure, maintainable systems shaped around real business needs.
              </p>
            </div>
          </motion.aside>
        </Reveal>
      </div>
    </Section>
  );
}
