import { AnimatePresence, motion, useScroll } from "framer-motion";
import Lenis from "lenis";
import { useCallback, useEffect, useState } from "react";
import { Toaster } from "sonner";
import { About } from "@/components/site/About";
import { Contact } from "@/components/site/Contact";
import { Footer } from "@/components/site/Footer";
import { Hero } from "@/components/site/Hero";
import { Journey } from "@/components/site/Journey";
import { Loader } from "@/components/site/Loader";
import { Marquee } from "@/components/site/Marquee";
import { Navbar } from "@/components/site/Navbar";
import { Pipeline } from "@/components/site/Pipeline";
import { Projects } from "@/components/site/Projects";
import { TechUniverse } from "@/components/site/TechUniverse";

const useLenis = () => {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return undefined;
    const lenis = new Lenis({ duration: 1.15, smoothWheel: true });
    window.__lenis = lenis;
    let raf;
    const loop = (t) => { lenis.raf(t); raf = requestAnimationFrame(loop); };
    raf = requestAnimationFrame(loop);
    return () => { cancelAnimationFrame(raf); lenis.destroy(); window.__lenis = null; };
  }, []);
};

const Progress = () => {
  const { scrollYProgress } = useScroll();
  return <motion.div className="fixed left-0 right-0 top-0 z-[70] h-[2px] origin-left bg-gradient-to-r from-[#4f7dff] to-[#8b5cf6]" style={{ scaleX: scrollYProgress }} />;
};

function App() {
  const [loading, setLoading] = useState(true);
  const done = useCallback(() => setLoading(false), []);
  useLenis();
  return (
    <div className="grain relative bg-[#07090E]">
      <AnimatePresence>{loading && <Loader onDone={done} />}</AnimatePresence>
      <Progress />
      <Navbar />
      <main>
        <Hero ready={!loading} />
        <Marquee />
        <About />
        <TechUniverse />
        <Projects />
        <Pipeline />
        <Journey />
        <Contact />
      </main>
      <Footer />
      <Toaster theme="dark" position="bottom-right" richColors />
    </div>
  );
}

export default App;
