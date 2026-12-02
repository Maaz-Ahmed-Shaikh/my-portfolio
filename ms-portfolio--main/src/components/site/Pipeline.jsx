import { motion } from "framer-motion";
import { Box, CheckCircle2, Cloud, Code2, Container, GitBranch, Play, Server, Workflow } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { PIPELINE } from "../../data/content";
import { Reveal, SectionHead } from "./motion";

const ICONS = [Code2, GitBranch, Workflow, CheckCircle2, Container, Box, Cloud, Server];

const Stage = ({ s, i, active, done, onClick }) => {
  const Icon = ICONS[i];
  return (
    <button onClick={onClick} data-testid={`pipeline-stage-${s.key}`} aria-pressed={active}
      className={`group relative flex w-full items-center gap-4 rounded-2xl border p-4 text-left transition-colors duration-300 lg:flex-col lg:items-start lg:gap-3 ${active ? "border-[#7c9bff] bg-[#4f7dff]/15" : done ? "border-emerald-400/30 bg-emerald-400/[0.06]" : "border-white/10 bg-[#0b0f18] hover:border-white/25"}`}
      style={{ transform: "translateZ(0)" }}>
      <span className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border ${active ? "border-[#7c9bff] bg-[#4f7dff] text-white" : "border-white/10 bg-white/[0.03] text-slate-300"}`}>
        <Icon size={19} />
      </span>
      <span>
        <span className="block font-mono-x text-xs text-slate-400">0{i + 1} · {s.sub}</span>
        <span className="mt-0.5 block font-display text-base font-bold leading-tight text-white">{s.name}</span>
      </span>
      {active && <motion.span layoutId="stage-glow" className="pointer-events-none absolute inset-0 rounded-2xl" style={{ boxShadow: "0 0 40px rgba(79,125,255,0.35)" }} />}
    </button>
  );
};

export const Pipeline = () => {
  const [active, setActive] = useState(0);
  const [running, setRunning] = useState(false);
  const [done, setDone] = useState(-1);
  const timer = useRef(null);
  const s = PIPELINE[active];

  useEffect(() => () => { clearInterval(timer.current); }, []);

  const run = () => {
    clearInterval(timer.current);
    setRunning(true); setActive(0); setDone(-1);
    let i = 0;
    timer.current = setInterval(() => {
      setDone(i);
      i += 1;
      if (i >= PIPELINE.length) { clearInterval(timer.current); setRunning(false); return; }
      setActive(i);
    }, 1100);
  };

  const pick = (i) => { clearInterval(timer.current); setRunning(false); setActive(i); setDone(i - 1); };

  return (
    <section id="pipeline" className="relative overflow-hidden bg-[#05070b] px-5 py-28 md:px-10 md:py-40" data-testid="pipeline-section">
      <div className="pointer-events-none absolute inset-0 grid-lines opacity-70" style={{ maskImage: "radial-gradient(ellipse at center, black 30%, transparent 75%)" }} />
      <div className="pointer-events-none absolute left-1/2 top-1/3 h-[400px] w-[800px] -translate-x-1/2 rounded-full bg-[#4f7dff]/10 blur-[120px]" />
      <div className="relative mx-auto max-w-[1400px]">
        <SectionHead code="04" eyebrow="Signature · CI/CD" title="Commit to" accent="production.">
          Every push travels through the same automated path. Click any stage to inspect it — or run the whole pipeline and watch a build flow from a developer's laptop to a running, monitored app.
        </SectionHead>

        <Reveal>
          <div className="relative" style={{ perspective: "1600px" }}>
            <div className="relative grid gap-3 lg:grid-cols-8 lg:[transform:rotateX(14deg)]">
              <div className="pointer-events-none absolute left-[22px] top-4 bottom-4 w-px bg-white/10 lg:left-4 lg:right-4 lg:top-[38px] lg:bottom-auto lg:h-px lg:w-auto" />
              <motion.div className="pointer-events-none absolute left-[22px] top-4 w-px bg-gradient-to-b from-[#4f7dff] to-[#8b5cf6] lg:hidden"
                animate={{ height: `${((Math.max(done, active - 1) + 1) / PIPELINE.length) * 100}%` }} transition={{ duration: 0.6 }} />
              <motion.div className="pointer-events-none absolute left-4 top-[38px] hidden h-px bg-gradient-to-r from-[#4f7dff] to-[#8b5cf6] lg:block"
                animate={{ width: `${((active + 0.5) / PIPELINE.length) * 100}%` }} transition={{ duration: 0.6 }} />
              <motion.span className="pointer-events-none absolute top-[34px] z-10 hidden h-2 w-2 rounded-full bg-cyan-300 shadow-[0_0_14px_#22d3ee] lg:block"
                animate={{ left: ["2%", "98%"] }} transition={{ duration: 4, repeat: Infinity, ease: "linear" }} />
              {PIPELINE.map((st, i) => <Stage key={st.key} s={st} i={i} active={i === active} done={i <= done} onClick={() => pick(i)} />)}
            </div>
          </div>
        </Reveal>

        <div className="mt-10 grid gap-6 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <motion.div key={s.key} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }} data-testid="pipeline-inspector">
              <p className="eyebrow text-[#8fb0ff]">Stage 0{active + 1} / 08</p>
              <h3 className="mt-3 font-display text-3xl font-bold text-white md:text-4xl">{s.name}</h3>
              <p className="mt-4 text-base leading-relaxed text-slate-300">{s.detail}</p>
            </motion.div>
            <button onClick={run} disabled={running} data-testid="pipeline-run-btn"
              className="mt-8 inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#4f7dff] to-[#8b5cf6] px-6 py-3.5 text-sm font-semibold text-white transition-opacity hover:opacity-90 disabled:opacity-60">
              <Play size={15} /> {running ? "Pipeline running…" : "Run pipeline"}
            </button>
          </div>
          <div className="lg:col-span-7">
            <div className="overflow-hidden rounded-2xl border border-white/10 bg-[#090c13]">
              <div className="flex items-center justify-between border-b border-white/10 px-4 py-3">
                <span className="font-mono-x text-xs text-slate-400">~/pipeline — {s.key}.log</span>
                <span className={`font-mono-x text-xs ${running ? "text-amber-300" : done >= PIPELINE.length - 1 ? "text-emerald-300" : "text-slate-400"}`} data-testid="pipeline-status">
                  {running ? "● running" : done >= PIPELINE.length - 1 ? "● success" : "● idle"}
                </span>
              </div>
              <div className="min-h-[180px] p-5 font-mono-x text-sm leading-7" data-testid="pipeline-log">
                {s.log.map((l, i) => (
                  <motion.p key={`${s.key}-${i}`} initial={{ opacity: 0, x: -8 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: i * 0.15 }}
                    className={l.startsWith("✓") ? "text-emerald-300" : l.startsWith("$") ? "text-slate-100" : "text-slate-400"}>{l}</motion.p>
                ))}
                <span className="caret text-[#7c9bff]">▍</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
