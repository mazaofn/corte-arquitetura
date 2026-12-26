import type { Metadata, Viewport } from "next";
import { Special_Gothic, Special_Gothic_Expanded_One } from "next/font/google";
import { Rodape } from "@/components/Rodape";
import { Topo } from "@/components/Topo";
import { marca } from "@/config/marca";
import "./globals.css";

const texto = Special_Gothic({ variable: "--fonte-texto", subsets: ["latin"], display: "swap" });
const titulo = Special_Gothic_Expanded_One({ variable: "--fonte-titulo", subsets: ["latin"], weight: "400", display: "swap" });

const chamada = "Nuca Barbearia: corte, degradê e barba com hora marcada";

export const metadata: Metadata = {
  metadataBase: new URL(marca.url),
  title: { default: chamada, template: `%s | ${marca.nomeCompleto}` },
  description: marca.descricao,
  publisher: marca.estudio.nome,
  openGraph: { title: chamada, description: marca.descricao, siteName: marca.nomeCompleto, locale: "pt_BR", type: "website", images: [marca.imagem] },
  twitter: { card: "summary_large_image", images: [marca.imagem] },
};

export const viewport: Viewport = { themeColor: "#c9d6f2", viewportFit: "cover" };

/** Só WebSite: a marca é fictícia, então não há LocalBusiness, endereço ou avaliação nos dados. */
const dados = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  name: marca.nomeCompleto,
  url: marca.url,
  inLanguage: "pt-BR",
  description: marca.descricao,
  publisher: { "@type": "Organization", name: marca.estudio.nome, url: marca.estudio.url },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-BR" className={`${texto.variable} ${titulo.variable}`} data-scroll-behavior="smooth">
      <body>
        <a href="#conteudo" className="pular">
          Pular para o conteúdo
        </a>
        <Topo />
        <main id="conteudo" tabIndex={-1}>
          {children}
        </main>
        <Rodape />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(dados) }} />
      </body>
    </html>
  );
}
