import type { Metadata, Viewport } from "next";
import { Familjen_Grotesk } from "next/font/google";
import { Rodape } from "@/components/Rodape";
import { Topo } from "@/components/Topo";
import { site } from "@/lib/site";
import "./globals.css";

const fonte = Familjen_Grotesk({ variable: "--fonte", subsets: ["latin"], display: "swap" });

const titulo = "CORTE Arquitetura: casas por fora e por dentro";

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: titulo, template: "%s | CORTE Arquitetura" },
  description: site.descricao,
  publisher: "Zentrix Interactive",
  alternates: { canonical: "/" },
  openGraph: { title: titulo, description: site.descricao, url: "/", siteName: site.nome, locale: "pt_BR", type: "website" },
  twitter: { card: "summary_large_image" },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = { themeColor: "#8aadd5", viewportFit: "cover" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-BR" className={fonte.variable} data-scroll-behavior="smooth">
      <body>
        <a href="#conteudo" className="pular">
          Pular para o conteúdo
        </a>
        <Topo />
        <main id="conteudo" tabIndex={-1}>
          {children}
        </main>
        <Rodape />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "WebSite",
              name: site.nome,
              url: site.url,
              inLanguage: "pt-BR",
              description: site.descricao,
              publisher: { "@type": "Organization", name: "Zentrix Interactive", url: site.zentrix },
            }),
          }}
        />
      </body>
    </html>
  );
}
