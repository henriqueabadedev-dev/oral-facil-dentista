import Image from "next/image";
import { LotusMark } from "@/components/Icons";

interface Props {
  /** caminho em /public (ex.: /images/patient-chair.jpg). Sem src, mostra espaço reservado. */
  src?: string;
  alt: string;
  label: string;
  className?: string;
  sizes?: string;
  priority?: boolean;
}

/** Foto com cantos arredondados. Sem arquivo, exibe um espaço reservado identificado. */
export function PhotoSlot({ src, alt, label, className = "", sizes = "(min-width:1024px) 45vw, 100vw", priority }: Props) {
  return (
    <div className={`relative overflow-hidden rounded-[1.4rem] bg-gradient-to-br from-ice-100 via-[#e8dcc7] to-[#cbb58a] ${className}`}>
      {src ? (
        <Image src={src} alt={alt} fill sizes={sizes} priority={priority} className="object-cover" />
      ) : (
        <div role="img" aria-label={`${alt} (imagem ilustrativa, substituir por foto real)`} className="absolute inset-0 grid place-items-center">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(255,255,255,0.7),transparent_55%)]" />
          <LotusMark className="relative h-1/4 w-1/4 text-blue-500/40" />
          <span className="absolute bottom-3 left-4 text-[0.65rem] font-semibold uppercase tracking-[0.16em] text-navy-800/70">
            {label} · foto ilustrativa
          </span>
        </div>
      )}
    </div>
  );
}
