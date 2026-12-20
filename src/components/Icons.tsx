import type { SVGProps } from "react";

export function WhatsAppIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" {...props}>
      <path d="M12.04 2a9.9 9.9 0 0 0-8.5 14.9L2 22l5.25-1.5A9.9 9.9 0 1 0 12.04 2Zm0 18.1a8.2 8.2 0 0 1-4.2-1.15l-.3-.18-3.1.89.9-3.02-.2-.31a8.2 8.2 0 1 1 6.9 3.77Zm4.5-6.14c-.25-.12-1.46-.72-1.69-.8-.23-.09-.39-.12-.56.12-.16.25-.64.8-.78.97-.15.16-.29.18-.54.06a6.7 6.7 0 0 1-3.3-2.88c-.25-.43.25-.4.72-1.33.08-.17.04-.31-.02-.43-.06-.12-.56-1.35-.77-1.85-.2-.48-.4-.42-.56-.43h-.48c-.17 0-.43.06-.66.31-.23.25-.87.85-.87 2.07s.9 2.4 1.02 2.57c.12.16 1.75 2.67 4.24 3.75 1.58.68 2.2.74 3 .62.49-.07 1.46-.6 1.67-1.17.2-.58.2-1.07.14-1.17-.06-.1-.23-.16-.48-.28Z" />
    </svg>
  );
}

/** Ícone de lótus estilizada inspirado no emblema oficial da Oral Fácil. */
export function LotusMark(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 40 32" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" {...props}>
      <path d="M20 4c4 5 5 10 0 18-5-8-4-13 0-18Z" />
      <path d="M20 22C12 20 8 15 7 9c6 1 11 5 13 13Z" />
      <path d="M20 22c8-2 12-7 13-13-6 1-11 5-13 13Z" />
      <path d="M6 23c4.5 5 9.5 6.5 14 6.5s9.5-1.5 14-6.5" />
    </svg>
  );
}

/** Logotipo editorial da Oral Fácil (lótus dourada + "ORAL" em serifa + "FÁCIL" vertical + selo Infinity Prime). */
export function OralFacilWordmark({ light = true }: { light?: boolean }) {
  const main = light ? "text-white" : "text-slate-900";
  const gold = light ? "text-cyan-400" : "text-blue-500";
  const sub = light ? "text-white/65" : "text-slate-500";
  return (
    <span className="inline-flex items-center gap-2.5 leading-none">
      <LotusMark className={`h-7 w-7 shrink-0 ${gold}`} />
      <span className="flex flex-col">
        <span className="inline-flex items-baseline gap-1.5">
          <span className={`font-brand text-[1.32rem] font-semibold tracking-[0.14em] ${main}`}>ORAL</span>
          <span className={`text-[0.68rem] font-bold uppercase tracking-[0.22em] ${gold}`}>FÁCIL</span>
        </span>
        <span className={`mt-0.5 text-[0.52rem] font-semibold uppercase tracking-[0.24em] ${sub}`}>
          Infinity Prime
        </span>
      </span>
    </span>
  );
}
