import { motion } from "framer-motion";
import { useEffect, useState } from "react";
import { Logo } from "./Logo";

export const Loader = ({ onDone }) => {
  const [n, setN] = useState(0);
  useEffect(() => {
    const start = performance.now();
    let raf;
    const tick = (t) => {
      const p = Math.min(1, (t - start) / 1500);
      setN(Math.round(p * 100));
      if (p < 1) raf = requestAnimationFrame(tick);
      else onDone();
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [onDone]);

  return (
    <motion.div
      data-testid="site-loader"
      className="fixed inset-0 z-[100] flex flex-col justify-between bg-[#07090E] p-6 md:p-10"
      initial={{ clipPath: "inset(0 0 0% 0)" }}
      exit={{ clipPath: "inset(0 0 100% 0)" }}
      transition={{ duration: 1, ease: [0.76, 0, 0.24, 1] }}
    >
      <div className="flex items-center gap-3">
        <Logo size={34} />
        <span className="eyebrow text-slate-400">Provisioning infrastructure</span>
      </div>
      <div className="flex items-end justify-between gap-6">
        <div className="font-mono-x text-xs leading-6 text-slate-400">
          <p>docker compose up ……… {n > 30 ? "ok" : "…"}</p>
          <p>kubectl rollout status … {n > 65 ? "ok" : "…"}</p>
          <p>health check ………… {n > 95 ? "200" : "…"}</p>
        </div>
        <span className="font-display text-7xl font-extrabold leading-none text-white md:text-[10rem]">{n}<span className="text-[#7c9bff]">%</span></span>
      </div>
      <div className="absolute bottom-0 left-0 h-[2px] bg-gradient-to-r from-[#4f7dff] to-[#8b5cf6]" style={{ width: `${n}%` }} />
    </motion.div>
  );
};
