import { AtSign, Clock, MapPin, Phone } from "lucide-react";
import { LeadForm } from "@/components/LeadForm";
import { Reveal } from "@/components/Reveal";
import { SITE } from "@/data/site";

export function Contact() {
  const a = SITE.address;
  const mapsQuery = encodeURIComponent(`${a.street}, ${a.district}, ${a.city} ${a.state}`);
  return (
    <section id="contato" className="section-pad" aria-labelledby="contato-titulo">
      <div className="container-x grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20">
        <Reveal>
          <p className="eyebrow-line">Contato</p>
          <h2 id="contato-titulo" className="h-section mt-5">
            Agende sua <span className="accent">avaliação</span>
          </h2>
          <address className="mt-9 space-y-6 not-italic">
            <div className="flex gap-4">
              <span className="icon-tile shrink-0"><MapPin className="h-5 w-5" strokeWidth={1.6} aria-hidden="true" /></span>
              <div className="text-[0.95rem] leading-relaxed">
                {a.street}<br />{a.district} · {a.city}/{a.state} · CEP {a.zip}
                <br />
                <a href={`https://www.google.com/maps/search/?api=1&query=${mapsQuery}`} target="_blank" rel="noopener noreferrer" className="font-semibold text-blue-500 underline underline-offset-4">
                  Como chegar<span className="sr-only"> (abre o Google Maps em nova aba)</span>
                </a>
              </div>
            </div>
            <div className="flex gap-4">
              <span className="icon-tile shrink-0"><Clock className="h-5 w-5" strokeWidth={1.6} aria-hidden="true" /></span>
              <ul className="w-full max-w-xs text-[0.95rem]">
                {SITE.hours.map((h) => (
                  <li key={h.days} className="flex justify-between gap-4 border-b border-line py-1.5">
                    <span>{h.days}</span><span className="font-semibold">{h.time}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="flex gap-4">
              <span className="icon-tile shrink-0"><Phone className="h-5 w-5" strokeWidth={1.6} aria-hidden="true" /></span>
              <p className="text-[0.95rem]">WhatsApp: {SITE.whatsappDisplay}</p>
            </div>
            <div className="flex gap-4">
              <span className="icon-tile shrink-0"><AtSign className="h-5 w-5" strokeWidth={1.6} aria-hidden="true" /></span>
              <a href={SITE.instagram} target="_blank" rel="noopener noreferrer" className="text-[0.95rem] font-semibold text-blue-500 underline underline-offset-4">
                {SITE.instagramHandle}<span className="sr-only"> (abre o Instagram em nova aba)</span>
              </a>
            </div>
          </address>
          <p className="mt-8 text-xs text-slate-500">Endereço, telefone e horários ilustrativos nesta versão demonstrativa.</p>
        </Reveal>

        <Reveal delay={0.1}>
          <div className="rounded-[1.4rem] border border-line bg-ice-50 p-6 sm:p-9">
            <h3 className="mb-7 text-2xl font-bold">Solicite pelo WhatsApp</h3>
            <LeadForm />
          </div>
        </Reveal>
      </div>
    </section>
  );
}

