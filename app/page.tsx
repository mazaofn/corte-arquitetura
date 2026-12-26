import Link from "next/link";
import { Corte } from "@/components/Corte";
import { Credito, Foto } from "@/components/Foto";
import { casaPorSlug, type Casa } from "@/lib/casas";
import { fotos, type FotoId } from "@/lib/fotos";
import s from "./page.module.css";

const stahl = casaPorSlug("stahl")!;
const cascata = casaPorSlug("cascata")!;
const tugendhat = casaPorSlug("tugendhat")!;
const vidro = casaPorSlug("vidro")!;
const farnsworth = casaPorSlug("farnsworth")!;

const materias: { casa: Casa; foto: FotoId; materia: string }[] = [
  { casa: stahl, foto: "stahl-bloco", materia: "Bloco de concreto" },
  { casa: cascata, foto: "cascata-rio", materia: "Arenito" },
  { casa: tugendhat, foto: "tug-ebano", materia: "Madeira escura" },
  { casa: vidro, foto: "vidro-reflexo", materia: "Vidro" },
  { casa: farnsworth, foto: "farn-degraus", materia: "Aço branco" },
];

function Apresenta({ casa }: { casa: Casa }) {
  return (
    <div className={s.apresenta}>
      <h3 id={`c-${casa.slug}`}>{casa.nome}</h3>
      <p className={s.autoria}>
        {casa.arquiteto}
        <br />
        {casa.lugar}, {casa.ano}
      </p>
      <p>{casa.frase}</p>
      <Link className="link" href={`/casas/${casa.slug}`}>
        Ver a {casa.nome}
      </Link>
    </div>
  );
}

export default function Inicio() {
  return (
    <div data-cor="stahl">
      <Corte
        fora={fotos[stahl.fora]}
        dentro={fotos[stahl.dentro]}
        nome={stahl.nome}
        creditos={
          <>
            <Link href="/casas/stahl">{stahl.nome}</Link>, {stahl.arquiteto}, {stahl.ano}. <Credito id={stahl.fora} />
          </>
        }
      >
        <h1 id="titulo" className={s.titulo}>
          Para entender uma casa, é preciso abri-la.
        </h1>
      </Corte>

      <section className={s.casas} id="casas" aria-labelledby="casas-titulo">
        <div className={s.intro}>
          <h2 id="casas-titulo">Cinco casas para aprender a olhar</h2>
          <p>
            A CORTE lê casas antes de desenhar casas. Estas cinco existem, foram projetadas por outros arquitetos e estão aqui
            como referência. Nenhuma é obra nossa.
          </p>
        </div>
        <ul className={s.materias}>
          {materias.map(({ casa, foto, materia }) => (
            <li key={casa.slug} style={{ "--etiqueta": `var(--${casa.slug})` } as React.CSSProperties}>
              <Foto id={foto} sizes="(max-width: 75rem) 35rem, 36vw" />
              <Link href={`/casas/${casa.slug}`}>
                <strong>{casa.nome}</strong>
                <span>{materia}</span>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <article className={`${s.campo} ${s.cascata}`} aria-labelledby="c-cascata">
        <Foto id="cascata-ponte" sizes="(max-width: 62rem) 100vw, 85vw" />
        <div className={s.lado}>
          <Foto id="cascata-canto" sizes="(max-width: 62rem) 100vw, 38vw" />
          <Apresenta casa={cascata} />
        </div>
      </article>

      <article className={`${s.campo} ${s.tugendhat}`} aria-labelledby="c-tugendhat">
        <Foto id="tug-onix" sizes="100vw" />
        <Apresenta casa={tugendhat} />
      </article>

      <article className={`${s.campo} ${s.vidro}`} aria-labelledby="c-vidro">
        <Apresenta casa={vidro} />
        <Foto id="vidro-sob" sizes="(max-width: 62rem) 100vw, 62vw" />
      </article>

      <article className={`${s.campo} ${s.farnsworth}`} aria-labelledby="c-farnsworth">
        <Foto id="farn-balanco" sizes="(max-width: 48rem) 100vw, 75vw" />
        <Foto id="farn-nucleo" sizes="(max-width: 48rem) 100vw, 50vw" />
        <Apresenta casa={farnsworth} />
      </article>

      <section className={s.escritorio} aria-labelledby="escritorio-titulo">
        <h2 id="escritorio-titulo">A parede é rosa por um motivo.</h2>
        <div className={s.prosa}>
          <p>
            Em desenhos de arquitetura do século XVIII, a alvenaria cortada era pintada de carmim, para ninguém confundir
            parede com vazio. A CORTE manteve a convenção: neste site, o rosa marca a passagem entre fora e dentro.
          </p>
          <Link className="link" href="/escritorio">
            Como o escritório trabalha
          </Link>
        </div>
        <Foto id="pet-peterson" className={s.detalhe} sizes="(max-width: 48rem) 145vw, 75vw" legenda="Casa Peterson, Guy Peterson, Flórida" />
      </section>

      <section className={s.convite} aria-labelledby="convite-titulo">
        <Foto id="pet-lebaron" sizes="(max-width: 48rem) 100vw, 58vw" legenda="Casa LeBaron, Guy Peterson, Flórida" />
        <div>
          <h2 id="convite-titulo">E a sua, como seria por dentro?</h2>
          <p>Conte como é o terreno e que matéria atrai você. As respostas viram uma mensagem pronta para copiar.</p>
          <Link className="botao" href="/contato">
            Começar a conversa
          </Link>
        </div>
      </section>
    </div>
  );
}
