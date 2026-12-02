import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { Logo } from "./Logo";
import { Reveal } from "./motion";

const FACTS = [
  { k: "Degree", v: "B.E. Information Science & Engineering", s: "DSATM · 2023–2026" },
  { k: "Foundation", v: "Diploma, Electrical & Electronics", s: "R N Shetty Institute · 2020–2023" },
  { k: "Experience", v: "Android + GenAI Intern", s: "MindMatrix · Feb–May 2026" },
  { k: "Base", v: "Bengaluru, India", s: "Open to on-site & remote" },
];

const Emblem = () => {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const rot = useTransform(scrollYProgress, [0, 1], [-25, 25]);
  const y = useTransform(scrollYProgress, [0, 1], [40, -40]);
  return (
    <div ref={ref} className="relative aspect-[4/5] w-full overflow-hidden rounded-[28px] border border-white/10 bg-[#0b0f18]" data-testid="about-emblem">
      <div className="absolute inset-0 grid-lines" />
      <div className="absolute left-1/2 top-1/2 h-2/3 w-2/3 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#4f7dff]/25 blur-[80px]" />
      <motion.svg style={{ rotate: rot }} viewBox="0 0 200 200" className="absolute inset-[8%] h-[84%] w-[84%]">
        {[90, 70, 50].map((r, i) => (
          <circle key={r} cx="100" cy="100" r={r} fill="none" stroke={["#7c9bff", "#a78bfa", "#22d3ee"][i]} strokeOpacity="0.35" strokeDasharray={i === 1 ? "2 6" : "1 0"} />
        ))}
        {[0, 60, 120, 180, 240, 300].map((a) => (
          <circle key={a} cx={100 + 90 * Math.cos((a * Math.PI) / 180)} cy={100 + 90 * Math.sin((a * Math.PI) / 180)} r="3" fill="#9fb7ff" />
        ))}
      </motion.svg>
      <motion.div style={{ y }} className="absolute inset-0 flex items-center justify-center">
        <Logo size={150} />
      </motion.div>
      <div className="absolute inset-x-5 bottom-5 flex items-center justify-between font-mono-x text-xs text-slate-400">
        <span>MS/INFRA — ID</span><span>12.97°N 77.59°E</span>
      </div>
      <div className="absolute left-5 top-5 font-mono-x text-xs text-slate-400">status: <span className="text-emerald-300">learning --watch</span></div>
    </div>
  );
};

export const About = () => (
  <section id="about" className="relative bg-[#07090E] px-5 py-28 md:px-10 md:py-40" data-testid="about-section">
    <div className="mx-auto max-w-[1400px]">
      <div className="grid gap-10 md:grid-cols-12">
        <Reveal className="md:col-span-3"><p className="eyebrow text-[#8fb0ff]">01 — About</p></Reveal>
        <div className="md:col-span-9">
          <Reveal>
            <h2 className="font-display text-5xl font-extrabold uppercase leading-[0.9] tracking-tight text-white sm:text-6xl lg:text-8xl">
              Behind <br />the <span className="font-serif-x font-normal normal-case italic text-gradient">code.</span>
            </h2>
          </Reveal>
        </div>
      </div>

      <div className="mt-16 grid gap-12 md:mt-24 md:grid-cols-12">
        <div className="md:col-span-5"><Reveal><Emblem /></Reveal></div>
        <div className="md:col-span-7 md:pl-8">
          <Reveal>
            <p className="font-serif-x text-3xl leading-[1.15] text-slate-100 md:text-[2.6rem]">
              I started with circuits and current. Now I'm drawn to the systems that keep software <em className="text-gradient">running</em> — reliably, securely, at scale.
            </p>
          </Reveal>
          <div className="mt-10 grid gap-8 text-base leading-relaxed text-slate-300 sm:grid-cols-2">
            <Reveal delay={0.05}>
              <p>A diploma in Electrical & Electronics gave me a systems mindset; an Information Science degree at DSATM turned it toward software. Along the way I built backend projects like the Acquisitions API — Node.js, Express, PostgreSQL, Drizzle, JWT and Arcjet.</p>
            </Reveal>
            <Reveal delay={0.12}>
              <p>What really hooked me is everything after the code: containerising with Docker, orchestrating with Kubernetes, wiring CI/CD with GitHub Actions and Jenkins, and shipping to AWS EKS with GitOps. I learn by building — and I'm always building the next thing.</p>
            </Reveal>
          </div>
          <div className="mt-14 grid grid-cols-1 border-t border-white/10 sm:grid-cols-2">
            {FACTS.map((f, i) => (
              <Reveal key={f.k} delay={i * 0.06} className={`border-b border-white/10 py-6 ${i % 2 === 0 ? "sm:border-r sm:pr-6" : "sm:pl-6"}`}>
                <p className="eyebrow text-slate-400">{f.k}</p>
                <p className="mt-2 font-display text-xl font-semibold text-white" data-testid={`about-fact-${i}`}>{f.v}</p>
                <p className="mt-1 text-sm text-slate-400">{f.s}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </div>
  </section>
);
