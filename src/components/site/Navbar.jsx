import { AnimatePresence, motion } from "framer-motion";
import { Github, Linkedin, Menu, X } from "lucide-react";
import { useState } from "react";
import { NAV, PROFILE } from "../../data/content";
import { Logo, Wordmark } from "./Logo";
import { scrollToId } from "./motion";
import { downloadResume } from "./resume";

export const Navbar = () => {
  const [open, setOpen] = useState(false);
  const go = (id) => { setOpen(false); scrollToId(id); };
  return (
    <header className="fixed inset-x-0 top-0 z-50 px-4 pt-4 md:px-8">
      <nav className="mx-auto flex max-w-[1400px] items-center justify-between rounded-full border border-white/10 bg-[#07090E]/80 px-4 py-2.5 backdrop-blur-xl md:px-5" data-testid="main-nav">
        <button onClick={() => go("top")} className="flex items-center gap-2.5" data-testid="nav-logo" aria-label="Back to top">
          <Logo size={30} /><Wordmark />
        </button>
        <ul className="hidden items-center gap-1 lg:flex">
          {NAV.map((n) => (
            <li key={n.id}>
              <button onClick={() => go(n.id)} data-testid={`nav-link-${n.id}`} className="rounded-full px-4 py-2 text-sm text-slate-300 transition-colors duration-200 hover:bg-white/5 hover:text-white">
                {n.label}
              </button>
            </li>
          ))}
        </ul>
        <div className="flex items-center gap-2">
          <a href={PROFILE.github} target="_blank" rel="noreferrer" aria-label="GitHub" data-testid="nav-github" className="hidden h-9 w-9 items-center justify-center rounded-full text-slate-300 transition-colors hover:bg-white/5 hover:text-white sm:flex"><Github size={17} /></a>
          <a href={PROFILE.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn" data-testid="nav-linkedin" className="hidden h-9 w-9 items-center justify-center rounded-full text-slate-300 transition-colors hover:bg-white/5 hover:text-white sm:flex"><Linkedin size={17} /></a>
          <button onClick={downloadResume} data-testid="nav-resume-btn" className="hidden rounded-full bg-white px-4 py-2 text-sm font-semibold text-[#07090E] transition-colors hover:bg-[#c9d6ff] sm:block">Resume</button>
          <button onClick={() => setOpen((o) => !o)} className="flex h-9 w-9 items-center justify-center rounded-full border border-white/10 lg:hidden" aria-label="Menu" data-testid="nav-menu-toggle">
            {open ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>
      </nav>
      <AnimatePresence>
        {open && (
          <motion.div initial={{ opacity: 0, y: -12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -12 }} className="mx-auto mt-2 max-w-[1400px] rounded-3xl border border-white/10 bg-[#0b0f18]/95 p-4 backdrop-blur-xl lg:hidden" data-testid="mobile-menu">
            {NAV.map((n, i) => (
              <button key={n.id} onClick={() => go(n.id)} data-testid={`mobile-nav-${n.id}`} className="flex w-full items-baseline justify-between border-b border-white/5 py-3 text-left font-display text-2xl font-semibold text-white last:border-0">
                {n.label}<span className="font-mono-x text-xs text-slate-400">0{i + 1}</span>
              </button>
            ))}
            <button onClick={() => { setOpen(false); downloadResume(); }} data-testid="mobile-resume-btn" className="mt-3 w-full rounded-full bg-white py-3 text-sm font-semibold text-[#07090E]">Download Resume</button>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};
