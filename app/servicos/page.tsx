import type { Metadata } from "next";
import Link from "next/link";
import { Foto } from "@/components/Foto";
import { marca } from "@/config/marca";
import { emReais, emTempo, grupos, servicos } from "@/config/servicos";
import s from "./servicos.module.css";

const description = "Corte tradicional, degradê, corte e barba, barba e acabamento, com duração e preço ilustrativos.";

export const metadata: Metadata = {
  title: "Serviços e preços",
  description,
  alternates: { canonical: "/servicos" },
  openGraph: { title: "Serviços e preços", description, url: "/servicos", images: [marca.imagem] },
};

export default function Servicos() {
  return (
    <>
      <header className="abertura">
        <h1>Serviços e preços</h1>
        <p>O preço já inclui tudo o que está escrito em cada serviço. Os valores e as durações desta página são ilustrativos.</p>
      </header>
      {grupos.map((g) => (
        <section key={g} className={s.grupo} aria-labelledby={`g-${g}`}>
          <h2 id={`g-${g}`}>{g}</h2>
          <ul>
            {servicos
              .filter((x) => x.grupo === g)
              .map((x) => (
                <li key={x.id} id={x.id}>
                  <Foto id={x.foto} sizes="(max-width: 700px) 100vw, 40vw" className={s.foto} />
                  <div>
                    <div className={s.linha}>
                      <h3>{x.nome}</h3>
                      <p className={s.preco}>{emReais(x.preco)}</p>
                    </div>
                    <p className={s.resumo}>{x.resumo}</p>
                    <ul className={s.inclui} aria-label="Inclui">
                      {x.inclui.map((i) => (
                        <li key={i}>{i}</li>
                      ))}
                    </ul>
                    <Link href={`/agendar?servico=${x.id}`} className="botao" aria-label={`Agendar, ${emTempo(x.minutos)}: ${x.nome}`}>
                      {`Agendar, ${emTempo(x.minutos)}`}
                    </Link>
                  </div>
                </li>
              ))}
          </ul>
        </section>
      ))}
    </>
  );
}
