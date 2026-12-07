import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { profile } from "../data";

const links = [
  { id: "about", label: "About" },
  { id: "skills", label: "Skills" },
  { id: "projects", label: "Projects" },
  { id: "resume", label: "Experience" },
  { id: "contact", label: "Contact" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("top");
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    const onKeyDown = (event) => {
      if (event.key === "Escape") setOpen(false);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("keydown", onKeyDown);

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (visible) setActive(visible.target.id);
      },
      { rootMargin: "-35% 0px -55% 0px", threshold: [0, 0.15, 0.35, 0.6] }
    );
    ["top", ...links.map((link) => link.id)].forEach((id) => {
      const section = document.getElementById(id);
      if (section) observer.observe(section);
    });

    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("keydown", onKeyDown);
      observer.disconnect();
    };
  }, []);

  const closeMenu = () => setOpen(false);

  return (
    <header className={`site-header fixed inset-x-0 top-0 z-50 px-4 pt-3 transition-all duration-300 sm:px-6 ${scrolled || open ? "site-header-scrolled" : ""}`}>
      <nav
        className="mx-auto flex h-[3.75rem] max-w-6xl items-center justify-between rounded-2xl border border-white/[0.08] bg-[#10111a]/75 px-4 shadow-lg shadow-black/10 backdrop-blur-2xl sm:px-5"
        aria-label="Main navigation"
      >
        <a href="#top" onClick={closeMenu} className="group inline-flex items-center gap-2.5 font-display text-sm font-semibold tracking-tight text-white sm:text-base">
          <span className="flex h-8 w-8 items-center justify-center rounded-xl border border-violet-300/20 bg-gradient-to-br from-violet-400/20 to-cyan-300/10 text-xs text-violet-100 transition group-hover:border-violet-200/40">
            AE
          </span>
          <span>{profile.name}<span className="text-cyan-300">.</span></span>
        </a>

        <ul className="hidden items-center gap-1 md:flex">
          {links.map((link) => (
            <li key={link.id}>
              <a
                href={`#${link.id}`}
                aria-current={active === link.id ? "location" : undefined}
                className={`relative rounded-xl px-3.5 py-2 text-[13px] font-medium transition-colors ${
                  active === link.id ? "text-white" : "text-slate-400 hover:text-slate-100"
                }`}
              >
                {active === link.id && (
                  <motion.span
                    layoutId="active-nav-pill"
                    className="absolute inset-0 rounded-xl border border-white/[0.08] bg-white/[0.06]"
                    transition={{ type: "spring", stiffness: 380, damping: 32 }}
                  />
                )}
                <span className="relative z-10">{link.label}</span>
              </a>
            </li>
          ))}
        </ul>

        <a
          href={`mailto:${profile.email}`}
          className="hidden items-center gap-2 rounded-xl bg-white px-4 py-2 text-xs font-semibold text-[#11121b] transition hover:bg-cyan-100 md:inline-flex"
        >
          Let&apos;s talk <ArrowUpRight size={14} />
        </a>

        <button
          type="button"
          className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 text-slate-200 transition hover:bg-white/[0.06] focus-visible:outline-offset-2 md:hidden"
          onClick={() => setOpen((isOpen) => !isOpen)}
          aria-label={open ? "Close navigation menu" : "Open navigation menu"}
          aria-expanded={open}
          aria-controls="mobile-navigation"
        >
          {open ? <X size={19} /> : <Menu size={19} />}
        </button>
      </nav>

      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-navigation"
            initial={{ opacity: 0, y: -8, height: 0 }}
            animate={{ opacity: 1, y: 0, height: "auto" }}
            exit={{ opacity: 0, y: -8, height: 0 }}
            transition={{ duration: 0.22, ease: "easeOut" }}
            className="mx-auto mt-2 max-w-6xl overflow-hidden rounded-2xl border border-white/10 bg-[#11121b]/95 shadow-2xl shadow-black/30 backdrop-blur-2xl md:hidden"
          >
            <ul className="p-2">
              {links.map((link, index) => (
                <motion.li
                  key={link.id}
                  initial={{ opacity: 0, x: -8 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.035 }}
                >
                  <a
                    href={`#${link.id}`}
                    onClick={closeMenu}
                    aria-current={active === link.id ? "location" : undefined}
                    className={`flex items-center justify-between rounded-xl px-4 py-3 text-sm transition ${
                      active === link.id ? "bg-white/[0.07] text-white" : "text-slate-300 hover:bg-white/[0.04]"
                    }`}
                  >
                    {link.label}
                    <span className="text-xs text-slate-600">0{index + 1}</span>
                  </a>
                </motion.li>
              ))}
            </ul>
            <a href={`mailto:${profile.email}`} onClick={closeMenu} className="mx-2 mb-2 flex items-center justify-between rounded-xl border border-violet-300/15 bg-violet-300/[0.07] px-4 py-3 text-sm font-medium text-violet-100">
              Contact by email <ArrowUpRight size={15} />
            </a>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
