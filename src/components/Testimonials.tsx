"use client";

import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { ArrowLeft, ArrowRight, Quote } from "lucide-react";
import { TESTIMONIALS } from "@/data/site";
import { Reveal } from "@/components/Reveal";

export function Testimonials() {
  const [i, setI] = useState(0);
  const reduce = useReducedMotion();
  const t = TESTIMONIALS[i];
  const go = (d: number) => setI((v) => (v + d + TESTIMONIALS.length) % TESTIMONIALS.length);

  return (
    <section id="historias" className="on-navy relative overflow-hidden bg-navy-950 text-white section-pad" aria-labelledby="historias-titulo">
      <div className="pointer-events-none absolute -right-24 top-0 h-[28rem] w-[28rem] rounded-full bg-[radial-gradient(circle,rgba(212,175,106,0.16),transparent_68%)]" aria-hidden="true" />
      <div className="container-x relative">
        <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
          <Reveal>
            <p className="inline-flex items-center gap-3 text-[0.72rem] font-bold uppercase tracking-[0.18em] text-cyan-400">
              Histórias reais <span className="h-0.5 w-10 bg-cyan-400" />
            </p>
            <h2 id="historias-titulo" className="h-section mt-4">
              Liberdade de <span className="accent">viver e sorrir</span>
            </h2>
          </Reveal>

          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => go(-1)}
              aria-label="Depoimento anterior"
              className="grid h-12 w-12 place-items-center rounded-full border border-white/25 text-white transition-colors hover:border-cyan-400 hover:bg-cyan-400 hover:text-navy-950"
            >
              <ArrowLeft className="h-5 w-5" />
            </button>
            <button
              type="button"
              onClick={() => go(1)}
              aria-label="Próximo depoimento"
              className="grid h-12 w-12 place-items-center rounded-full border border-white/25 text-white transition-colors hover:border-cyan-400 hover:bg-cyan-400 hover:text-navy-950"
            >
              <ArrowRight className="h-5 w-5" />
            </button>
          </div>
        </div>

        <div className="mt-12 rounded-[1.6rem] border border-white/10 bg-white/[0.03] p-8 sm:p-12 lg:p-16" aria-live="polite">
          <Quote className="h-9 w-9 text-cyan-400/70" strokeWidth={1.4} aria-hidden="true" />
          <div className="mt-6 min-h-[11rem] sm:min-h-[9.5rem]">
            <AnimatePresence mode="wait">
              <motion.figure
                key={i}
                initial={reduce ? false : { opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                exit={reduce ? { opacity: 0 } : { opacity: 0, y: -14 }}
                transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
              >
                <blockquote className="font-display text-[clamp(1.7rem,3.6vw,2.9rem)] italic leading-[1.18] text-white">
                  &ldquo;{t.quote}&rdquo;
                </blockquote>
                <figcaption className="mt-8 flex items-center gap-4 text-sm text-white/70">
                  <span className="h-px w-10 bg-cyan-400" />
                  <span>
                    <strong className="font-semibold text-white">{t.author}</strong> · {t.context}
                  </span>
                </figcaption>
              </motion.figure>
            </AnimatePresence>
          </div>
          <div className="mt-8 flex items-center justify-between gap-4 border-t border-white/10 pt-5 text-xs text-white/50">
            <span>{i + 1} / {TESTIMONIALS.length}</span>
            <span>Textos ilustrativos — substituir por depoimentos reais autorizados.</span>
          </div>
        </div>
      </div>
    </section>
  );
}
