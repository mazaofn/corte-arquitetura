import type { Metadata } from "next";
import Link from "next/link";
import { Foto } from "@/components/Foto";
import { site } from "@/lib/site";
import s from "./escritorio.module.css";

const description =
  "Como a CORTE, escritório de arquitetura fictício, desenha: o corte antes da planta, o espaço antes da fachada. O que faz e em que ordem.";

export const metadata: Metadata = {
  title: "Escritório",
  description,
  alternates: { canonical: "/escritorio" },
  openGraph: { title: "Escritório | CORTE Arquitetura", description, url: "/escritorio", images: [site.imagem] },
};

const servicos = [
  { nome: "Casa nova", texto: "Do terreno vazio ao desenho de obra: estudo, projeto legal, projeto executivo e compatibilização com estrutura e instalações.", quando: "Quando já existe um terreno." },
  { nome: "Reforma", texto: "O corte da casa existente vem primeiro. Ele mostra o que é estrutura, o que é hábito e onde cabe um vazio.", quando: "Quando a casa é boa, mas a luz ou o percurso não são." },
  { nome: "Leitura de terreno", texto: "Um estudo curto, antes da compra. Sol, vento, desnível e o que a lei permite, resumidos em três cortes possíveis.", quando: "Quando há dúvida entre dois lotes." },
];

const etapas = [
  { nome: "Visita", texto: "O terreno é medido e desenhado em corte, com o sol das nove, do meio-dia e das quatro." },
  { nome: "Três cortes", texto: "Três jeitos de ocupar o mesmo terreno, sempre em corte e na mesma escala. A planta ainda não aparece." },
  { nome: "Maquete que abre", texto: "O corte escolhido vira maquete. É nela que se discutem alturas, aberturas e percurso." },
  { nome: "Projeto", texto: "Plantas, estrutura, instalações e detalhes. Cada desenho precisa caber no corte combinado." },
  { nome: "Obra", texto: "Visitas nas etapas que não voltam atrás: fundação, laje, vãos e impermeabilização." },
];

export default function Escritorio() {
  return (
    <div className={s.pagina} data-cor="tugendhat">
      <section className={s.abertura} aria-labelledby="titulo">
        <h1 id="titulo">A planta diz onde. O corte diz como é estar lá.</h1>
        <Foto id="tug-ebano" sizes="(max-width: 48rem) 120vw, 75vw" preload legenda="Villa Tugendhat, Mies van der Rohe, Brno, 1930" />
      </section>

      <section className={s.metodo} aria-labelledby="metodo">
        <h2 id="metodo">Três perguntas que só o corte responde</h2>
        <div className={s.perguntas}>
          <div>
            <Foto id="cascata-sala" sizes="(max-width: 48rem) 100vw, 50vw" legenda="Casa da Cascata, Frank Lloyd Wright" />
            <h3>Que altura tem?</h3>
            <p>Dois cômodos com a mesma área e alturas diferentes não têm nada em comum. A altura é decidida cômodo a cômodo, não por andar.</p>
          </div>
          <div>
            <Foto id="stahl-mesa" sizes="(max-width: 48rem) 100vw, 50vw" legenda="Casa Stahl, Pierre Koenig" />
            <h3>Por onde a luz entra?</h3>
            <p>Uma janela ilumina a borda. Um rasgo no teto ilumina o fundo. O corte mostra até onde o sol chega em cada hora.</p>
          </div>
          <div>
            <Foto id="arroio-arco" sizes="(max-width: 48rem) 100vw, 50vw" legenda="Casa sobre o Arroio" />
            <h3>Qual é a espessura?</h3>
            <p>Parede não é linha. Com sessenta centímetros ela guarda um banco, uma estante e a sombra da janela.</p>
          </div>
        </div>
      </section>

      <Foto id="farn-sombra" className={s.cheia} sizes="100vw" legenda="Casa Farnsworth, Mies van der Rohe, Plano, 1951" />

      <section className={s.servicos} aria-labelledby="servicos">
        <h2 id="servicos">O que a CORTE faz</h2>
        <ul>
          {servicos.map((x) => (
            <li key={x.nome}>
              <h3>{x.nome}</h3>
              <p>{x.texto}</p>
              <p className={s.quando}>{x.quando}</p>
            </li>
          ))}
        </ul>
      </section>

      <section className={s.processo} aria-labelledby="processo">
        <Foto id="arroio-baixo" sizes="(max-width: 48rem) 150vw, 95vw" legenda="Casa sobre o Arroio, Amancio Williams e Delfina Gálvez Bunge, Mar del Plata, 1943–1946" />
        <div>
          <h2 id="processo">Do terreno à obra, de baixo para cima</h2>
          <ol reversed className={s.etapas}>
            {[...etapas].reverse().map((e) => (
              <li key={e.nome}>
                <h3>{e.nome}</h3>
                <p>{e.texto}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className={s.verdade} aria-labelledby="verdade">
        <h2 id="verdade">O que é real aqui</h2>
        <div>
          <p>
            A CORTE é uma marca fictícia. Não há equipe, clientes, obras nem registro profissional por trás dela, e os serviços descritos
            acima mostram como um escritório assim poderia se apresentar.
          </p>
          <p>
            As casas das fotos são reais e pertencem à história de outros arquitetos. Entram como referência, com autoria, lugar e
            crédito de quem fotografou. Nenhuma é obra da CORTE.
          </p>
          <Link className="link" href="/creditos">Créditos das fotos</Link>
        </div>
      </section>
    </div>
  );
}
