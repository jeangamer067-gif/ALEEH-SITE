import { useEffect } from "react";
import Lenis from "lenis";
import "./App.css";
import { BG_IMAGE } from "./config/links";
import { Hero } from "./components/Hero";
import { Marquee } from "./components/Marquee";
import { Platforms } from "./components/Platforms";
import { CrownMark } from "./components/CrownMark";

export default function App() {
  useEffect(() => {
    const lenis = new Lenis({ duration: 1.2, smoothWheel: true });
    let id;
    const raf = (t) => { lenis.raf(t); id = requestAnimationFrame(raf); };
    id = requestAnimationFrame(raf);
    return () => { cancelAnimationFrame(id); lenis.destroy(); };
  }, []);

  return (
    <div className="relative min-h-screen overflow-x-hidden bg-[#07020f] text-white" data-testid="landing-root" style={{ "--bg-img": `url("${BG_IMAGE}")` }}>
      <div className="bg-backdrop" style={{ backgroundImage: `url("${BG_IMAGE}")` }} aria-hidden />
      <div className="bg-veil" aria-hidden />
      <div className="grain" aria-hidden />
      <main className="relative z-10 pb-16">
        <Hero />
        <Marquee />
        <Platforms />
        <footer className="mx-auto mt-24 flex max-w-4xl flex-col items-center gap-3 px-5 text-center" data-testid="footer">
          <CrownMark className="h-10 w-10 text-[var(--violet)]" />
          <p className="font-display text-base uppercase tracking-[0.1em]">Aleeh Machado</p>
          <p className="font-body text-xs text-zinc-400">Proibido para menores de 18 anos. Jogue com responsabilidade.</p>
        </footer>
      </main>
    </div>
  );
}
