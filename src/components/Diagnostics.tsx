import { BadgeCheck, MessageCircleHeart, Route } from "lucide-react";
import { PhotoSlot } from "@/components/PhotoSlot";
import { Reveal } from "@/components/Reveal";

const CHECKS = [
  { icon: MessageCircleHeart, title: "Escuta Atenta", text: "Entendemos suas queixas e expectativas." },
  { icon: BadgeCheck, title: "Análise Individual", text: "Cada caso é avaliado com cuidado." },
  { icon: Route, title: "Plano Claro", text: "Você conhece cada etapa antes de começar." },
];

export function Diagnostics() {
  return (
    <section id="equipe" className="pb-20 lg:pb-28" aria-labelledby="equipe-titulo">
      <div className="container-x grid items-center gap-10 lg:grid-cols-[0.8fr_1fr_0.9fr] lg:gap-10">
        <Reveal>
          <p className="eyebrow-line">A equipe</p>
          <h2 id="equipe-titulo" className="h-section mt-5">
            Quem acompanha você <span className="accent">do início ao fim</span>
          </h2>
          <p className="mt-5 leading-relaxed text-slate-500">
            Da conversa inicial ao retorno do pós-operatório, o atendimento é feito com calma para que o procedimento e
            a recuperação sejam tranquilos.
          </p>
        </Reveal>
        <Reveal delay={0.1}>
          <PhotoSlot src="/images/team-clinic.jpg" label="Equipe Oral Fácil" alt="Dentistas conversando em consultório acolhedor (imagem ilustrativa)" className="aspect-[4/3] w-full" />
        </Reveal>
        <ul className="space-y-6">
          {CHECKS.map(({ icon: Icon, title, text }, i) => (
            <Reveal as="li" key={title} delay={0.1 + i * 0.07} className="flex gap-4">
              <span className="icon-tile shrink-0"><Icon className="h-6 w-6" strokeWidth={1.6} aria-hidden="true" /></span>
              <div>
                <h3 className="font-bold">{title}</h3>
                <p className="mt-1 text-sm leading-snug text-slate-500">{text}</p>
              </div>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}
