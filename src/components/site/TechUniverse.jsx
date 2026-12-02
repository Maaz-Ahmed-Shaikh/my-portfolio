import { motion } from "framer-motion";
import { useState } from "react";
import { STACK } from "../../data/content";
import { Reveal, SectionHead } from "./motion";

const Orbit = ({ cat }) => {
  const n = cat.skills.length;
  return (
    <div className="relative mx-auto aspect-square w-full max-w-[520px]" data-testid="stack-orbit">
      <svg viewBox="0 0 400 400" className="absolute inset-0 h-full w-full">
        <circle cx="200" cy="200" r="150" fill="none" stroke="rgba(255,255,255,0.08)" />
        <circle cx="200" cy="200" r="95" fill="none" stroke="rgba(255,255,255,0.06)" strokeDasharray="2 6" />
        {cat.skills.map((_, i) => {
          const a = (i / n) * Math.PI * 2 - Math.PI / 2;
          const r = i % 2 && n > 6 ? 105 : 150;
          return <line key={`${cat.key}-${i}`} x1="200" y1="200" x2={200 + r * Math.cos(a)} y2={200 + r * Math.sin(a)} stroke={cat.color} strokeOpacity="0.35" className="flow-dash" />;
        })}
      </svg>
      <motion.div key={cat.key} initial={{ scale: 0.6, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} transition={{ duration: 0.6 }}
        className="absolute left-1/2 top-1/2 flex h-28 w-28 -translate-x-1/2 -translate-y-1/2 flex-col items-center justify-center rounded-full border border-white/15 bg-[#0b0f18] text-center md:h-32 md:w-32"
        style={{ boxShadow: `0 0 80px ${cat.color}55` }}>
        <span className="font-mono-x text-xs text-slate-400">{cat.code}</span>
        <span className="font-display text-lg font-bold text-white">{cat.label}</span>
      </motion.div>
      {cat.skills.map((s, i) => {
        const a = (i / n) * Math.PI * 2 - Math.PI / 2;
        const r = i % 2 && n > 6 ? 26.25 : 37.5;
        return (
          <motion.div key={`${cat.key}-${s.name}`} className="absolute -translate-x-1/2 -translate-y-1/2"
            style={{ left: `${50 + r * Math.cos(a)}%`, top: `${50 + r * Math.sin(a)}%` }}
            initial={{ opacity: 0, scale: 0.4 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 0.05 * i, duration: 0.5 }}>
            <motion.span whileHover={{ scale: 1.12 }} className={`block whitespace-nowrap rounded-full border px-2.5 py-1 text-xs font-medium backdrop-blur md:text-sm ${s.level === "Hands-on" ? "border-white/25 bg-white/10 text-white" : "border-white/10 bg-[#0b0f18]/80 text-slate-300"}`} data-testid={`orbit-skill-${s.name.replace(/\W+/g, "-").toLowerCase()}`}>
              {s.name}
            </motion.span>
          </motion.div>
        );
      })}
    </div>
  );
};

export const TechUniverse = () => {
  const [active, setActive] = useState(0);
  const cat = STACK[active];
  return (
    <section id="stack" className="relative overflow-hidden bg-[#0a0d14] px-5 py-28 md:px-10 md:py-40" data-testid="stack-section">
      <div className="pointer-events-none absolute -right-40 top-20 h-[500px] w-[500px] rounded-full bg-[#8b5cf6]/10 blur-[120px]" />
      <div className="relative mx-auto max-w-[1400px]">
        <SectionHead code="02" eyebrow="Tech universe" title="The stack," accent="in orbit.">
          Five systems, one ecosystem. Bright nodes are tools I've used hands-on in projects; dim nodes are ones I've studied through coursework.
        </SectionHead>
        <div className="grid gap-12 lg:grid-cols-12 lg:items-center">
          <Reveal className="lg:col-span-5">
            <ul className="border-t border-white/10" role="tablist">
              {STACK.map((c, i) => (
                <li key={c.key}>
                  <button role="tab" aria-selected={i === active} onClick={() => setActive(i)} onMouseEnter={() => setActive(i)} data-testid={`stack-tab-${c.key}`}
                    className="group flex w-full items-center justify-between border-b border-white/10 py-5 text-left">
                    <span className="flex items-baseline gap-4">
                      <span className="font-mono-x text-xs text-slate-400">{c.code}</span>
                      <span className={`font-display text-3xl font-bold uppercase tracking-tight transition-colors duration-300 md:text-4xl ${i === active ? "text-white" : "text-slate-500 group-hover:text-slate-300"}`}>{c.label}</span>
                    </span>
                    <span className="font-mono-x text-xs text-slate-400">{String(c.skills.length).padStart(2, "0")}</span>
                  </button>
                  {i === active && (
                    <motion.p initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: "auto" }} className="overflow-hidden pb-5 pt-1 text-sm leading-relaxed text-slate-300" data-testid="stack-blurb">
                      {c.blurb}
                    </motion.p>
                  )}
                </li>
              ))}
            </ul>
            <div className="mt-6 flex gap-5 text-xs text-slate-400">
              <span className="flex items-center gap-2"><span className="h-2.5 w-2.5 rounded-full border border-white/30 bg-white/30" />Hands-on</span>
              <span className="flex items-center gap-2"><span className="h-2.5 w-2.5 rounded-full border border-white/15" />Studied / basics</span>
            </div>
          </Reveal>
          <div className="lg:col-span-7"><Orbit cat={cat} /></div>
        </div>
      </div>
    </section>
  );
};
