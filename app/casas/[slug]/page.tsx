import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { CSSProperties } from "react";
import { Corte } from "@/components/Corte";
import { Credito, Foto } from "@/components/Foto";
import { casaPorSlug, casas } from "@/lib/casas";
import { fotos } from "@/lib/fotos";
import s from "./casa.module.css";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return casas.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const casa = casaPorSlug((await params).slug);
  if (!casa) return {};
  const f = fotos[casa.cheia];
  const title = `${casa.nome}, de ${casa.arquiteto.split(",")[0]}`;
  const description = `${casa.frase} Uma leitura da ${casa.nome} (${casa.lugar}, ${casa.ano}) como referência de arquitetura.`;
  return {
    title,
    description,
    alternates: { canonical: `/casas/${casa.slug}` },
    openGraph: { title: `${title} | CORTE Arquitetura`, description, url: `/casas/${casa.slug}`, images: [{ url: f.src, width: f.w, height: f.h, alt: f.alt }] },
  };
}

export default async function PaginaCasa({ params }: Props) {
  const casa = casaPorSlug((await params).slug);
  if (!casa) notFound();
  const proxima = casas[(casas.indexOf(casa) + 1) % casas.length];

  return (
    <article className={s.casa} data-cor={casa.slug}>
      <Corte
        fora={fotos[casa.fora]}
        dentro={fotos[casa.dentro]}
        nome={casa.nome}
        lados={casa.lados}
        creditos={
          fotos[casa.fora].autor === fotos[casa.dentro].autor ? (
            <Credito id={casa.fora} />
          ) : (
            <>
              {casa.lados?.[0] ?? "Fora"}. <Credito id={casa.fora} />
              <br />
              {casa.lados?.[1] ?? "Dentro"}. <Credito id={casa.dentro} />
            </>
          )
        }
      >
        <h1 id="titulo" className={s.nome}>
          {casa.nome}
        </h1>
        <p className={s.autoria}>
          {casa.arquiteto}. {casa.lugar}, {casa.ano}.
        </p>
      </Corte>

      <section className={s.decisao} aria-labelledby="decisao">
        <h2 id="decisao">{casa.decisao}</h2>
        <div className={s.prosa}>
          {casa.texto.map((t) => (
            <p key={t.slice(0, 24)}>{t}</p>
          ))}
          <p className={s.aviso}>
            {casa.hoje} Obra de referência: a CORTE não participou do projeto nem tem relação com a casa ou com seus autores.
          </p>
        </div>
      </section>

      <Foto id={casa.cheia} className={s.cheia} sizes="100vw" />

      <section className={s.par} data-alta={fotos[casa.luz.foto].h > fotos[casa.luz.foto].w || undefined} aria-labelledby="luz">
        <div className={s.nota}>
          <h2 id="luz">{casa.luz.titulo}</h2>
          <p>{casa.luz.texto}</p>
        </div>
        <Foto id={casa.luz.foto} sizes="(max-width: 48rem) 100vw, 58vw" />
      </section>

      <section className={s.fecho} aria-labelledby="materia">
        <Foto id={casa.materia.foto} sizes="(max-width: 48rem) 135vw, 90vw" />
        <div className={s.fechoTexto}>
          <div className={s.nota}>
            <h2 id="materia">{casa.materia.titulo}</h2>
            <p>{casa.materia.texto}</p>
          </div>
          {casa.ultima && <Foto id={casa.ultima} sizes="(max-width: 48rem) 100vw, 58vw" />}
        </div>
      </section>

      <section className={s.proxima} style={{ "--cor": `var(--${proxima.slug})` } as CSSProperties} aria-label="Próxima casa">
        <Link href={`/casas/${proxima.slug}`} className={s.proximaTexto}>
          <span>Próxima casa</span>
          <strong>{proxima.nome}</strong>
        </Link>
        <Foto id={proxima.fora} sizes="(max-width: 48rem) 100vw, 58vw" />
      </section>
    </article>
  );
}
