import { Approach } from "@/components/Approach";
import { Benefits } from "@/components/Benefits";
import { Commitment } from "@/components/Commitment";
import { Contact } from "@/components/Contact";
import { Diagnostics } from "@/components/Diagnostics";
import { FloatingWhatsApp } from "@/components/FloatingWhatsApp";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { Hero } from "@/components/Hero";
import { Intro } from "@/components/Intro";
import { Process } from "@/components/Process";
import { Testimonials } from "@/components/Testimonials";
import { Treatments } from "@/components/Treatments";
import { PROCEDURES, SITE } from "@/data/site";

// Schema.org apenas com dados verificados (nome, descrição, Instagram, especialidade).
// Telefone e endereço entram aqui somente quando forem os dados reais.
const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Dentist",
  name: SITE.fullName,
  description: "Implantes dentários, prótese protocolo, próteses, estética do sorriso e Invisalign.",
  sameAs: [SITE.instagram],
  medicalSpecialty: "Dentistry",
  availableService: PROCEDURES.map((p) => ({ "@type": "MedicalProcedure", name: p.name })),
};

export default function Home() {
  return (
    <>
      <a href="#conteudo" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[70] focus:rounded focus:bg-navy-900 focus:px-4 focus:py-2 focus:text-white">
        Ir para o conteúdo
      </a>
      <Header />
      <main id="conteudo">
        <Hero />
        <Intro />
        <Approach />
        <Treatments />
        <Process />
        <Commitment />
        <Diagnostics />
        <Testimonials />
        <Benefits />
        <Contact />
      </main>
      <Footer />
      <FloatingWhatsApp />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
    </>
  );
}
