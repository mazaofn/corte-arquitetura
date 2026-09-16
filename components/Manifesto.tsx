import { Reveal } from "@/components/motion/motion";
import styles from "./Manifesto.module.css";

/**
 * MANIFESTO — consolida a personalidade do CORTE sem inventar história.
 * Editorial e contemplativo: tese, três princípios em linhas (não cards),
 * uma fotografia, fechamento. Sem equipe, clientes ou credenciais.
 */
export function Manifesto() {
  return (
    <section
      className={styles.manifesto}
      id="manifesto"
      aria-labelledby="manifesto-title"
    >
      <div className={`container ${styles.intro}`}>
        <div className={styles.introTop}>
          <p className="plate">03 — Manifesto</p>
          <p className="plate" aria-hidden="true">
            No que acreditamos
          </p>
        </div>
        <Reveal>
          <h2 id="manifesto-title" className={styles.tese}>
            Arquitetura não começa pela forma. Começa pelo que precisa
            permanecer.
          </h2>
        </Reveal>
      </div>

      <div className={`container ${styles.principios}`}>
        <article className={styles.principio} aria-labelledby="man-contexto">
          <p className="plate">01</p>
          <Reveal>
            <h3 id="man-contexto" className={styles.nome}>
              Contexto
            </h3>
          </Reveal>
          <p className={styles.linha}>
            Cada projeto parte do lugar — da luz, da orientação e daquilo que
            já existe.
          </p>
        </article>
        <article className={styles.principio} aria-labelledby="man-proporcao">
          <p className="plate">02</p>
          <Reveal>
            <h3 id="man-proporcao" className={styles.nome}>
              Proporção
            </h3>
          </Reveal>
          <p className={styles.linha}>
            Menos elementos, mais intenção. Cada abertura, percurso e volume
            precisa ter uma razão.
          </p>
        </article>
        <article className={styles.principio} aria-labelledby="man-materia">
          <p className="plate">03</p>
          <Reveal>
            <h3 id="man-materia" className={styles.nome}>
              Matéria
            </h3>
          </Reveal>
          <p className={styles.linha}>
            Concreto, madeira, pedra e vidro participam da experiência do
            espaço — não são apenas acabamento.
          </p>
        </article>
      </div>

      <div className={`container ${styles.fotoWrap}`}>
        <Reveal variant="wipe">
          <figure className={styles.figura}>
            <img
              src="/img/hero.jpg"
              alt="Passagem de arcos claros com escada, atravessada por luz natural"
              width={2200}
              height={2933}
              loading="lazy"
              decoding="async"
              className={styles.imgFoto}
            />
            <figcaption className={styles.legenda}>
              <span>Percurso e luz — o espaço antes do objeto</span>
            </figcaption>
          </figure>
        </Reveal>
      </div>

      <div className={`container ${styles.fecho}`}>
        <Reveal>
          <p className={styles.fechoFrase}>
            Construir também é saber o que retirar.
          </p>
        </Reveal>
      </div>
    </section>
  );
}
