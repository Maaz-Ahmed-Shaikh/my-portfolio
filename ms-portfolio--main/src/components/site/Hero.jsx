import { motion, useMotionValue, useSpring } from "framer-motion";
import { ArrowDownRight, Download, Github, Linkedin, MapPin } from "lucide-react";
import { lazy, Suspense, useEffect, useMemo, useState } from "react";
import { PROFILE } from "../../data/content";
import { Logo } from "./Logo";
import { Magnetic, MaskLines, scrollToId } from "./motion";
import { downloadResume } from "./resume";

const HeroScene = lazy(() => import("./HeroScene"));

const hasWebGL = () => {
  try {
    const c = document.createElement("canvas");
    return !!(window.WebGLRenderingContext && (c.getContext("webgl2") || c.getContext("webgl")));
  } catch { return false; }
};

const RoleRotator = () => {
  const [i, setI] = useState(0);
  useEffect(() => {
    const t = setInterval(() => setI((v) => (v + 1) % PROFILE.roles.length), 2600);
    return () => clearInterval(t);
  }, []);
  return (
    <span className="relative inline-block h-[1.4em] min-w-[22ch] overflow-hidden align-bottom" data-testid="hero-role-rotator">
      <motion.span key={i} className="absolute left-0 top-0 whitespace-nowrap text-white"
        initial={{ y: "100%", opacity: 0 }} animate={{ y: "0%", opacity: 1 }}
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}>
        {PROFILE.roles[i]}
      </motion.span>
    </span>
  );
};

const Fallback = () => (
  <div className="absolute inset-0 flex items-center justify-center" data-testid="hero-webgl-fallback">
    <div className="absolute h-[60vmin] w-[60vmin] rounded-full bg-[#4f7dff]/20 blur-[100px]" />
    <Logo size={180} className="relative opacity-90" />
  </div>
);

export const Hero = ({ ready }) => {
  const webgl = useMemo(hasWebGL, []);
  const reduced = useMemo(() => window.matchMedia("(prefers-reduced-motion: reduce)").matches, []);
  const mobile = useMemo(() => window.innerWidth < 768, []);
  const cx = useMotionValue(-200);
  const cy = useMotionValue(-200);
  const sx = useSpring(cx, { stiffness: 300, damping: 30 });
  const sy = useSpring(cy, { stiffness: 300, damping: 30 });
  const onMove = (e) => { const r = e.currentTarget.getBoundingClientRect(); cx.set(e.clientX - r.left); cy.set(e.clientY - r.top); };
  const d = 0.15;

  return (
    <section id="top" onMouseMove={onMove} className="relative min-h-[100svh] overflow-hidden bg-[#07090E]" data-testid="hero-section">
      <div className="pointer-events-none absolute inset-0 grid-lines opacity-60" />
      <div className="pointer-events-none absolute left-1/2 top-1/2 h-[70vmin] w-[70vmin] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#3b4dff]/15 blur-[120px]" />
      <div className="absolute inset-0 md:left-[30%]">
        {webgl ? <Suspense fallback={<Fallback />}><HeroScene still={reduced} mobile={mobile} /></Suspense> : <Fallback />}
      </div>
      <motion.div aria-hidden className="pointer-events-none absolute left-0 top-0 hidden h-64 w-64 rounded-full bg-[#8b5cf6]/20 blur-3xl md:block" style={{ x: sx, y: sy, translateX: "-50%", translateY: "-50%" }} />
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#07090E] via-[#07090E]/60 to-transparent md:via-[#07090E]/30" />
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-[#07090E] to-transparent" />

      <div className="relative z-10 mx-auto flex min-h-[100svh] max-w-[1400px] flex-col justify-end px-5 pb-10 pt-32 md:px-10 md:pb-14">
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: ready ? 1 : 0 }} transition={{ delay: d + 0.9 }}
          className="mb-8 flex flex-wrap items-center gap-3">
          <span className="inline-flex items-center gap-2 rounded-full border border-emerald-400/25 bg-emerald-400/10 px-3 py-1.5 text-xs text-emerald-200" data-testid="hero-availability">
            <span className="relative flex h-2 w-2"><span className="pulse-ring absolute inset-0 rounded-full bg-emerald-400" /><span className="relative h-2 w-2 rounded-full bg-emerald-400" /></span>
            Open to Cloud / DevOps roles & internships
          </span>
          <span className="inline-flex items-center gap-1.5 text-xs text-slate-400"><MapPin size={13} />{PROFILE.location}</span>
        </motion.div>

        <p className="eyebrow mb-4 text-slate-400">
          <MaskLines show={ready} lines={["Hi, I'm"]} delay={d} />
        </p>
        <h1 className="font-display font-extrabold uppercase leading-[0.86] tracking-[-0.03em] text-white" data-testid="hero-name">
          <MaskLines show={ready} delay={d + 0.08} lines={["Maaz Ahmed", <span key="s">Shaikh<span className="text-[#7c9bff]">.</span></span>]} lineClass="text-[12.5vw] md:text-[7.2vw] 2xl:text-[7.5rem]" />
        </h1>

        <div className="mt-8 grid gap-8 md:mt-10 md:grid-cols-12 md:items-end">
          <div className="md:col-span-6">
            <h2 className="font-serif-x text-3xl leading-[1.05] text-slate-100 sm:text-4xl lg:text-5xl" data-testid="hero-headline">
              <MaskLines show={ready} delay={d + 0.35} lines={["I build, automate & deploy", <span key="x" className="italic text-gradient">scalable applications.</span>]} />
            </h2>
          </div>
          <motion.div className="md:col-span-6 md:pl-10" initial={{ opacity: 0, y: 20 }} animate={{ opacity: ready ? 1 : 0, y: ready ? 0 : 20 }} transition={{ delay: d + 0.7, duration: 0.8 }}>
            <p className="font-mono-x text-sm text-slate-400">
              &gt; <RoleRotator />
            </p>
            <p className="mt-3 max-w-md text-sm leading-relaxed text-slate-300 md:text-base">
              Turning code into infrastructure. Cloud · DevOps · Automation · Backend Engineering — I care about how software is built, secured, containerised, shipped and kept alive.
            </p>
            <div className="mt-6 flex flex-wrap items-center gap-3">
              <Magnetic>
                <button onClick={() => scrollToId("projects")} data-testid="hero-explore-btn" className="group inline-flex items-center gap-2 rounded-full bg-white px-6 py-3.5 text-sm font-semibold text-[#07090E] transition-colors hover:bg-[#c9d6ff]">
                  Explore my work <ArrowDownRight size={16} className="transition-transform duration-300 group-hover:rotate-45" />
                </button>
              </Magnetic>
              <Magnetic>
                <button onClick={downloadResume} data-testid="hero-resume-btn" className="inline-flex items-center gap-2 rounded-full border border-white/20 px-6 py-3.5 text-sm font-semibold text-white transition-colors hover:border-white/50 hover:bg-white/5">
                  <Download size={15} /> Resume
                </button>
              </Magnetic>
              <a href={PROFILE.github} target="_blank" rel="noreferrer" aria-label="GitHub" data-testid="hero-github-link" className="flex h-12 w-12 items-center justify-center rounded-full border border-white/15 text-slate-200 transition-colors hover:bg-white hover:text-[#07090E]"><Github size={18} /></a>
              <a href={PROFILE.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn" data-testid="hero-linkedin-link" className="flex h-12 w-12 items-center justify-center rounded-full border border-white/15 text-slate-200 transition-colors hover:bg-white hover:text-[#07090E]"><Linkedin size={18} /></a>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
