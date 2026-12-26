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
  metadataBase: new URL("https://corte-arquitetura.vercel.app/"),
  title: {
    default: "CORTE — Arquitetura residencial autoral",
    template: "%s · CORTE",
  },
  description:
    "Uma experiência digital construída a partir de espaço, matéria e proporção para um escritório de arquitetura residencial autoral. Projeto demonstrativo da Zentrix Interactive.",
  publisher: "Zentrix Interactive",
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: "CORTE — Arquitetura residencial autoral",
    description:
      "Uma experiência digital construída a partir de espaço, matéria e proporção para um escritório de arquitetura residencial autoral. Projeto demonstrativo da Zentrix Interactive.",
    url: "https://corte-arquitetura.vercel.app/",
    siteName: "Zentrix Interactive",
    locale: "pt_BR",
    type: "website",
    images: [
      {
        url: "/opengraph-image",
        width: 1200,
        height: 630,
        alt: "CORTE — Arquitetura residencial autoral",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "CORTE — Arquitetura residencial autoral",
    description:
      "Uma experiência digital construída a partir de espaço, matéria e proporção para um escritório de arquitetura residencial autoral. Projeto demonstrativo da Zentrix Interactive.",
    images: ["/opengraph-image"],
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
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "WebSite",
              name: "CORTE — Arquitetura residencial autoral",
              url: "https://corte-arquitetura.vercel.app/",
              inLanguage: "pt-BR",
              description:
                "Uma experiência digital construída a partir de espaço, matéria e proporção para um escritório de arquitetura residencial autoral. Projeto demonstrativo da Zentrix Interactive.",
              publisher: {
                "@type": "Organization",
                name: "Zentrix Interactive",
              },
            }),
          }}
        />
      </body>
    </html>
  );
}
