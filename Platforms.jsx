import { motion } from "framer-motion";
import { Users } from "lucide-react";
import { PLATFORMS, GROUPS } from "../config/links";
import { PlatformCard } from "./PlatformCard";

const reveal = {
  initial: { opacity: 0, y: 30 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: 0.15 },
  transition: { duration: 0.9, ease: [0.16, 1, 0.3, 1] },
};

export const Platforms = () => (
  <section id="plataformas" data-testid="platforms-section" className="mx-auto max-w-4xl px-5 sm:px-10">
    <motion.div {...reveal} className="mb-10">
      <p className="font-body text-xs font-bold uppercase tracking-[0.3em] text-[var(--orange)] sm:text-sm">Escolha a sua</p>
      <h2 className="mt-3 font-display text-3xl uppercase text-white sm:text-5xl">Plataformas</h2>
    </motion.div>
    <div className="flex flex-col gap-6">
      {PLATFORMS.map((p, i) => <PlatformCard key={p.id} p={p} index={i} />)}
    </div>

    <motion.div {...reveal} className="mt-20" data-testid="groups-section">
      <h2 className="font-display text-3xl uppercase text-white sm:text-5xl">Grupos</h2>
      {GROUPS.length === 0 ? (
        <div data-testid="groups-coming-soon" className="mt-6 flex items-center gap-4 rounded-[24px] border border-dashed border-white/20 bg-black/40 p-6 backdrop-blur-md">
          <Users className="h-8 w-8 shrink-0 text-[var(--violet)]" />
          <p className="font-body text-sm text-zinc-300 sm:text-base">Em breve os grupos oficiais aparecem aqui.</p>
        </div>
      ) : (
        <div className="mt-6 grid gap-4 sm:grid-cols-2">
          {GROUPS.map((g, i) => (
            <a key={i} href={g.url} target="_blank" rel="noopener noreferrer" data-testid={`group-link-${i}`}
              className="rounded-[24px] border border-[var(--violet)]/50 bg-black/50 p-6 font-display text-lg uppercase text-white transition-colors hover:bg-[var(--violet)]/30">
              {g.name} ↗
            </a>
          ))}
        </div>
      )}
    </motion.div>
  </section>
);
