import { ArrowUp } from "lucide-react";
import { profile } from "../data";

export default function Footer() {
  return (
    <footer className="border-t border-white/10">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-5 py-8 text-sm text-slate-400 sm:flex-row sm:px-8">
        <p>© {new Date().getFullYear()} {profile.name}. All rights reserved.</p>
        <a href="#top" className="inline-flex items-center gap-2 transition hover:text-white">
          Back to top <ArrowUp size={16} />
        </a>
      </div>
    </footer>
  );
}
