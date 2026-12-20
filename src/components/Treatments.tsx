import Image from "next/image";
import { AlignCenterHorizontal, ArrowUpRight, Crown, Layers, Sparkles, Wrench } from "lucide-react";
import { Reveal } from "@/components/Reveal";
import { PROCEDURES } from "@/data/site";
import { procedureMessage, whatsappUrl } from "@/lib/whatsapp";

const ICONS: Record<string, typeof Wrench> = {
  implantes: Wrench,
  protocolo: Layers,
  protese: Crown,
  estetica: Sparkles,
  invisalign: AlignCenterHorizontal,
};

export function Treatments() {
  return (
    <section id="tratamentos" className="pb-20 lg:pb-28" aria-labelledby="tratamentos-titulo">
      <div className="container-x grid items-center gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
        <Reveal className="relative aspect-[4/3] w-full overflow-hidden rounded-[1.4rem] bg-navy-950 shadow-[0_24px_50px_-24px_rgba(31,27,22,0.5)] lg:aspect-[3/4]">
          <Image
            src="/images/clinic-lounge.jpg"
            alt="Ambiente acolhedor de recepção da clínica Oral Fácil em tons de creme e dourado"
            fill
            sizes="(min-width:1024px) 36vw, 100vw"
            className="object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-navy-950/60 via-transparent to-transparent" aria-hidden="true" />
          <p className="absolute bottom-5 left-5 right-5 text-xs font-medium text-white/85">
            Ambiente ilustrativo — fotos reais da clínica serão inseridas após confirmação.
          </p>
        </Reveal>

        <div>
          <Reveal>
            <p className="eyebrow-line">O que fazemos</p>
            <h2 id="tratamentos-titulo" className="h-section mt-5">
              Implantes, próteses <span className="accent">e estética</span>
            </h2>
          </Reveal>
          <ul className="mt-9 grid gap-4 sm:grid-cols-2">
            {PROCEDURES.map((p, i) => {
              const Icon = ICONS[p.id] ?? Sparkles;
              return (
                <Reveal as="li" key={p.id} delay={i * 0.06} className={i === PROCEDURES.length - 1 ? "sm:col-span-2" : ""}>
                  <a
                    href={whatsappUrl(procedureMessage(p.name))}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="card-soft group flex h-full gap-4 p-5"
                  >
                    <span className="icon-tile shrink-0"><Icon className="h-6 w-6" strokeWidth={1.6} aria-hidden="true" /></span>
                    <span className="min-w-0 flex-1">
                      <span className="flex items-start justify-between gap-2">
                        <span className="font-bold leading-snug text-slate-900">{p.name}</span>
                        <ArrowUpRight className="h-4 w-4 shrink-0 text-blue-500 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden="true" />
                      </span>
                      <span className="mt-1.5 block text-sm leading-snug text-slate-500">{p.short}</span>
                      <span className="mt-3 block text-xs font-semibold text-blue-500">Agendar avaliação pelo WhatsApp</span>
                      <span className="sr-only">(abre o WhatsApp em nova aba)</span>
                    </span>
                  </a>
                </Reveal>
              );
            })}
          </ul>
        </div>
      </div>
    </section>
  );
}

