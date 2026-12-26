import type { Metadata } from "next";
import Image from "next/image";
import { fotos } from "@/lib/fotos";
import { site } from "@/lib/site";
import s from "./creditos.module.css";

const description = "Autoria, origem e licença de cada fotografia usada no site da CORTE, escritório de arquitetura fictício.";

export const metadata: Metadata = {
  title: "Créditos das fotos",
  description,
  alternates: { canonical: "/creditos" },
  openGraph: { title: "Créditos das fotos | CORTE Arquitetura", description, url: "/creditos", images: [site.imagem] },
};

const obras = [...new Set(Object.values(fotos).map((f) => f.obra))];

export default function Creditos() {
  return (
    <div className={s.pagina}>
      <header className={s.cabeca}>
        <h1>Quem projetou, quem fotografou</h1>
        <div>
          <p>
            Todas as fotos mostram construções reais, projetadas por outros arquitetos. Aqui elas são referência editorial: não são
            obras da CORTE, e seus autores não têm relação com este site.
          </p>
          <p>
            Os arquivos vêm do Wikimedia Commons, com licença que permite uso comercial. Foram reduzidos e aparecem recortados para
            caber na página. As versões daqui seguem a mesma licença do original.
          </p>
        </div>
      </header>
      {obras.map((obra) => (
        <section key={obra} className={s.obra}>
          <h2>{obra}</h2>
          <ul>
            {Object.entries(fotos)
              .filter(([, f]) => f.obra === obra)
              .map(([id, f]) => (
                <li key={id}>
                  <Image src={f.src} alt="" width={f.w} height={f.h} sizes="(max-width: 48rem) 45vw, 20vw" />
                  <p>
                    {f.alt}. Foto: <span translate="no">{f.autor}</span>.
                  </p>
                  <p>
                    <a href={f.pagina}>
                      Original<span className={s.oculto}>: {f.titulo}</span>
                    </a>
                    {" · "}
                    {f.licencaUrl ? <a href={f.licencaUrl}>{f.licenca}</a> : f.licenca}
                  </p>
                </li>
              ))}
          </ul>
        </section>
      ))}
    </div>
  );
}
