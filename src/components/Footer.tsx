import { HeartHandshake, ScanSearch, ShieldCheck, Smile } from "lucide-react";
import { OralFacilWordmark } from "@/components/Icons";
import { NAV, SITE } from "@/data/site";

const BADGES = [
  { icon: HeartHandshake, title: "Atendimento Acolhedor", text: "Do primeiro contato ao pós." },
  { icon: ScanSearch, title: "Avaliação Individual", text: "Cada caso é único." },
  { icon: Smile, title: "Tratamentos Completos", text: "Implantes, próteses e estética." },
  { icon: ShieldCheck, title: "Acompanhamento", text: "Cuidado contínuo." },
];

export function Footer() {
  return (
    <footer className="relative overflow-hidden bg-navy-950 pb-28 text-white md:pb-24 lg:pb-12">
      <div className="container-x pt-16">
        <ul className="grid gap-6 border-b border-white/10 pb-12 sm:grid-cols-2 lg:grid-cols-4">
          {BADGES.map(({ icon: Icon, title, text }) => (
            <li key={title} className="flex gap-3">
              <Icon className="h-7 w-7 shrink-0 text-cyan-400" strokeWidth={1.5} aria-hidden="true" />
              <div>
                <p className="font-bold">{title}</p>
                <p className="mt-1 text-sm text-white/65">{text}</p>
              </div>
            </li>
          ))}
        </ul>

        <div className="grid gap-10 py-12 md:grid-cols-[1.4fr_1fr_1fr]">
          <div>
            <OralFacilWordmark light />
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-white/65">
              {SITE.yearsOfExperience} anos transformando vidas através do sorriso.
            </p>
          </div>
          <nav aria-label="Rodapé">
            <p className="mb-4 text-xs font-bold uppercase tracking-[0.18em] text-cyan-400">Navegação</p>
            <ul className="space-y-2 text-sm text-white/75">
              {NAV.map((n) => (
                <li key={n.href}><a href={n.href} className="transition-colors hover:text-cyan-400">{n.label}</a></li>
              ))}
            </ul>
          </nav>
          <div>
            <p className="mb-4 text-xs font-bold uppercase tracking-[0.18em] text-cyan-400">Contato</p>
            <ul className="space-y-2 text-sm text-white/75">
              <li>{SITE.whatsappDisplay}</li>
              <li>{SITE.address.city}/{SITE.address.state}</li>
              <li>
                <a href={SITE.instagram} target="_blank" rel="noopener noreferrer" className="transition-colors hover:text-cyan-400">
                  {SITE.instagramHandle}<span className="sr-only"> (nova aba)</span>
                </a>
              </li>
            </ul>
          </div>
        </div>
      </div>

      <p aria-hidden="true" className="pointer-events-none select-none whitespace-nowrap text-center font-display text-[clamp(4.5rem,18vw,16rem)] font-medium italic leading-[0.88] tracking-tight text-white/[0.06]">
        Oral Fácil
      </p>
      <div className="container-x mt-4 flex flex-col gap-2 text-xs text-white/50 md:flex-row md:justify-between md:pr-24 lg:pr-28">
        <p>© {new Date().getFullYear()} {SITE.fullName}. Todos os direitos reservados.</p>
        {SITE.isDemo && <p>Versão demonstrativa: telefone, endereço e dentista são fictícios; imagens ilustrativas.</p>}
      </div>
    </footer>
  );
}
