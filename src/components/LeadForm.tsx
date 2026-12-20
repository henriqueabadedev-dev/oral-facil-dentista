"use client";

import { useState, type FormEvent } from "react";
import { PROCEDURES } from "@/data/site";
import { leadMessage, whatsappUrl } from "@/lib/whatsapp";
import { WhatsAppIcon } from "@/components/Icons";

const PERIODS = ["Manhã", "Tarde", "Noite", "Qualquer horário"];
const OTHER = "Ainda não sei / outro assunto";

function maskPhone(v: string) {
  const d = v.replace(/\D/g, "").slice(0, 11);
  if (d.length <= 2) return d;
  if (d.length <= 6) return `(${d.slice(0, 2)}) ${d.slice(2)}`;
  if (d.length <= 10) return `(${d.slice(0, 2)}) ${d.slice(2, 6)}-${d.slice(6)}`;
  return `(${d.slice(0, 2)}) ${d.slice(2, 7)}-${d.slice(7)}`;
}

const field =
  "mt-1.5 w-full rounded-xl border border-line bg-white px-4 py-3 text-base outline-none transition-colors placeholder:text-slate-500/60 focus:border-blue-500 focus:ring-2 focus:ring-cyan-400/40";

export function LeadForm() {
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [sent, setSent] = useState(false);
  const [phone, setPhone] = useState("");

  function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    const name = String(fd.get("name") ?? "").trim();
    const phoneVal = String(fd.get("phone") ?? "").trim();
    const next: Record<string, string> = {};
    if (name.length < 2) next.name = "Informe seu nome.";
    if (phoneVal.replace(/\D/g, "").length < 10) next.phone = "Informe um telefone com DDD.";
    setErrors(next);
    if (Object.keys(next).length) {
      const first = Object.keys(next)[0];
      (e.currentTarget.elements.namedItem(first) as HTMLElement | null)?.focus();
      return;
    }
    const url = whatsappUrl(
      leadMessage({
        name,
        phone: phoneVal,
        procedure: String(fd.get("procedure")),
        period: String(fd.get("period")),
        message: String(fd.get("message") ?? ""),
      })
    );
    window.open(url, "_blank", "noopener,noreferrer");
    setSent(true);
  }

  return (
    <form onSubmit={onSubmit} noValidate className="space-y-7" aria-describedby="form-nota">
      <div>
        <label htmlFor="name" className="text-xs font-bold uppercase tracking-[0.14em] text-slate-900">Nome</label>
        <input id="name" name="name" autoComplete="name" onChange={() => errors.name && setErrors((prev) => ({ ...prev, name: "" }))} className={field} placeholder="Como podemos te chamar?" aria-invalid={!!errors.name} aria-describedby={errors.name ? "name-erro" : undefined} />
        {errors.name && <p id="name-erro" role="alert" className="mt-1 text-sm text-[#b42318]">{errors.name}</p>}
      </div>
      <div>
        <label htmlFor="phone" className="text-xs font-bold uppercase tracking-[0.14em] text-slate-900">Telefone</label>
        <input id="phone" name="phone" type="tel" inputMode="tel" autoComplete="tel" value={phone} onChange={(e) => { setPhone(maskPhone(e.target.value)); if (errors.phone) setErrors((prev) => ({ ...prev, phone: "" })); }} className={field} placeholder="(00) 00000-0000" aria-invalid={!!errors.phone} aria-describedby={errors.phone ? "phone-erro" : undefined} />
        {errors.phone && <p id="phone-erro" role="alert" className="mt-1 text-sm text-[#b42318]">{errors.phone}</p>}
      </div>
      <div className="grid gap-7 sm:grid-cols-2">
        <div>
          <label htmlFor="procedure" className="text-xs font-bold uppercase tracking-[0.14em] text-slate-900">Procedimento de interesse</label>
          <select id="procedure" name="procedure" className={field} defaultValue={PROCEDURES[0].name}>
            {PROCEDURES.map((p) => <option key={p.id}>{p.name}</option>)}
            <option>{OTHER}</option>
          </select>
        </div>
        <div>
          <label htmlFor="period" className="text-xs font-bold uppercase tracking-[0.14em] text-slate-900">Melhor horário para contato</label>
          <select id="period" name="period" className={field} defaultValue={PERIODS[3]}>
            {PERIODS.map((p) => <option key={p}>{p}</option>)}
          </select>
        </div>
      </div>
      <div>
        <label htmlFor="message" className="text-xs font-bold uppercase tracking-[0.14em] text-slate-900">Mensagem <span className="font-normal normal-case tracking-normal text-slate-500">(opcional)</span></label>
        <textarea id="message" name="message" rows={3} className={`${field} resize-none`} placeholder="Conte brevemente o que você procura." />
      </div>

      <button type="submit" className="group inline-flex min-h-14 w-full items-center justify-center gap-2.5 whitespace-nowrap rounded-full bg-blue-500 px-6 font-semibold text-white transition-all hover:-translate-y-0.5 hover:bg-blue-600 sm:w-auto sm:gap-3 sm:px-8">
        <WhatsAppIcon className="h-5 w-5" />
        Enviar pelo WhatsApp
        <span aria-hidden="true" className="transition-transform group-hover:translate-x-1">→</span>
      </button>

      <p id="form-nota" className="text-xs leading-relaxed text-slate-500">
        Ao enviar, o WhatsApp abre com sua mensagem pronta. Nada é armazenado neste site.
      </p>
      <p role="status" className="min-h-5 text-sm font-semibold text-blue-500">
        {sent && "WhatsApp aberto em nova aba. Se não abriu, permita pop-ups e tente novamente."}
      </p>
    </form>
  );
}

