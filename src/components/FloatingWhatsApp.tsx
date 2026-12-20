import { WhatsAppIcon } from "@/components/Icons";
import { DEFAULT_MESSAGE, whatsappUrl } from "@/lib/whatsapp";

/** Barra fixa no celular, botão flutuante no desktop. */
export function FloatingWhatsApp() {
  const href = whatsappUrl(DEFAULT_MESSAGE);
  return (
    <>
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Agendar pelo WhatsApp (abre em nova aba)"
        className="pulse-ring fixed bottom-6 right-6 z-40 hidden h-16 w-16 place-items-center rounded-full bg-[#1f9d55] text-white shadow-[0_12px_32px_rgba(0,0,0,0.3)] transition-transform duration-300 hover:scale-110 md:grid"
      >
        <WhatsAppIcon className="h-8 w-8" />
      </a>
      <div className="fixed inset-x-0 bottom-0 z-40 border-t border-line bg-white/95 p-3 backdrop-blur md:hidden">
        <a href={href} target="_blank" rel="noopener noreferrer" className="flex min-h-12 items-center justify-center gap-3 rounded-full bg-blue-500 font-semibold text-white">
          <WhatsAppIcon className="h-5 w-5" />
          Agendar pelo WhatsApp
          <span className="sr-only">(abre em nova aba)</span>
        </a>
      </div>
    </>
  );
}
