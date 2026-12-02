import { MARQUEE } from "../../data/content";

const Row = () => (
  <div className="flex shrink-0 items-center">
    {MARQUEE.map((m, i) => (
      <span key={i} className="flex items-center">
        <span className={`px-8 font-display text-5xl font-bold uppercase tracking-tight md:text-8xl ${i % 2 ? "text-stroke" : "text-white"}`}>{m}</span>
        <span className="font-serif-x text-4xl italic text-[#7c9bff] md:text-6xl">✦</span>
      </span>
    ))}
  </div>
);

export const Marquee = () => (
  <section aria-label="Focus areas" className="relative overflow-hidden border-y border-white/10 bg-[#07090E] py-8 md:py-12" data-testid="editorial-marquee">
    <div className="marquee-track flex w-max">
      <Row /><Row />
    </div>
  </section>
);
