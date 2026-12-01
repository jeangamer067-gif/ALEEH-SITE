import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";

export const PlatformCard = ({ p, index }) => (
  <motion.a
    href={p.url}
    target="_blank"
    rel="noopener noreferrer"
    data-testid={`platform-card-${p.id}`}
    initial={{ opacity: 0, y: 40 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, amount: 0.15 }}
    transition={{ duration: 0.9, delay: index * 0.12, ease: [0.16, 1, 0.3, 1] }}
    whileHover={{ y: -6 }}
    className={`platform-card theme-${p.theme} group relative block overflow-hidden rounded-[28px] p-[2px]`}
  >
    <div className="relative flex flex-col items-center gap-6 rounded-[26px] bg-[#0a0412]/90 px-6 py-7 backdrop-blur-xl sm:flex-row sm:justify-between sm:px-10 sm:py-8">
      <span className="card-stripes" aria-hidden />
      <span className="absolute left-6 top-5 font-body text-xs font-bold uppercase tracking-[0.25em] text-zinc-300">
        0{index + 1} · {p.tag}
      </span>
      {p.logo ? (
        <img src={p.logo} alt={p.name} data-testid={`platform-logo-${p.id}`} className="mt-6 w-56 mix-blend-screen sm:mt-4 sm:w-64" />
      ) : (
        <div className={`logo-sprite logo-${p.id} mt-6 w-56 sm:mt-4 sm:w-64`} role="img" aria-label={p.name} data-testid={`platform-logo-${p.id}`} />
      )}
      <span
        data-testid={`platform-button-${p.id}`}
        className="play-btn relative inline-flex w-full items-center justify-center gap-3 overflow-hidden rounded-full px-8 py-4 font-display text-base tracking-[0.06em] text-white sm:w-auto"
      >
        <span className="relative z-10">JOGAR AGORA</span>
        <ArrowUpRight className="relative z-10 h-5 w-5 transition-transform duration-300 group-hover:-translate-y-1 group-hover:translate-x-1" />
      </span>
    </div>
  </motion.a>
);
