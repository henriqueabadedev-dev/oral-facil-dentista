import Image from "next/image";
import { Anchor, Heart, MessageSquareText, Smile, Utensils } from "lucide-react";
import { Reveal } from "@/components/Reveal";
import { WhatsAppButton } from "@/components/WhatsAppButton";

const LEFT = [
  { icon: Utensils, title: "Mastigar sem medo", text: "Voltar a comer o que ficou para trás." },
  { icon: MessageSquareText, title: "Falar com naturalidade", text: "Segurança nas conversas do dia a dia." },
];
const RIGHT = [
  { icon: Heart, title: "Se reconhecer no espelho", text: "Voltar a gostar da própria imagem." },
  { icon: Smile, title: "Sorrir sem tampar a boca", text: "Nas fotos e nos encontros em família." },
  { icon: Anchor, title: "Retorno acompanhado", text: "Pós-operatório acompanhado de perto." },
];

type Item = (typeof LEFT)[number];

function Callout({ item, align }: { item: Item; align: "left" | "right" }) {
  const Icon = item.icon;
  return (
    <li className={`card-soft flex items-start gap-3 p-4 ${align === "left" ? "lg:flex-row-reverse lg:text-right" : ""}`}>
      <span className="icon-tile !h-10 !w-10 shrink-0"><Icon className="h-5 w-5" strokeWidth={1.6} aria-hidden="true" /></span>
      <span>
        <span className="block font-bold leading-snug">{item.title}</span>
        <span className="mt-1 block text-sm leading-snug text-slate-500">{item.text}</span>
      </span>
    </li>
  );
}

export function Benefits() {
  return (
    <section className="bg-ice-50 section-pad" aria-labelledby="beneficios-titulo">
      <div className="container-x">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <Reveal>
            <p className="eyebrow-line">Na prática</p>
            <h2 id="beneficios-titulo" className="h-section mt-5 max-w-xl">
              O que muda <span className="accent">fora da cadeira</span>
            </h2>
          </Reveal>
          <Reveal delay={0.1}>
            <WhatsAppButton label="Falar com a equipe" variant="outline" icon={false} location="beneficios" />
          </Reveal>
        </div>

        <div className="mt-14 grid items-center gap-6 lg:grid-cols-[1fr_auto_1fr] lg:gap-10">
          <ul className="grid gap-4 lg:order-1">
            {LEFT.map((i) => <Callout key={i.title} item={i} align="left" />)}
          </ul>
          <Reveal className="relative mx-auto order-first aspect-square w-[16rem] sm:w-[20rem] lg:order-2 lg:w-[24rem]">
            <div className="absolute inset-0 rounded-full border border-dashed border-blue-500/40" aria-hidden="true" />
            <div className="relative m-4 aspect-square overflow-hidden rounded-full bg-navy-950 shadow-[0_30px_60px_-25px_rgba(168,127,46,0.45)]">
              <Image
                src="/images/patient-outdoor.jpg"
                alt="Paciente sorrindo ao ar livre com confiança"
                fill
                sizes="(min-width:1024px) 24rem, 18rem"
                className="object-cover"
              />
            </div>
          </Reveal>
          <ul className="grid gap-4 lg:order-3">
            {RIGHT.map((i) => <Callout key={i.title} item={i} align="right" />)}
          </ul>
        </div>

        <div className="mt-12 flex flex-col items-center gap-3 text-center">
          <p className="max-w-lg text-sm text-slate-500">Cuidar do sorriso é cuidar de como você come, fala e se sente.</p>
          <WhatsAppButton label="Iniciar minha avaliação" variant="primary" location="beneficios-final" />
        </div>
      </div>
    </section>
  );
}
