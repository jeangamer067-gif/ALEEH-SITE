const WORDS = ["Os melhores lançamentos", "356x", "ZZ16", "Plataformas do Aleeh Machado", "Jogue agora"];

export const Marquee = () => (
  <div data-testid="marquee" className="relative my-16 -rotate-2 overflow-hidden border-y border-[var(--violet)]/40 bg-black/50 py-4 backdrop-blur-md sm:my-24">
    <div className="marquee-track flex w-max gap-10 whitespace-nowrap font-display text-lg uppercase text-white/90 sm:text-2xl">
      {[...WORDS, ...WORDS, ...WORDS, ...WORDS].map((w, i) => (
        <span key={i} className="flex items-center gap-10">
          {w} <span className="text-[var(--orange)]">✦</span>
        </span>
      ))}
    </div>
  </div>
);
