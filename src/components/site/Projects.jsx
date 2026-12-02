import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowUpRight, Github } from "lucide-react";
import { useRef } from "react";
import { PROJECTS } from "../../data/content";
import { Diagram } from "./Diagrams";
import { Reveal, SectionHead } from "./motion";

const Visual = ({ p }) => {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], [30, -30]);
  return (
    <div ref={ref} className="relative overflow-hidden rounded-[24px] border border-white/10 bg-[#0b0f18]">
      <div className="flex items-center gap-2 border-b border-white/10 px-4 py-3">
        <span className="h-2.5 w-2.5 rounded-full bg-[#ff5f57]/80" /><span className="h-2.5 w-2.5 rounded-full bg-[#febc2e]/80" /><span className="h-2.5 w-2.5 rounded-full bg-[#28c840]/80" />
        <span className="ml-3 font-mono-x text-xs text-slate-400">{p.id}/architecture.svg</span>
      </div>
      <div className="relative aspect-[16/10] w-full grid-lines">
        <div className="pointer-events-none absolute left-1/2 top-1/2 h-1/2 w-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#4f7dff]/15 blur-[70px]" />
        <motion.div style={{ y }} className="absolute inset-0 p-4 md:p-8"><Diagram type={p.diagram} /></motion.div>
      </div>
    </div>
  );
};

const Project = ({ p, flip }) => (
  <article className="border-t border-white/10 py-16 md:py-24" data-testid={`project-${p.id}`}>
    <div className="mb-10 flex items-end justify-between gap-6">
      <div className="min-w-0">
        <h3 className="mt-3 font-display text-[8.5vw] font-extrabold uppercase leading-[0.9] tracking-tight text-white sm:text-5xl lg:text-7xl">
          <span className="block overflow-hidden">
            <motion.span className="block" initial={{ y: "100%" }} whileInView={{ y: "0%" }} viewport={{ once: true, amount: 0.1 }} transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}>{p.title}</motion.span>
          </span>
        </h3>
      </div>
      <span className="hidden font-display text-7xl font-extrabold text-stroke md:block lg:text-9xl">{p.index}</span>
    </div>
    <div className="grid gap-10 lg:grid-cols-12">
      <Reveal className={`lg:col-span-7 ${flip ? "lg:order-2" : ""}`}><Visual p={p} /></Reveal>
      <div className="lg:col-span-5">
        <Reveal><p className="font-serif-x text-2xl leading-snug text-slate-100 md:text-3xl">{p.tagline}</p></Reveal>
        <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2">
          <Reveal delay={0.05}><p className="eyebrow text-[#f0abfc]">Problem</p><p className="mt-2 text-sm leading-relaxed text-slate-300">{p.problem}</p></Reveal>
          <Reveal delay={0.1}><p className="eyebrow text-[#67e8f9]">Solution</p><p className="mt-2 text-sm leading-relaxed text-slate-300">{p.solution}</p></Reveal>
        </div>
        <Reveal delay={0.12}>
          <ul className="mt-8 space-y-2.5 border-t border-white/10 pt-6">
            {p.features.map((f) => (
              <li key={f} className="flex gap-3 text-sm text-slate-200"><span className="mt-2 h-1 w-3 shrink-0 bg-[#7c9bff]" />{f}</li>
            ))}
          </ul>
        </Reveal>
        <Reveal delay={0.15}>
          <div className="mt-8 flex flex-wrap gap-2">
            {p.stack.map((s) => <span key={s} className="rounded-full border border-white/10 bg-white/[0.03] px-3 py-1 font-mono-x text-xs text-slate-300">{s}</span>)}
          </div>
          <div className="mt-8">
            {p.repo ? (
              <a href={p.repo} target="_blank" rel="noreferrer" data-testid={`project-${p.id}-repo`} className="group inline-flex items-center gap-2 rounded-full bg-white px-5 py-3 text-sm font-semibold text-[#07090E] transition-colors hover:bg-[#c9d6ff]">
                <Github size={16} /> View repository <ArrowUpRight size={15} className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>
            ) : (
              <span className="inline-flex items-center gap-2 rounded-full border border-dashed border-white/20 px-4 py-2.5 font-mono-x text-xs text-slate-300" data-testid={`project-${p.id}-note`}>{p.note}</span>
            )}
          </div>
        </Reveal>
      </div>
    </div>
  </article>
);

export const Projects = () => (
  <section id="projects" className="relative bg-[#07090E] px-5 py-28 md:px-10 md:py-40" data-testid="projects-section">
    <div className="mx-auto max-w-[1400px]">
      <SectionHead code="03" eyebrow="Selected work" title="Built to" accent="ship.">
        Three projects, each a step further from code and closer to infrastructure — from a secured API, to a GitOps pipeline on AWS EKS, to self-healing pods.
      </SectionHead>
      {PROJECTS.map((p, i) => <Project key={p.id} p={p} flip={i % 2 === 1} />)}
    </div>
  </section>
);
