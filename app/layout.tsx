import type { Metadata, Viewport } from "next";
import { Archivo, IBM_Plex_Mono } from "next/font/google";
import "./globals.css";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { MotionGate } from "@/components/motion/motion";

const archivo = Archivo({
  variable: "--font-archivo",
  subsets: ["latin"],
  display: "swap",
  weight: ["400", "500", "600", "700", "800"],
});

const plex = IBM_Plex_Mono({
  variable: "--font-plex",
  subsets: ["latin"],
  display: "swap",
  weight: ["400", "500"],
});

export const metadata: Metadata = {
  title: {
    default: "Corte — Arquitetura residencial contemporânea",
    template: "%s · Corte",
  },
  description:
    "Escritório de arquitetura em São Paulo. Casas e interiores autorais — espaço, matéria e luz. Espaços pensados para permanecer.",
  openGraph: {
    title: "Corte — Espaços pensados para permanecer",
    description:
      "Arquitetura residencial e interiores: proporção, matéria e luz natural.",
    type: "website",
    siteName: "Corte",
    locale: "pt_BR",
  },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = { themeColor: "#ebe6db" };

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="pt-BR"
      className={`${archivo.variable} ${plex.variable}`}
    >
      <body>
        <MotionGate />
        <a href="#conteudo" className="sr-only">
          Pular para o conteúdo
        </a>
        <SiteHeader />
        <main id="conteudo" tabIndex={-1}>
          {children}
        </main>
        <SiteFooter />
      </body>
    </html>
  );
}
