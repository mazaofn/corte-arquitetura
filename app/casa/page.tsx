import type { Metadata } from "next";
import Link from "next/link";
import { Foto } from "@/components/Foto";
import { marca } from "@/config/marca";
import s from "./casa.module.css";

const description = "O jeito da Nuca de trabalhar: hora marcada, luz clara e a nuca conferida no espelho.";

export const metadata: Metadata = {
  title: "A casa",
  description,
  alternates: { canonical: "/casa" },
  openGraph: { title: "A casa", description, url: "/casa", images: [marca.imagem] },
};

const combinados = [
  { t: "A hora é sua", d: "Cada horário tem começo e fim. Quem chega na hora senta na hora." },
  { t: "O preço vem antes", d: "O valor está na lista e no agendamento. Nada entra na conta sem você pedir." },
  { t: "Silêncio também vale", d: "Quer conversar, ótimo. Quer fechar os olhos, melhor ainda. É só avisar." },
  { t: "Todo cabelo é cabelo", d: "Liso, cacheado, crespo, ralo ou grisalho: a técnica muda, a atenção não." },
];

export default function Casa() {
  return (
    <>
      <section className={s.topo}>
        <div>
          <h1>Uma barbearia que começa pela nuca.</h1>
          <p>Ninguém enxerga a própria nuca. Por isso ela mostra quando um corte foi feito com pressa. A Nuca nasceu dessa ideia: se o lado que você não vê está bem-feito, o resto também está.</p>
        </div>
        <Foto id="cadeira-ladrilho" sizes="(max-width: 860px) 100vw, 45vw" className={s.topoFoto} preload />
      </section>

      <section className={s.combinados} aria-labelledby="t-combinados">
        <h2 id="t-combinados">O que a gente combina com você</h2>
        <dl>
          {combinados.map((c) => (
            <div key={c.t}>
              <dt>{c.t}</dt>
              <dd>{c.d}</dd>
            </div>
          ))}
        </dl>
      </section>

      <section className={s.ambiente} aria-labelledby="t-ambiente">
        <Foto id="cadeira-vermelha" sizes="(max-width: 860px) 100vw, 40vw" className={s.alta} />
        <div>
          <h2 id="t-ambiente">O lugar ajuda o corte.</h2>
          <p>A luz é branca e vem de cima e de frente, para a cor e o contorno aparecerem como são. As cadeiras têm distância entre si. As ferramentas são higienizadas entre um atendimento e outro, na sua frente.</p>
          <Foto id="bancada-janela" sizes="(max-width: 860px) 100vw, 45vw" className={s.larga} />
        </div>
      </section>

      <section className={s.fim} aria-labelledby="t-fim">
        <Foto id="acabamento-navalha" sizes="(max-width: 860px) 100vw, 50vw" className={s.fimFoto} />
        <div>
          <h2 id="t-fim">Venha conferir no espelho.</h2>
          <p>Escolha o serviço, o dia e a hora em menos de um minuto. O agendamento é uma demonstração.</p>
          <Link href="/agendar" className="botao escuro">
            Agendar horário
          </Link>
        </div>
      </section>
      <p className={`nota ${s.nota}`}>Fotos ilustrativas de bancos de imagem. Os ambientes e as pessoas não pertencem à Nuca, que é uma marca fictícia.</p>
    </>
  );
}
