import { CalendarCheck, Smile, Users } from "lucide-react";
import { PhotoSlot } from "@/components/PhotoSlot";
import { Reveal } from "@/components/Reveal";
import { SITE } from "@/data/site";

const STATS = [
  { icon: Users, value: SITE.patientsLabel, label: "Pacientes atendidos" },
  { icon: CalendarCheck, value: `${SITE.yearsOfExperience}`, label: "Anos de história" },
  { icon: Smile, value: "Prime", label: "Membro Oficial Infinity Prime" },
];

export function Intro() {
  return (
    <section className="section-pad" aria-labelledby="intro-titulo">
      <div className="container-x grid items-center gap-12 lg:grid-cols-[1.05fr_0.95fr] lg:gap-20">
        <Reveal className="relative">
          <PhotoSlot src="/images/patient-chair.jpg" label="Atendimento acolhedor" alt="Paciente sorrindo na cadeira odontológica" className="aspect-[4/3] w-full" priority />
          <span className="absolute bottom-4 left-4 rounded-full bg-navy-900/85 px-4 py-2 text-xs font-medium text-white backdrop-blur">
            Atendimento acolhedor
          </span>
        </Reveal>

        <Reveal delay={0.1}>
          <h2 id="intro-titulo" className="h-section">
            17 anos de rotina com quem voltou a{" "}
            <span className="accent block">mastigar e sorrir.</span>
          </h2>
          <p className="mt-6 max-w-lg leading-relaxed text-slate-500">
            Mais de 20 mil pacientes já passaram pela clínica em busca de implantes, prótese protocolo, próteses e
            alinhadores. Em cada história que chega aqui, o que pesa mesmo é voltar a se reconhecer no espelho.
          </p>
          <dl className="mt-10 grid grid-cols-3 gap-4 border-t border-line pt-8">
            {STATS.map(({ icon: Icon, value, label }) => (
              <div key={label}>
                <Icon className="h-6 w-6 text-blue-500" strokeWidth={1.6} aria-hidden="true" />
                <dd className="mt-3 text-[clamp(1.7rem,3vw,2.3rem)] font-bold leading-none text-slate-900">{value}</dd>
                <dt className="mt-2 text-xs leading-snug text-slate-500">{label}</dt>
              </div>
            ))}
          </dl>
        </Reveal>
      </div>
    </section>
  );
}
