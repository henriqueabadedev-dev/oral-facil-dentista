import Image from "next/image";
import { ClipboardList, HeartPulse, Microscope, ScanSearch } from "lucide-react";
import { Reveal } from "@/components/Reveal";

const STEPS = [
  { n: "01", icon: ClipboardList, title: "Conversa e Avaliação", text: "Você conta o que sente e deseja. A avaliação clínica mostra o caminho." },
  { n: "02", icon: ScanSearch, title: "Diagnóstico Claro", text: "Entendimento do seu caso, explicado com clareza e sem pressa." },
  { n: "03", icon: Microscope, title: "Tratamento Personalizado", text: "Plano individual, conduzido com cuidado e acolhimento." },
  { n: "04", icon: HeartPulse, title: "Acompanhamento", text: "Pós-operatório e revisões para manter o resultado." },
];

function Step({ s, delay }: { s: (typeof STEPS)[number]; delay: number }) {
  const Icon = s.icon;
  return (
    <Reveal as="li" delay={delay} className="card-soft relative p-6">
      <span className="absolute right-5 top-5 rounded-full border border-line px-3 py-1 text-[0.65rem] font-semibold text-slate-500">Passo {s.n}</span>
      <span className="icon-tile"><Icon className="h-6 w-6" strokeWidth={1.6} aria-hidden="true" /></span>
      <h3 className="mt-5 text-lg font-bold leading-snug">{s.title}</h3>
      <p className="mt-2 text-sm leading-relaxed text-slate-500">{s.text}</p>
    </Reveal>
  );
}

export function Process() {
  return (
    <section id="processo" className="bg-ice-50 section-pad" aria-labelledby="processo-titulo">
      <div className="container-x">
        <div className="grid gap-6 lg:grid-cols-2 lg:items-end">
          <Reveal>
            <p className="eyebrow-line">Etapas</p>
            <h2 id="processo-titulo" className="h-section mt-5">
              O que acontece desde a <span className="accent">primeira mensagem</span>
            </h2>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="max-w-lg leading-relaxed text-slate-500 lg:ml-auto">
              Uma abordagem em etapas, para você saber o que esperar antes de decidir qualquer coisa.
            </p>
          </Reveal>
        </div>

        <ol className="mt-12 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          <Step s={STEPS[0]} delay={0} />
          <Step s={STEPS[1]} delay={0.06} />
          <li aria-hidden="true" className="relative hidden overflow-hidden rounded-[1.1rem] bg-navy-900 lg:block">
            <Image
              src="/images/dental-lab.jpg"
              alt=""
              fill
              sizes="30vw"
              className="object-cover opacity-90"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-navy-950/50 via-transparent to-transparent" />
          </li>
          <Reveal as="li" delay={0.1} className="rounded-[1.1rem] bg-ice-100 p-6 md:col-span-2 lg:col-span-1">
            <span className="icon-tile bg-white"><HeartPulse className="h-6 w-6" strokeWidth={1.6} aria-hidden="true" /></span>
            <h3 className="mt-5 text-lg font-bold leading-snug">Uma Jornada Completa de Cuidado</h3>
            <p className="mt-2 text-sm leading-relaxed text-slate-500">
              Do primeiro contato ao pós-operatório, você é acompanhado por uma equipe que explica cada decisão.
            </p>
          </Reveal>
          <Step s={STEPS[2]} delay={0.14} />
          <Step s={STEPS[3]} delay={0.18} />
        </ol>
      </div>
    </section>
  );
}
