import { motion, useScroll, useTransform, useMotionValue, useSpring } from "framer-motion";
import { useRef } from "react";
import { BG_IMAGE } from "../config/links";
import { CrownMark } from "./CrownMark";

const ease = [0.16, 1, 0.3, 1];

const MaskLine = ({ children, delay, className = "" }) => (
  <span className="-mx-[0.4em] -my-[0.2em] block overflow-hidden px-[0.4em] pb-[0.28em] pt-[0.2em]">
    <motion.span
      className={`block ${className}`}
      initial={{ y: "105%" }}
      animate={{ y: "0%" }}
      transition={{ duration: 1.1, delay, ease }}
    >
      {children}
    </motion.span>
  </span>
);

export const Hero = () => {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], ["0%", "18%"]);
  const scale = useTransform(scrollYProgress, [0, 1], [1, 1.08]);
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const rx = useSpring(useTransform(my, [-0.5, 0.5], [6, -6]), { stiffness: 80, damping: 15 });
  const ry = useSpring(useTransform(mx, [-0.5, 0.5], [-8, 8]), { stiffness: 80, damping: 15 });

  const onMove = (e) => {
    const r = e.currentTarget.getBoundingClientRect();
    mx.set((e.clientX - r.left) / r.width - 0.5);
    my.set((e.clientY - r.top) / r.height - 0.5);
  };

  return (
    <section ref={ref} data-testid="hero-section" className="relative px-5 pt-6 sm:px-10 lg:px-16">
      <header className="flex items-center justify-between">
        <div className="flex items-center gap-2 text-[var(--violet)]" data-testid="brand-logo">
          <CrownMark className="h-8 w-8 drop-shadow-[0_0_10px_rgba(180,77,255,.9)]" />
          <span className="font-display text-sm uppercase tracking-[0.12em] text-white sm:text-base">Aleeh Machado</span>
        </div>
        <span className="rounded-full border border-white/20 bg-white/5 px-3 py-1 text-xs uppercase tracking-[0.2em] text-zinc-300 backdrop-blur-md font-body font-semibold">
          +18 · Oficial
        </span>
      </header>

      <div className="mx-auto mt-10 grid max-w-7xl items-center gap-10 lg:mt-12 lg:grid-cols-[1fr_1.15fr] lg:gap-12">
        <div className="relative z-10">
          <motion.p
            data-testid="hero-eyebrow"
            initial={{ opacity: 0, letterSpacing: "0.6em" }}
            animate={{ opacity: 1, letterSpacing: "0.32em" }}
            transition={{ duration: 1.4, delay: 0.1, ease }}
            className="mb-6 inline-flex items-center gap-3 rounded-full border border-[var(--orange)]/40 bg-[var(--orange)]/10 px-4 py-2 font-body text-[11px] font-bold uppercase text-[var(--orange)] backdrop-blur-md sm:text-xs"
          >
            <span className="h-2 w-2 animate-pulse rounded-full bg-[var(--orange)] shadow-[0_0_10px_#ff8a1f]" /> Os melhores lançamentos
          </motion.p>
          <h1 data-testid="hero-title" className="font-display uppercase leading-[0.95] text-white">
            <MaskLine delay={0.25} className="flex items-baseline gap-3 text-[2rem] sm:text-6xl lg:text-[3.3rem] xl:text-[3.9rem]">
              Plataformas <span className="font-body text-base font-medium normal-case italic tracking-normal text-zinc-300 sm:text-2xl">do</span>
            </MaskLine>
            <MaskLine delay={0.45} className="title-gradient text-[2.75rem] sm:text-7xl lg:text-[4.3rem] xl:text-[5rem]">Aleeh</MaskLine>
            <MaskLine delay={0.6} className="title-gradient text-[2.75rem] sm:text-7xl lg:text-[4.3rem] xl:text-[5rem]">Machado</MaskLine>
          </h1>
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 1.1, ease }}
            className="mt-7 max-w-md font-body text-sm leading-relaxed text-zinc-300 sm:text-base"
          >
            As plataformas que eu jogo e indico. Toque no botão e comece agora.
          </motion.p>
          <motion.a
            href="#plataformas"
            data-testid="hero-cta"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 1.25, ease }}
            className="mt-8 inline-flex items-center gap-3 rounded-full bg-[var(--violet)] px-7 py-4 font-display text-sm uppercase tracking-[0.08em] text-white shadow-[0_0_40px_rgba(180,77,255,.6)] transition-transform duration-300 hover:scale-105"
          >
            Ver plataformas <span aria-hidden className="text-base">↓</span>
          </motion.a>
        </div>

        <motion.div
          onMouseMove={onMove}
          onMouseLeave={() => { mx.set(0); my.set(0); }}
          initial={{ opacity: 0, clipPath: "inset(12% 12% 12% 12% round 32px)" }}
          animate={{ opacity: 1, clipPath: "inset(0% 0% 0% 0% round 32px)" }}
          transition={{ duration: 1.4, delay: 0.3, ease }}
          style={{ perspective: 1000 }}
          className="relative mx-auto w-full max-w-[760px]"
        >
          <motion.div
            style={{ rotateX: rx, rotateY: ry }}
            className="relative overflow-hidden rounded-[32px] border border-white/10 shadow-[0_30px_120px_-20px_rgba(180,77,255,.7)]"
            data-testid="hero-photo"
          >
            <motion.div
              style={{ y, scale, backgroundImage: `url("${BG_IMAGE}")` }}
              className="hero-photo aspect-[1024/960] w-full"
            />
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#07020f] via-transparent to-transparent" />
            <div data-testid="hero-photo-label" className="absolute bottom-4 left-4 flex items-center gap-2 rounded-full border border-white/15 bg-black/50 px-4 py-1.5 font-display text-[11px] uppercase tracking-[0.12em] text-white backdrop-blur-md">
              <CrownMark className="h-4 w-4 text-[var(--violet)]" /> Aleeh Machado
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};
