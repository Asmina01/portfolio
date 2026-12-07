import { Briefcase, CalendarDays, Download, GraduationCap } from "lucide-react";
import { education, experience, profile } from "../data";
import { Button, Reveal, Section } from "./ui";

function Timeline({ title, Icon, entries, educationMode = false }) {
  return (
    <Reveal className="h-full">
      <div className="timeline-panel h-full rounded-[1.6rem] p-6 sm:p-7">
        <div className="flex items-center gap-3 border-b border-white/[0.07] pb-5">
          <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-violet-200/15 bg-violet-200/[0.07] text-violet-200">
            <Icon size={19} />
          </span>
          <div>
            <p className="bento-kicker">THE JOURNEY</p>
            <h3 className="mt-1 font-display text-lg font-medium text-white">{title}</h3>
          </div>
        </div>

        <ol className="timeline-list mt-6 space-y-7">
          {entries.map((entry, index) => (
            <li key={`${entry.title}-${entry.period}`} className="timeline-item relative pl-6">
              <span className="timeline-dot absolute left-0 top-1.5 h-2.5 w-2.5 rounded-full bg-gradient-to-br from-violet-300 to-cyan-300 ring-4 ring-[#171821]" />
              <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
                <p className="inline-flex items-center gap-1.5 text-xs font-medium text-cyan-100/75">
                  <CalendarDays size={12} /> {entry.period}
                </p>
                {index === 0 && !educationMode && (
                  <span className="rounded-full border border-emerald-200/15 bg-emerald-200/[0.06] px-2 py-0.5 text-[10px] text-emerald-100/80">
                    Current
                  </span>
                )}
              </div>
              <h4 className="mt-2 font-display text-base font-medium text-white sm:text-lg">{entry.title}</h4>
              <p className="mt-1 text-sm text-violet-200/80">{entry.place}</p>
              {entry.note && <p className="mt-2 text-sm text-slate-400">{entry.note}</p>}
              {entry.details && (
                <ul className="mt-4 space-y-2.5">
                  {entry.details.map((detail) => (
                    <li key={detail} className="flex gap-2.5 text-[13px] leading-6 text-slate-400">
                      <span className="mt-[9px] h-1 w-1 shrink-0 rounded-full bg-violet-300/80" />
                      {detail}
                    </li>
                  ))}
                </ul>
              )}
            </li>
          ))}
        </ol>
      </div>
    </Reveal>
  );
}

export default function Resume() {
  return (
    <Section id="resume" eyebrow="Experience & education" title="A foundation built over time">
      <div className="grid items-start gap-4 lg:grid-cols-[1.15fr_0.85fr]">
        <Timeline title="Professional experience" Icon={Briefcase} entries={experience} />
        <div className="space-y-4">
          <Timeline title="Education" Icon={GraduationCap} entries={education} educationMode />
          {profile.resumeUrl && (
            <Reveal>
              <Button href={profile.resumeUrl} download="Asmina-ES-Resume.pdf" className="w-full sm:w-auto">
                <Download size={16} /> Download Resume
              </Button>
            </Reveal>
          )}
        </div>
      </div>
    </Section>
  );
}
