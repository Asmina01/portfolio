import { motion } from "motion/react";

export function Reveal({ children, delay = 0, className = "" }) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.6, delay, ease: "easeOut" }}
    >
      {children}
    </motion.div>
  );
}

export function Section({ id, eyebrow, title, children, className = "" }) {
  return (
    <section id={id} className={`section-shell relative mx-auto max-w-6xl px-5 py-20 sm:px-8 sm:py-28 ${className}`}>
      <Reveal>
        <p className="text-xs font-semibold uppercase tracking-[0.24em] text-cyan-300/80">{eyebrow}</p>
        <h2 className="mt-3 font-display text-3xl font-semibold tracking-tight text-white sm:text-4xl lg:text-[2.75rem]">{title}</h2>
      </Reveal>
      <div className="mt-10">{children}</div>
    </section>
  );
}

export function Button({ href, children, variant = "primary", external = false, className = "", ...rest }) {
  const base =
    "inline-flex items-center justify-center gap-2 rounded-xl px-5 py-3 text-sm font-semibold transition duration-300 focus-visible:outline-offset-4";
  const styles =
    variant === "primary"
      ? "bg-gradient-to-r from-violet-500 via-indigo-500 to-blue-500 text-white shadow-lg shadow-violet-500/20 hover:-translate-y-0.5 hover:shadow-violet-500/35 hover:brightness-110"
      : "border border-white/10 bg-white/[0.045] text-slate-100 backdrop-blur-xl hover:-translate-y-0.5 hover:border-white/20 hover:bg-white/[0.08]";
  return (
    <a
      href={href}
      className={`${base} ${styles} ${className}`}
      {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      {...rest}
    >
      {children}
    </a>
  );
}
