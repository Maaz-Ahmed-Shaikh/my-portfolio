import { motion, useMotionValue, useSpring } from "framer-motion";
import { useRef } from "react";

const EASE = [0.22, 1, 0.36, 1];

export const MaskLines = ({ lines, delay = 0, className = "", lineClass = "", stagger = 0.12, show = true }) => (
  <span className={className}>
    {lines.map((l, i) => (
      <span key={i} className="block overflow-hidden pb-[0.08em]">
        <motion.span
          className={`block ${lineClass}`}
          initial={{ y: "110%" }}
          animate={{ y: show ? "0%" : "110%" }}
          transition={{ duration: 1.1, ease: EASE, delay: delay + i * stagger }}
        >
          {l}
        </motion.span>
      </span>
    ))}
  </span>
);

export const Reveal = ({ children, delay = 0, y = 28, className = "", as = "div" }) => {
  const M = motion[as];
  return (
    <M
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.9, ease: EASE, delay }}
    >
      {children}
    </M>
  );
};

export const SectionHead = ({ code, eyebrow, title, accent, children }) => (
  <div className="mb-14 grid gap-8 md:mb-20 md:grid-cols-12">
    <Reveal className="md:col-span-3">
      <p className="eyebrow text-[#8fb0ff]">{code} — {eyebrow}</p>
    </Reveal>
    <div className="md:col-span-9">
      <Reveal>
        <h2 className="font-display text-4xl font-bold uppercase leading-[0.95] tracking-tight text-white sm:text-5xl lg:text-7xl">
          {title} {accent && <span className="font-serif-x font-normal normal-case italic text-gradient">{accent}</span>}
        </h2>
      </Reveal>
      {children && <Reveal delay={0.1} className="mt-6 max-w-2xl text-base leading-relaxed text-slate-300 md:text-lg">{children}</Reveal>}
    </div>
  </div>
);

export const Magnetic = ({ children, strength = 0.3, className = "" }) => {
  const ref = useRef(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const sx = useSpring(x, { stiffness: 220, damping: 18 });
  const sy = useSpring(y, { stiffness: 220, damping: 18 });
  const onMove = (e) => {
    const r = ref.current.getBoundingClientRect();
    x.set((e.clientX - r.left - r.width / 2) * strength);
    y.set((e.clientY - r.top - r.height / 2) * strength);
  };
  const reset = () => { x.set(0); y.set(0); };
  return (
    <motion.div ref={ref} style={{ x: sx, y: sy }} onMouseMove={onMove} onMouseLeave={reset} className={`inline-block ${className}`}>
      {children}
    </motion.div>
  );
};

export const scrollToId = (id) => {
  const el = document.getElementById(id);
  if (!el) return;
  if (window.__lenis) window.__lenis.scrollTo(el, { offset: -20, duration: 1.4 });
  else el.scrollIntoView({ behavior: "smooth" });
};
