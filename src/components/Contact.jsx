import { ArrowUpRight, Github, MapPin, Mail, Phone, Sparkles } from "lucide-react";
import { profile } from "../data";
import { Reveal, Section } from "./ui";

export default function Contact() {
  return (
    <Section id="contact" eyebrow="Get in touch" title="Let’s build something useful">
      <div className="contact-panel relative overflow-hidden rounded-[2rem] border border-white/10 p-6 sm:p-9 lg:p-12">
        <div className="contact-glow pointer-events-none absolute -right-24 -top-32 h-80 w-80 rounded-full bg-violet-500/15 blur-[100px]" aria-hidden="true" />
        <div className="contact-glow pointer-events-none absolute -bottom-44 left-1/3 h-80 w-80 rounded-full bg-cyan-400/[0.08] blur-[100px]" aria-hidden="true" />
        <div className="relative grid gap-10 lg:grid-cols-[1fr_0.8fr] lg:items-end">
          <Reveal>
            <div className="flex h-11 w-11 items-center justify-center rounded-2xl border border-violet-200/15 bg-violet-200/[0.07] text-violet-100">
              <Sparkles size={19} />
            </div>
            <p className="mt-6 text-xs font-semibold uppercase tracking-[0.2em] text-cyan-200/75">For opportunities & collaboration</p>
            <h3 className="mt-3 max-w-xl font-display text-3xl font-medium leading-tight tracking-tight text-white sm:text-4xl">
              Have a thoughtful project in mind?
            </h3>
            <p className="mt-4 max-w-lg text-sm leading-7 text-slate-400 sm:text-base">
              I&apos;m happy to connect about Python development, backend systems, and practical software solutions.
            </p>
            <a
              href={`mailto:${profile.email}`}
              className="mt-7 inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-violet-400 to-blue-400 px-5 py-3 text-sm font-semibold text-white shadow-lg shadow-violet-950/30 transition hover:-translate-y-0.5 hover:brightness-110"
            >
              <Mail size={16} /> Email me <ArrowUpRight size={15} />
            </a>
          </Reveal>

          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-1">
            <Reveal delay={0.08}>
              <a
                href={`mailto:${profile.email}`}
                className="contact-link-card group flex items-center gap-4 rounded-2xl border border-white/[0.08] bg-[#0c0d14]/55 p-4 transition hover:border-violet-200/20 hover:bg-white/[0.04]"
              >
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-violet-300/[0.08] text-violet-200 transition-colors group-hover:text-cyan-100">
                  <Mail size={18} />
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block text-[11px] uppercase tracking-[0.15em] text-slate-500">Email</span>
                  <span className="mt-1 block truncate text-sm font-medium text-slate-200">{profile.email}</span>
                </span>
                <ArrowUpRight size={16} className="shrink-0 text-slate-600 transition group-hover:text-white" />
              </a>
            </Reveal>
            <Reveal delay={0.14}>
              <a
                href={profile.github}
                target="_blank"
                rel="noopener noreferrer"
                className="contact-link-card group flex items-center gap-4 rounded-2xl border border-white/[0.08] bg-[#0c0d14]/55 p-4 transition hover:border-violet-200/20 hover:bg-white/[0.04]"
              >
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-cyan-300/[0.07] text-cyan-100 transition-colors group-hover:text-white">
                  <Github size={18} />
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block text-[11px] uppercase tracking-[0.15em] text-slate-500">GitHub</span>
                  <span className="mt-1 block text-sm font-medium text-slate-200">github.com/Asmina01</span>
                </span>
                <ArrowUpRight size={16} className="shrink-0 text-slate-600 transition group-hover:text-white" />
              </a>
            </Reveal>
            <Reveal delay={0.2}>
              <a
                href={`tel:${profile.phone}`}
                className="contact-link-card group flex items-center gap-4 rounded-2xl border border-white/[0.08] bg-[#0c0d14]/55 p-4 transition hover:border-violet-200/20 hover:bg-white/[0.04]"
              >
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-violet-300/[0.08] text-violet-200 transition-colors group-hover:text-cyan-100">
                  <Phone size={18} />
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block text-[11px] uppercase tracking-[0.15em] text-slate-500">Phone</span>
                  <span className="mt-1 block text-sm font-medium text-slate-200">{profile.phone}</span>
                </span>
                <ArrowUpRight size={16} className="shrink-0 text-slate-600 transition group-hover:text-white" />
              </a>
            </Reveal>
            <Reveal delay={0.24}>
              <div className="flex items-center gap-4 rounded-2xl border border-white/[0.08] bg-[#0c0d14]/55 p-4 sm:col-span-2 lg:col-span-1">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-blue-300/[0.07] text-blue-100">
                  <MapPin size={18} />
                </span>
                <span>
                  <span className="block text-[11px] uppercase tracking-[0.15em] text-slate-500">Location</span>
                  <span className="mt-1 block text-sm font-medium text-slate-200">{profile.location}</span>
                </span>
              </div>
            </Reveal>
          </div>
        </div>

        <Reveal delay={0.28}>
          <div className="relative mt-8 flex flex-col gap-3 border-t border-white/[0.08] pt-6 text-sm sm:flex-row sm:items-center sm:justify-between">
            <p className="text-slate-400">
              View my work and projects on GitHub.
            </p>
            <a href={profile.github} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 font-medium text-violet-200 transition-colors hover:text-cyan-100">
              Explore GitHub <ArrowUpRight size={15} />
            </a>
          </div>
        </Reveal>
      </div>
    </Section>
  );
}
