import { HandHeart, Smile, SmilePlus, Utensils } from "lucide-react";
import { PhotoSlot } from "@/components/PhotoSlot";
import { Reveal } from "@/components/Reveal";
import { SITE } from "@/data/site";

const FEATURES = [
  { icon: Utensils, title: "Voltar a mastigar", text: "Sem medo na hora de sentar à mesa." },
  { icon: SmilePlus, title: "Sorrir nas fotos", text: "Sem tampar a boca ou desviar do clique." },
  { icon: Smile, title: "Explicação clara", text: "Você entende cada etapa antes de decidir." },
  { icon: HandHeart, title: "Pós-operatório acompanhado", text: "Suporte próximo após o procedimento." },
];

export function Approach() {
  return (
    <section className="pb-20 lg:pb-28" aria-labelledby="abordagem-titulo">
      <div className="container-x">
        <div className="grid items-center gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20">
          <Reveal>
            <p className="eyebrow-line">Como trabalhamos</p>
            <h2 id="abordagem-titulo" className="h-section mt-5">
              Escuta primeiro.
              <span className="accent block">Plano depois.</span>
            </h2>
            <p className="mt-6 max-w-md leading-relaxed text-slate-500">
              Cada paciente chega com um motivo diferente: uma prótese que incomoda, a falta de um dente há anos ou a
              vontade de alinhar o sorriso. O plano só é montado depois de ouvir o que faz sentido para você.
            </p>
            <a
              href="#processo"
              className="group mt-8 inline-flex min-h-12 items-center gap-3 rounded-full border border-slate-900/30 px-7 text-[0.92rem] font-semibold transition-all hover:-translate-y-0.5 hover:border-blue-500 hover:text-blue-500"
            >
              Como funciona <span aria-hidden="true" className="transition-transform group-hover:translate-x-1">→</span>
            </a>
          </Reveal>

          <Reveal delay={0.1} className="relative">
            <PhotoSlot src="/images/patient-outdoor.jpg" label="Paciente sorrindo" alt="Paciente sorrindo ao ar livre" className="aspect-[4/3] w-full" />
            <div className="float-y absolute -bottom-6 right-3 max-w-[13rem] rounded-2xl bg-white p-4 shadow-[0_18px_40px_-18px_rgba(31,27,22,0.45)] sm:-right-5">
              <p className="text-3xl font-bold leading-none text-blue-500">{SITE.patientsLabel}</p>
              <p className="mt-2 text-xs leading-snug text-slate-500">pacientes com o sorriso renovado, segundo o perfil da clínica</p>
            </div>
          </Reveal>
        </div>

        <ul className="mt-20 grid gap-y-8 sm:grid-cols-2 lg:mt-24 lg:grid-cols-4">
          {FEATURES.map(({ icon: Icon, title, text }, i) => (
            <Reveal as="li" key={title} delay={i * 0.07} className="flex gap-4 lg:border-l lg:border-line lg:px-7 lg:first:border-l-0 lg:first:pl-0">
              <Icon className="mt-1 h-7 w-7 shrink-0 text-blue-500" strokeWidth={1.6} aria-hidden="true" />
              <div>
                <h3 className="font-bold text-slate-900">{title}</h3>
                <p className="mt-1 text-sm leading-snug text-slate-500">{text}</p>
              </div>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}
