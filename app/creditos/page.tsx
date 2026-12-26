import type { Metadata } from "next";
import Image from "next/image";
import { marca } from "@/config/marca";
import { fotos, licenca } from "@/lib/fotos";
import s from "./creditos.module.css";

const description = "Autoria, origem e licença das fotografias do site.";

export const metadata: Metadata = {
  title: "Créditos das fotos",
  description,
  alternates: { canonical: "/creditos" },
  openGraph: { title: "Créditos das fotos", description, url: "/creditos", images: [marca.imagem] },
};

export default function Creditos() {
  return (
    <>
      <header className="abertura">
        <h1>Créditos das fotos</h1>
        <p>
          Todas as fotos são reais e foram publicadas na Unsplash sob a <a href={licenca.url}>{licenca.nome}</a>, que permite uso comercial. As pessoas
          fotografadas não trabalham na Nuca nem a recomendam.
        </p>
      </header>
      <ul className={s.lista}>
        {Object.values(fotos).map((f) => (
          <li key={f.src}>
            <Image src={f.src} alt="" width={f.w} height={f.h} sizes="96px" />
            <div>
              <p>{f.alt}</p>
              <p>
                Foto de <a href={f.pagina}>{f.autor}</a>
              </p>
            </div>
          </li>
        ))}
      </ul>
      <p className={`nota ${s.nota}`}>Na página inicial, a foto de abertura aparece com o fundo branco removido. Nenhuma outra foto teve o conteúdo alterado.</p>
    </>
  );
}
