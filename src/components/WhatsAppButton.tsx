import { WhatsAppIcon } from "@/components/Icons";
import { whatsappUrl, DEFAULT_MESSAGE } from "@/lib/whatsapp";

type Variant = "primary" | "white" | "outline" | "outline-light";

interface Props {
  label?: string;
  message?: string;
  variant?: Variant;
  className?: string;
  location?: string;
  /** mostrar ícone do WhatsApp (padrão: sim) */
  icon?: boolean;
}

const variants: Record<Variant, string> = {
  primary: "bg-blue-500 text-white hover:bg-blue-600",
  white: "bg-white text-navy-900 hover:bg-ice-100",
  outline: "border border-slate-900/30 text-slate-900 hover:border-blue-500 hover:text-blue-500",
  "outline-light": "border border-white/60 text-white hover:bg-white hover:text-navy-900",
};

/** Botão pill com link wa.me. Sempre abre em nova aba. */
export function WhatsAppButton({
  label = "Agendar pelo WhatsApp",
  message = DEFAULT_MESSAGE,
  variant = "primary",
  className = "",
  location,
  icon = true,
}: Props) {
  return (
    <a
      href={whatsappUrl(message)}
      target="_blank"
      rel="noopener noreferrer"
      data-cta={location}
      className={`group inline-flex min-h-12 items-center justify-center gap-2.5 rounded-full px-6 text-[0.92rem] font-semibold transition-all duration-300 hover:-translate-y-0.5 ${variants[variant]} ${className}`}
    >
      {icon && <WhatsAppIcon className="h-[1.15rem] w-[1.15rem]" />}
      <span>{label}</span>
      <span aria-hidden="true" className="transition-transform duration-300 group-hover:translate-x-1">→</span>
      <span className="sr-only">(abre o WhatsApp em nova aba)</span>
    </a>
  );
}
