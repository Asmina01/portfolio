import { motion } from "motion/react";
import {
  ArrowDownRight,
  ArrowUpRight,
  Braces,
  Download,
  Github,
  Mail,
  MapPin,
  Sparkles,
} from "lucide-react";
import { profile } from "../data";
import { Button } from "./ui";

const rise = {
  hidden: { opacity: 0, y: 22 },
  show: { opacity: 1, y: 0, transition: { duration: 0.65, ease: "easeOut" } },
};

const focusAreas = ["Python", "FastAPI", "Django", "Laravel"];

function FocusCard() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20, rotate: 2 }}
      animate={{ opacity: 1, y: 0, rotate: 0 }}
      transition={{ delay: 0.35, duration: 0.8, ease: "easeOut" }}
      className="hero-visual relative mx-auto w-full max-w-[27rem] md:mr-0"
    >
      <div className="hero-orbit hero-orbit-one" aria-hidden="true" />
      <div className="hero-orbit hero-orbit-two" aria-hidden="true" />
      <div className="relative z-10 overflow-hidden rounded-[2rem] border border-white/10 bg-[#11121b]/80 p-5 shadow-2xl shadow-violet-950/40 backdrop-blur-2xl sm:p-7">
        <div className="absolute inset-x-8 top-0 h-px bg-gradient-to-r from-transparent via-cyan-300/60 to-transparent" />
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-2xl border border-violet-300/20 bg-violet-300/10 text-violet-200">
              <Braces size={22} />
            </div>
            <div>
              <p className="text-sm font-semibold text-white">Building with purpose</p>
              <p className="mt-0.5 text-xs text-slate-500">Backend · APIs · Automation</p>
            </div>
          </div>
          <Sparkles size={17} className="text-cyan-300/80" aria-hidden="true" />
        </div>

        <div className="mt-7 rounded-2xl border border-white/[0.07] bg-[#090a11]/80 p-4 font-mono text-xs leading-7 sm:p-5 sm:text-sm">
          <div className="mb-4 flex items-center gap-1.5" aria-hidden="true">
            <span className="h-2 w-2 rounded-full bg-rose-400/80" />
            <span className="h-2 w-2 rounded-full bg-amber-300/80" />
            <span className="h-2 w-2 rounded-full bg-emerald-300/80" />
            <span className="ml-auto text-[10px] text-slate-600">developer.py</span>
          </div>
          <p><span className="text-violet-300">class</span> <span className="text-cyan-200">Developer</span>:</p>
          <p className="pl-4 text-slate-500"># Thoughtful software, built to last</p>
          <p className="pl-4"><span className="text-violet-300">def</span> <span className="text-blue-200">focus</span>(self):</p>
          <p className="pl-8 text-slate-300">return <span className="text-emerald-200">"reliable solutions"</span></p>
        </div>

        <div className="mt-5 flex flex-wrap gap-2">
          {focusAreas.map((area, index) => (
            <motion.span
              key={area}
              initial={{ opacity: 0, scale: 0.92 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.6 + index * 0.08, duration: 0.3 }}
              className="rounded-full border border-white/[0.08] bg-white/[0.035] px-3 py-1.5 text-xs text-slate-300"
            >
              {area}
            </motion.span>
          ))}
        </div>

        <div className="mt-6 flex items-center gap-2 border-t border-white/[0.07] pt-5 text-xs text-slate-400">
          <MapPin size={14} className="text-cyan-300" />
          {profile.location}
        </div>
      </div>
      <motion.div
        aria-hidden="true"
        className="absolute -bottom-5 -left-4 hidden h-14 w-14 items-center justify-center rounded-2xl border border-white/10 bg-[#151520]/90 text-violet-200 shadow-xl backdrop-blur md:flex"
        animate={{ y: [0, -7, 0] }}
        transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
      >
        <Braces size={22} />
      </motion.div>
    </motion.div>
  );
}

export default function Hero() {
  return (
    <section id="top" className="hero-section relative flex min-h-[min(900px,100svh)] items-center overflow-hidden pb-16 pt-28 sm:pb-20 sm:pt-32">
      <div className="bg-grid pointer-events-none absolute inset-0" aria-hidden="true" />
      <motion.div
        aria-hidden="true"
        className="hero-glow hero-glow-violet pointer-events-none absolute -left-40 top-12 h-[30rem] w-[30rem] rounded-full blur-[130px]"
        animate={{ x: [0, 28, 0], y: [0, 24, 0] }}
        transition={{ duration: 18, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        aria-hidden="true"
        className="hero-glow hero-glow-cyan pointer-events-none absolute -right-48 bottom-0 h-[32rem] w-[32rem] rounded-full blur-[140px]"
        animate={{ x: [0, -24, 0], y: [0, -18, 0] }}
        transition={{ duration: 20, repeat: Infinity, ease: "easeInOut" }}
      />

      <div className="relative mx-auto grid w-full max-w-6xl items-center gap-14 px-5 sm:px-8 md:grid-cols-[1.1fr_0.9fr] md:gap-10 lg:gap-16">
        <motion.div
          initial="hidden"
          animate="show"
          variants={{ show: { transition: { staggerChildren: 0.11, delayChildren: 0.08 } } }}
          className="relative z-10 text-center md:text-left"
        >
          <motion.div variants={rise} className="mb-7 flex justify-center md:justify-start">
            <span className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.045] px-4 py-2 text-xs font-medium tracking-wide text-slate-300 shadow-lg shadow-black/10 backdrop-blur">
              <span className="h-1.5 w-1.5 rounded-full bg-cyan-300 shadow-[0_0_10px_rgba(103,232,249,0.8)]" />
              PYTHON DEVELOPER · CALICUT, INDIA
            </span>
          </motion.div>

          <motion.p variants={rise} className="text-sm font-medium uppercase tracking-[0.24em] text-slate-400">
            Hello, I&apos;m
          </motion.p>
          <motion.h1 variants={rise} className="mt-3 font-display text-[clamp(3.5rem,9vw,6.6rem)] font-semibold leading-[0.98] tracking-[-0.065em] text-white">
            Asmina <span className="hero-name-accent">E S</span>
          </motion.h1>
          <motion.p variants={rise} className="mt-6 font-display text-xl font-medium leading-snug text-slate-200 sm:text-2xl">
            Python Developer
            <span className="mt-1 block text-base font-normal text-slate-400 sm:text-lg">
              Backend &amp; Full-Stack Developer
            </span>
          </motion.p>
          <motion.p variants={rise} className="mx-auto mt-6 max-w-xl text-base leading-8 text-slate-400 sm:text-lg md:mx-0">
            {profile.intro}
          </motion.p>

          <motion.div variants={rise} className="mt-9 flex flex-wrap justify-center gap-3 md:justify-start">
            <Button href="#projects" className="hero-primary-button">
              View Projects <ArrowUpRight size={16} />
            </Button>
            <Button href="#contact" variant="secondary" className="hero-secondary-button">
              <Mail size={16} /> Contact
            </Button>
            {profile.resumeUrl && (
              <Button href={profile.resumeUrl} variant="secondary" download="Asmina-ES-Resume.pdf" className="hero-secondary-button">
                <Download size={16} /> Download Resume
              </Button>
            )}
          </motion.div>

          <motion.div variants={rise} className="mt-8 flex items-center justify-center gap-4 md:justify-start">
            <a
              href={profile.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Visit Asmina's GitHub profile"
              className="inline-flex items-center gap-2 text-sm text-slate-400 transition-colors hover:text-white"
            >
              <Github size={17} /> GitHub <ArrowDownRight size={14} className="rotate-[-45deg] text-slate-600" />
            </a>
            <span className="h-4 w-px bg-white/10" aria-hidden="true" />
            <a href={`mailto:${profile.email}`} className="text-sm text-slate-400 transition-colors hover:text-white">
              {profile.email}
            </a>
          </motion.div>
        </motion.div>

        <FocusCard />
      </div>
    </section>
  );
}
