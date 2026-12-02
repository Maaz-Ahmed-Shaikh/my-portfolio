import { ArrowUp } from "lucide-react";
import { useEffect, useState } from "react";
import { NAV, PROFILE } from "../../data/content";
import { Logo, Wordmark } from "./Logo";
import { scrollToId } from "./motion";

const Clock = () => {
  const fmt = () => new Date().toLocaleTimeString("en-GB", { timeZone: "Asia/Kolkata", hour: "2-digit", minute: "2-digit" });
  const [t, setT] = useState(fmt);
  useEffect(() => {
    const id = setInterval(() => setT(fmt()), 30000);
    return () => clearInterval(id);
  }, []);
  return <span data-testid="footer-clock">{t} IST</span>;
};

export const Footer = () => (
  <footer className="relative overflow-hidden border-t border-white/10 bg-[#05070b] px-5 pt-16 md:px-10" data-testid="site-footer">
    <div className="mx-auto max-w-[1400px]">
      <div className="grid gap-10 md:grid-cols-12">
        <div className="md:col-span-5">
          <div className="flex items-center gap-3"><Logo size={40} /><Wordmark /></div>
          <p className="mt-5 max-w-sm text-sm leading-relaxed text-slate-400">Turning code into infrastructure. Building, automating and deploying the future.</p>
        </div>
        <div className="grid grid-cols-2 gap-8 md:col-span-7 md:grid-cols-3">
          <div>
            <p className="eyebrow text-slate-400">Index</p>
            <ul className="mt-4 space-y-2">
              {NAV.map((n) => <li key={n.id}><button onClick={() => scrollToId(n.id)} data-testid={`footer-link-${n.id}`} className="text-sm text-slate-300 transition-colors hover:text-white">{n.label}</button></li>)}
            </ul>
          </div>
          <div>
            <p className="eyebrow text-slate-400">Elsewhere</p>
            <ul className="mt-4 space-y-2 text-sm text-slate-300">
              <li><a href={PROFILE.github} target="_blank" rel="noreferrer" data-testid="footer-github" className="hover:text-white">GitHub</a></li>
              <li><a href={PROFILE.linkedin} target="_blank" rel="noreferrer" data-testid="footer-linkedin" className="hover:text-white">LinkedIn</a></li>
              <li><a href={`mailto:${PROFILE.email}`} data-testid="footer-email" className="hover:text-white">Email</a></li>
            </ul>
          </div>
          <div>
            <p className="eyebrow text-slate-400">Local time</p>
            <p className="mt-4 font-mono-x text-sm text-slate-300"><Clock /></p>
            <p className="mt-1 text-sm text-slate-400">Bengaluru</p>
          </div>
        </div>
      </div>
      <p aria-hidden className="mt-16 select-none text-center font-display text-[17vw] font-extrabold uppercase leading-[0.75] tracking-[-0.05em] text-stroke">MAAZ</p>
      <div className="flex flex-col items-start justify-between gap-4 border-t border-white/10 py-6 text-xs text-slate-400 sm:flex-row sm:items-center">
        <span>© {new Date().getFullYear()} Maaz Ahmed Shaikh. Designed & built with intent.</span>
        <button onClick={() => scrollToId("top")} data-testid="footer-back-to-top" className="inline-flex items-center gap-2 text-slate-300 hover:text-white">Back to top <ArrowUp size={14} /></button>
      </div>
    </div>
  </footer>
);
