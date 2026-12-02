import { motion, useScroll } from "framer-motion";
import { useRef } from "react";
import { JOURNEY } from "../../data/content";
import { Reveal, SectionHead } from "./motion";

const TYPE_COLOR = { Experience: "#34d399", Education: "#7c9bff", Training: "#a78bfa" };

export const Journey = () => {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 70%", "end 60%"] });
  return (
    <section id="journey" className="relative bg-[#07090E] px-5 py-28 md:px-10 md:py-40" data-testid="journey-section">
      <div className="mx-auto max-w-[1400px]">
        <SectionHead code="05" eyebrow="Journey" title="The path" accent="so far.">
          Education, experience and training — listed exactly as they are.
        </SectionHead>
        <div ref={ref} className="relative md:ml-[25%]">
          <div className="absolute left-[7px] top-0 h-full w-px bg-white/10" />
          <motion.div className="absolute left-[7px] top-0 h-full w-px origin-top bg-gradient-to-b from-[#4f7dff] via-[#8b5cf6] to-[#22d3ee]" style={{ scaleY: scrollYProgress }} />
          {JOURNEY.map((j, i) => (
            <Reveal key={j.title} className="relative pb-14 pl-10 last:pb-0 md:pl-16">
              <span className="absolute left-0 top-1.5 h-[15px] w-[15px] rounded-full border-2 bg-[#07090E]" style={{ borderColor: TYPE_COLOR[j.type] }} />
              <div className="grid gap-3 md:grid-cols-12 md:gap-8" data-testid={`journey-item-${i}`}>
                <div className="md:col-span-4">
                  <p className="font-mono-x text-sm text-slate-300">{j.period}</p>
                  <p className="eyebrow mt-2" style={{ color: TYPE_COLOR[j.type] }}>{j.type}</p>
                </div>
                <div className="md:col-span-8">
                  <h3 className="font-display text-2xl font-bold leading-tight text-white md:text-3xl">{j.title}</h3>
                  <p className="mt-1 text-slate-300">{j.org}</p>
                  <ul className="mt-4 space-y-1.5">
                    {j.points.map((p) => <li key={p} className="flex gap-3 text-sm text-slate-400"><span className="mt-2 h-px w-3 shrink-0 bg-slate-500" />{p}</li>)}
                  </ul>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
};
