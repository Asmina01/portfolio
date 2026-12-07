import { motion } from "motion/react";
import { Braces, Code2, Database, PanelsTopLeft, Wrench } from "lucide-react";
import { skills } from "../data";
import { Reveal, Section } from "./ui";

const categoryIcons = {
  "Programming Languages": Code2,
  "Frameworks & Backend": Braces,
  Databases: Database,
  "Tools & Frontend": Wrench,
};

const cardLayout = [
  "lg:col-span-5",
  "lg:col-span-7",
  "lg:col-span-7",
  "lg:col-span-5",
];

export default function Skills() {
  return (
    <Section id="skills" eyebrow="My toolkit" title="Skills & technologies">
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-12">
        {skills.map((group, index) => {
          const Icon = categoryIcons[group.group] || PanelsTopLeft;
          return (
            <Reveal key={group.group} delay={index * 0.07} className={`h-full ${cardLayout[index % cardLayout.length]}`}>
              <motion.article
                whileHover={{ y: -4 }}
                transition={{ type: "spring", stiffness: 300, damping: 25 }}
                className="bento-card group h-full rounded-[1.6rem] p-6 sm:p-7"
              >
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <span className="bento-kicker">0{index + 1} / TOOLKIT</span>
                    <h3 className="mt-3 font-display text-xl font-medium text-white">{group.group}</h3>
                  </div>
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl border border-violet-200/10 bg-gradient-to-br from-violet-300/[0.12] to-cyan-300/[0.06] text-violet-200 transition-colors group-hover:border-violet-200/25 group-hover:text-cyan-100">
                    <Icon size={20} />
                  </span>
                </div>
                <motion.ul
                  className="mt-6 flex flex-wrap gap-2"
                  initial="hidden"
                  whileInView="show"
                  viewport={{ once: true, margin: "-40px" }}
                  variants={{ show: { transition: { staggerChildren: 0.035 } } }}
                >
                  {group.items.map((skill) => (
                    <motion.li
                      key={skill}
                      variants={{
                        hidden: { opacity: 0, y: 7 },
                        show: { opacity: 1, y: 0, transition: { duration: 0.25 } },
                      }}
                      whileHover={{ y: -2 }}
                      className="skill-chip rounded-xl border border-white/[0.075] bg-[#0d0e15]/70 px-3 py-2 text-[13px] text-slate-300 transition-colors hover:border-violet-200/20 hover:text-white"
                    >
                      {skill}
                    </motion.li>
                  ))}
                </motion.ul>
              </motion.article>
            </Reveal>
          );
        })}
      </div>
    </Section>
  );
}
