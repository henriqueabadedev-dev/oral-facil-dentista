import { SITE } from "@/data/site";

export function whatsappUrl(message: string): string {
  return `https://wa.me/${SITE.whatsappNumber}?text=${encodeURIComponent(message)}`;
}

export const DEFAULT_MESSAGE =
  "Olá! Vim pelo site da Oral Fácil e gostaria de agendar uma avaliação.";

export function procedureMessage(procedureName: string): string {
  return `Olá! Vim pelo site da Oral Fácil e gostaria de agendar uma avaliação sobre: ${procedureName}.`;
}

export interface LeadData {
  name: string;
  phone: string;
  procedure: string;
  period: string;
  message: string;
}

export function leadMessage(d: LeadData): string {
  const lines = [
    "Olá! Gostaria de agendar uma avaliação.",
    "",
    `*Nome:* ${d.name}`,
    `*Telefone:* ${d.phone}`,
    `*Interesse:* ${d.procedure}`,
    `*Melhor horário para contato:* ${d.period}`,
  ];
  if (d.message.trim()) lines.push("", `*Mensagem:* ${d.message.trim()}`);
  return lines.join("\n");
}
