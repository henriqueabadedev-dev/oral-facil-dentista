import Image from "next/image";
import { Reveal } from "@/components/Reveal";
import { WhatsAppButton } from "@/components/WhatsAppButton";

export function Commitment() {
  return (
    <section className="section-pad" aria-labelledby="compromisso-titulo">
      <div className="container-x">
        <Reveal className="on-navy relative overflow-hidden rounded-[1.6rem] bg-navy-900 text-white">
          <div className="absolute inset-0 bg-gradient-to-br from-navy-950 via-navy-900 to-navy-800" aria-hidden="true" />
          <div className="pointer-events-none absolute inset-y-0 right-0 hidden w-[55%] lg:block" aria-hidden="true">
            <Image
              src="/images/clinic-lounge.jpg"
              alt=""
              fill
              sizes="45vw"
              className="object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-navy-900 via-navy-900/55 to-transparent" />
          </div>
          <div className="relative grid items-center lg:grid-cols-[1.1fr_0.9fr]">
            <div className="p-8 sm:p-12 lg:p-16">
              <p className="inline-flex items-center gap-3 text-[0.72rem] font-bold uppercase tracking-[0.18em] text-cyan-400">
                Membro Oficial Infinity Prime <span className="h-0.5 w-10 bg-cyan-400" />
              </p>
              <h2 id="compromisso-titulo" className="h-section mt-5">
                Mais de 20 mil histórias de <span className="accent block">quem decidiu recomeçar.</span>
              </h2>
              <p className="mt-6 max-w-md leading-relaxed text-white/75">
                Acompanhe os depoimentos reais no Instagram oficial da clínica ou chame a equipe no WhatsApp para tirar
                suas dúvidas.
              </p>
              <WhatsAppButton className="mt-8" label="Falar com a equipe" variant="white" icon={false} location="compromisso" />
            </div>
            <div className="relative min-h-[14rem] lg:hidden" aria-hidden="true">
              <Image src="/images/clinic-lounge.jpg" alt="" fill sizes="100vw" className="object-cover" />
              <div className="absolute inset-0 bg-gradient-to-b from-navy-900/90 via-navy-900/20 to-transparent" />
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
