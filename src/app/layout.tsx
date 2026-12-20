import type { Metadata, Viewport } from "next";
import { Barlow_Condensed, Cinzel, Cormorant_Garamond, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import { SITE } from "@/data/site";

const cinzel = Cinzel({
  variable: "--font-cinzel",
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  display: "swap",
});

const barlowCondensed = Barlow_Condensed({
  variable: "--font-condensed",
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  display: "swap",
});

const cormorant = Cormorant_Garamond({
  variable: "--font-cormorant",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  style: ["italic"],
  display: "swap",
});

const jakarta = Plus_Jakarta_Sans({
  variable: "--font-jakarta",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

const title = "Oral Fácil Dentista | Implantes dentários e estética do sorriso";
const description =
  "Implantes dentários, prótese protocolo, próteses, estética do sorriso e Invisalign, com 17 anos de experiência e atendimento acolhedor. Agende sua avaliação pelo WhatsApp.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title,
  description,
  alternates: { canonical: "/" },
  // Versão demonstrativa: não indexar até substituir os dados fictícios.
  robots: SITE.isDemo ? { index: false, follow: false } : { index: true, follow: true },
  openGraph: { type: "website", locale: "pt_BR", siteName: SITE.fullName, title, description, url: "/" },
  twitter: { card: "summary_large_image", title, description },
};

export const viewport: Viewport = {
  themeColor: "#1f1b16",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="pt-BR" className={`${cinzel.variable} ${barlowCondensed.variable} ${cormorant.variable} ${jakarta.variable}`}>
      <body>{children}</body>
    </html>
  );
}
