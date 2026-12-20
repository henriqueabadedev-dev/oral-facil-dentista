/**
 * Dados da clínica.
 *
 * VERSÃO DEMONSTRATIVA: itens marcados com `demo: true` são FICTÍCIOS e devem ser
 * substituídos pelos dados reais antes da publicação.
 * Os itens marcados como `verified` vieram do perfil público @oralfacildentista.
 */

export const SITE = {
  isDemo: true,
  name: "Oral Fácil",
  fullName: "Oral Fácil Dentista",
  tagline: "Implantes Dentários",
  url: "https://oralfacil.example.com", // demo
  instagram: "https://www.instagram.com/oralfacildentista/", // verified
  instagramHandle: "@oralfacildentista", // verified

  // verified (bio do Instagram)
  yearsOfExperience: 17,
  patientsLabel: "+20 mil",

  // FICTÍCIO – trocar pelo número real (formato internacional, só dígitos)
  whatsappNumber: "5511999990000",
  whatsappDisplay: "(11) 99999-0000",

  // FICTÍCIOS
  dentist: {
    name: "Dra. Helena Duarte",
    council: "CRO-XX 00000",
    role: "Cirurgiã-dentista · Implantodontia",
  },
  address: {
    street: "Rua das Acácias, 120 – Sala 8",
    district: "Centro",
    city: "Sua Cidade",
    state: "UF",
    zip: "00000-000",
  },
  hours: [
    { days: "Segunda a sexta", time: "08h às 18h" },
    { days: "Sábado", time: "08h às 12h" },
  ],
} as const;

export interface Procedure {
  id: string;
  name: string;
  short: string;
  description: string;
  points: string[];
}

/** Somente procedimentos confirmados no perfil: implantes, protocolo, prótese, estética, Invisalign. */
export const PROCEDURES: Procedure[] = [
  {
    id: "implantes",
    name: "Implantes dentários",
    short: "Recupere a função e a confiança do seu sorriso.",
    description:
      "Reposição de dentes com planejamento individual, para você voltar a mastigar, falar e sorrir com segurança.",
    points: ["Avaliação personalizada", "Planejamento antes do procedimento", "Acompanhamento no pós-operatório"],
  },
  {
    id: "protocolo",
    name: "Prótese protocolo",
    short: "Uma solução fixa para quem perdeu muitos dentes.",
    description:
      "Prótese fixa sobre implantes para reabilitar a arcada completa, devolvendo a liberdade de viver e sorrir.",
    points: ["Reabilitação de arcada completa", "Indicação após avaliação clínica", "Foco em conforto e naturalidade"],
  },
  {
    id: "protese",
    name: "Próteses dentárias",
    short: "Dentes novos com aparência natural.",
    description:
      "Soluções protéticas pensadas para harmonizar função e estética, conforme a necessidade de cada paciente.",
    points: ["Estética e função em equilíbrio", "Opções conforme cada caso", "Atendimento acolhedor"],
  },
  {
    id: "estetica",
    name: "Estética do sorriso",
    short: "Transformação que vai além dos dentes.",
    description:
      "Tratamentos estéticos para harmonizar o sorriso e devolver a autoestima de quem sorri.",
    points: ["Análise do sorriso", "Plano de tratamento individual", "Resultados avaliados caso a caso"],
  },
  {
    id: "invisalign",
    name: "Invisalign",
    short: "Alinhadores transparentes para alinhar o sorriso.",
    description:
      "Tratamento com alinhadores transparentes. Uma avaliação define se é a melhor opção para você.",
    points: ["Alinhadores discretos", "Avaliação inicial", "Acompanhamento ao longo do tratamento"],
  },
];

export interface Testimonial {
  quote: string;
  author: string;
  context: string;
}

/** FICTÍCIOS – substituir por depoimentos reais e autorizados. */
export const TESTIMONIALS: Testimonial[] = [
  {
    quote:
      "Eu escondia o sorriso nas fotos. Hoje eu como o que quero e sorrio sem pensar nisso.",
    author: "Paciente (exemplo)",
    context: "Depoimento ilustrativo",
  },
  {
    quote:
      "Fui acolhida desde a primeira conversa. Explicaram tudo com calma, e o pós-operatório foi tranquilo.",
    author: "Paciente (exemplo)",
    context: "Depoimento ilustrativo",
  },
  {
    quote: "Não foi só sobre dentes. Foi sobre voltar a me sentir bem comigo mesmo.",
    author: "Paciente (exemplo)",
    context: "Depoimento ilustrativo",
  },
];

export const STEPS = [
  { n: "01", title: "Conversa e avaliação", text: "Você conta o que sente e o que deseja. A avaliação clínica mostra o caminho." },
  { n: "02", title: "Planejamento", text: "Cada plano é individual, explicado com clareza antes de qualquer decisão." },
  { n: "03", title: "Procedimento", text: "Realizado com cuidado, no seu ritmo, com acolhimento do início ao fim." },
  { n: "04", title: "Acompanhamento", text: "O cuidado continua depois: pós-operatório e revisões para manter o resultado." },
];

export const NAV = [
  { href: "#tratamentos", label: "Tratamentos" },
  { href: "#processo", label: "Processo" },
  { href: "#equipe", label: "Equipe" },
  { href: "#historias", label: "Histórias" },
  { href: "#contato", label: "Contato" },
];
