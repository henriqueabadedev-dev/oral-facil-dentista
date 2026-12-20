"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "motion/react";
import { HeartHandshake, ShieldCheck, Sparkles, Star } from "lucide-react";
import { WhatsAppButton } from "@/components/WhatsAppButton";
import { SITE } from "@/data/site";

const ease = [0.22, 1, 0.36, 1] as const;

const HIGHLIGHTS = [
  { icon: HeartHandshake, label: "Atendimento acolhedor e humano" },
  { icon: Sparkles, label: "Implantes, protocolo, estética e Invisalign" },
  { icon: ShieldCheck, label: "Acompanhamento em cada etapa" },
];

export function Hero() {
  const reduce = useReducedMotion();
  const fade = (delay: number) =>
    reduce ? {} : { initial: { opacity: 0, y: 20 }, animate: { opacity: 1, y: 0 }, transition: { duration: 0.85, delay, ease } };

  return (
    <section id="topo" className="relative overflow-hidden bg-gradient-to-br from-navy-950 via-navy-900 to-navy-800 text-white">
      <div className="pointer-events-none absolute -left-24 top-16 h-[28rem] w-[28rem] rounded-full bg-[radial-gradient(circle,rgba(212,175,106,0.22),transparent_65%)]" aria-hidden="true" />
      <div className="pointer-events-none absolute -right-24 bottom-0 h-[30rem] w-[30rem] rounded-full bg-[radial-gradient(circle,rgba(212,175,106,0.16),transparent_65%)]" aria-hidden="true" />

      <div className="container-x relative grid items-center gap-12 pb-20 pt-28 lg:grid-cols-[1.08fr_0.92fr] lg:gap-12 lg:pb-24 lg:pt-32">
        <div>
          <motion.p
            className="inline-flex items-center gap-2 rounded-full border border-cyan-400/35 bg-white/[0.04] px-4 py-1.5 text-[0.72rem] font-semibold uppercase tracking-[0.2em] text-cyan-400"
            {...fade(0.05)}
          >
            <Star className="h-3.5 w-3.5 fill-cyan-400" aria-hidden="true" />
            Membro Oficial Infinity Prime · Experience 17
          </motion.p>

          <motion.h1
            className="mt-6 font-heading text-[clamp(3.1rem,6.6vw,5.8rem)] font-bold uppercase leading-[0.95] tracking-[0.01em]"
            {...fade(0.15)}
          >
            Não era apenas um dente.{" "}
            <em className="block font-display text-[0.96em] font-medium italic normal-case tracking-normal text-cyan-400">
              Era a liberdade de sorrir.
            </em>
          </motion.h1>

          <motion.p className="mt-6 max-w-lg text-[1.02rem] leading-relaxed text-white/75" {...fade(0.28)}>
            Há {SITE.yearsOfExperience} anos acompanhando pacientes em implantes, prótese protocolo, próteses, estética e
            Invisalign — ouvindo a sua história antes de falar em procedimento.
          </motion.p>

          <motion.div className="mt-8 flex flex-wrap items-center gap-4" {...fade(0.38)}>
            <WhatsAppButton label="Agendar avaliação" variant="white" location="hero" />
            <a
              href="#tratamentos"
              className="group inline-flex min-h-12 items-center gap-2 px-4 text-sm font-semibold text-white/85 underline decoration-cyan-400/50 underline-offset-8 transition-colors hover:text-cyan-400"
            >
              Conhecer tratamentos
              <span aria-hidden="true" className="transition-transform group-hover:translate-x-1">→</span>
            </a>
          </motion.div>

          <motion.ul className="mt-10 grid gap-3 border-t border-white/10 pt-7 sm:grid-cols-3" {...fade(0.48)}>
            {HIGHLIGHTS.map(({ icon: Icon, label }) => (
              <li key={label} className="flex items-start gap-2.5 text-xs leading-snug text-white/75">
                <Icon className="mt-0.5 h-4 w-4 shrink-0 text-cyan-400" strokeWidth={1.6} aria-hidden="true" />
                <span>{label}</span>
              </li>
            ))}
          </motion.ul>
        </div>

        <motion.div className="relative mx-auto w-full max-w-[27rem] lg:ml-auto lg:max-w-[29rem]" {...fade(0.22)}>
          <div className="relative aspect-[3/4] w-full overflow-hidden rounded-[2rem] border border-cyan-400/25 bg-navy-900 shadow-[0_30px_70px_-24px_rgba(0,0,0,0.65)]">
            <Image
              src="/images/smile-closeup.jpg"
              alt="Paciente sorrindo naturalmente sob luz quente"
              fill
              priority
              sizes="(min-width:1024px) 36vw, 90vw"
              className="object-cover object-top"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-navy-950/65 via-transparent to-transparent" aria-hidden="true" />
          </div>

          <div className="float-y absolute -bottom-5 left-3 rounded-2xl border border-cyan-400/30 bg-navy-950/95 px-5 py-4 shadow-2xl backdrop-blur sm:-left-6">
            <p className="font-display text-4xl font-semibold leading-none text-cyan-400">
              {SITE.patientsLabel}
            </p>
            <p className="mt-1.5 text-xs leading-snug text-white/75">
              pacientes com o sorriso renovado
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
