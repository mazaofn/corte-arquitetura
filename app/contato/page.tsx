import type { Metadata } from "next";
import Link from "next/link";
import { Foto } from "@/components/Foto";
import { Perguntas } from "@/components/Perguntas";
import { quadro } from "@/config/agenda";
import { canais } from "@/config/contato";
import { marca } from "@/config/marca";
import s from "./contato.module.css";

const description = "Canais de contato, horários ilustrativos e respostas às perguntas mais comuns.";

export const metadata: Metadata = {
  title: "Contato",
  description,
  alternates: { canonical: "/contato" },
  openGraph: { title: "Contato", description, url: "/contato", images: [marca.imagem] },
};

export default function Contato() {
  return (
    <>
      <section className={s.topo}>
        <div>
          <h1>Contato</h1>
          <p>A Nuca é fictícia, então não há número nem endereço para mostrar. Esta página já tem o lugar de cada um.</p>
          <Link href="/agendar" className="botao">
            Agendar horário
          </Link>
        </div>
        <Foto id="maquinas-gancho" sizes="(max-width: 860px) 100vw, 50vw" className={s.foto} preload />
      </section>

      <section className={s.canais} aria-labelledby="t-canais">
        <div>
          <h2 id="t-canais">Canais</h2>
          <dl>
            {canais.map((c) => (
              <div key={c.rotulo}>
                <dt>{c.rotulo}</dt>
                <dd>{c.valor ? c.href ? <a href={c.href}>{c.valor}</a> : c.valor : <span className="nota">{c.quandoVazio}</span>}</dd>
              </div>
            ))}
          </dl>
        </div>
        <div>
          <h2>Horários</h2>
          <dl className={s.horas}>
            {quadro.map((q) => (
              <div key={q.dias}>
                <dt>{q.dias}</dt>
                <dd>{q.horas}</dd>
              </div>
            ))}
          </dl>
          <p className="nota">Horários ilustrativos.</p>
        </div>
      </section>

      <section id="perguntas" className={s.perguntas} aria-labelledby="t-perguntas">
        <h2 id="t-perguntas">Perguntas frequentes</h2>
        <Perguntas />
      </section>

      <section className={s.zentrix} aria-labelledby="t-zentrix">
        <h2 id="t-zentrix">Tem uma barbearia de verdade?</h2>
        <p>
          Este site foi criado pela Zentrix Interactive como projeto conceitual. <a href={marca.estudio.url}>Fale com a Zentrix</a> para ter um com o seu nome, suas fotos e a sua agenda.
        </p>
      </section>
    </>
  );
}
