import type { Metadata } from "next";
import { Galeria } from "@/components/Galeria";
import { marca } from "@/config/marca";

const description = "Nucas, cortes, barbas e detalhes do ofício em fotos ilustrativas.";

export const metadata: Metadata = {
  title: "Galeria",
  description,
  alternates: { canonical: "/galeria" },
  openGraph: { title: "Galeria", description, url: "/galeria", images: [marca.imagem] },
};

export default function PaginaGaleria() {
  return (
    <>
      <header className="abertura">
        <h1>Cortes vistos de todos os lados.</h1>
        <p>Fotos ilustrativas de bancos de imagem, escolhidas para mostrar o padrão de acabamento. As pessoas não são clientes nem equipe da Nuca.</p>
      </header>
      <Galeria />
    </>
  );
}
