import Image from "next/image";
import { CasaEmCorte } from "@/components/CasaEmCorte";
import { Reveal } from "@/components/motion/motion";
import styles from "./Processo.module.css";

/**
 * PROCESSO — como o CORTE pensa uma casa.
 * Sequência espacial em 4 movimentos (contexto → corte → matéria → habitar).
 * Sem cards, sem grid de colunas, sem ícones: o próprio conceito de corte
 * organiza o layout (linhas de corte, massas divididas, talhos em clay).
 */
export function Processo() {
  return (
    <section
      className={styles.processo}
      id="processo"
      aria-labelledby="processo-title"
    >
      {/* Abertura — tese */}
      <div className={`container ${styles.intro}`}>
        <Reveal>
          <h2 id="processo-title" className={styles.introTitle}>
            Cortar é escolher.
          </h2>
        </Reveal>
        <div className={styles.introGrid}>
          <p className={styles.lead}>
            Toda casa começa antes da primeira linha. O projeto decide o que
            permanece, o que é retirado, o que é aberto e o que é conectado.
          </p>
        </div>
      </div>

      {/* 01 — CONTEXTO: aberto, imagem dominante, muito negativo */}
      <article className={styles.movimento} aria-labelledby="proc-contexto">
        <div className={`container ${styles.contextoGrid}`}>
          <div className={styles.movTexto}>
            <Reveal>
              <h3 id="proc-contexto" className={styles.movNome}>
                O lugar determina o primeiro gesto.
              </h3>
            </Reveal>
            <p className={styles.movFrase}>
              Terreno, entorno, orientação, topografia, luz, relação com a rua.
            </p>
          </div>
          <Reveal variant="wipe" className={styles.contextoMedia}>
            <figure className={styles.figura}>
              <div className={styles.figuraTalho}>
                <Image
                  src="/img/casa-dusk.jpg"
                  alt="Casa de volumes claros sob sol alto, entre jardim e rua"
                  width={1600}
                  height={1200}
                  sizes="(min-width: 900px) 60vw, 100vw"
                  className={styles.imgContexto}
                />
              </div>
              <figcaption className={styles.legenda}>
                <span>Leitura do lugar — sol, rua, paisagem</span>
              </figcaption>
            </figure>
          </Reveal>
        </div>
      </article>

      {/* Marcador D—D' */}
      <div className={styles.cutLine} aria-hidden="true">
        <span className={styles.cutLabel}>D — D’</span>
      </div>

      {/* 02 — CORTE: o coração. Bloco escuro = intervenção. Fotografia, não diagrama. */}
      <article className={styles.corte} aria-labelledby="proc-corte">
        <div className={`container ${styles.corteInner}`}>
          <Reveal>
            <h3 id="proc-corte" className={styles.corteNome}>
              Retirar também é construir.
            </h3>
          </Reveal>
          <CasaEmCorte />
          <p className={styles.corteNota}>
            O corte controla a luz, define a proporção e conecta o que estava
            separado.
          </p>
        </div>
      </article>

      {/* Marcador E—E' */}
      <div className={styles.cutLine} aria-hidden="true">
        <span className={styles.cutLabel}>E — E’</span>
      </div>

      {/* 03 — MATÉRIA: próximo, detalhes. A matéria responde ao corte. */}
      <article className={styles.movimento} aria-labelledby="proc-materia">
        <div className={`container ${styles.materiaHead}`}>
          <Reveal>
            <h3 id="proc-materia" className={styles.movNome}>
              A escolha do material prolonga o gesto.
            </h3>
          </Reveal>
          <p className={styles.movFrase}>
            Concreto, madeira, vidro, luz — cada matéria responde ao espaço
            que o corte abriu.
          </p>
        </div>
        <div className={`container ${styles.diptico}`}>
          <Reveal variant="wipe">
            <figure className={styles.figura}>
              <Image
                src="/img/materia-concreto.jpg"
                alt="Detalhe de parede em concreto aparente atravessada por lâminas de luz"
                width={2000}
                height={3000}
                sizes="(min-width: 900px) 60vw, 100vw"
                className={styles.imgDetalhe}
              />
              <figcaption className={styles.legenda}>
                <span>concreto — peso e sombra</span>
              </figcaption>
            </figure>
          </Reveal>
          <Reveal variant="wipe">
            <figure className={styles.figura}>
              <Image
                src="/img/materia-madeira.jpg"
                alt="Detalhe de ripado de madeira com junta metálica e faixa de vidro"
                width={2000}
                height={3001}
                sizes="(min-width: 900px) 60vw, 100vw"
                className={styles.imgDetalhe}
              />
              <figcaption className={styles.legenda}>
                <span>madeira — calor e junta</span>
              </figcaption>
            </figure>
          </Reveal>
        </div>
      </article>

      {/* Marcador F—F' */}
      <div className={styles.cutLine} aria-hidden="true">
        <span className={styles.cutLabel}>F — F’</span>
      </div>

      {/* 04 — HABITAR: volta a abrir. Escala humana, espaço vivido. */}
      <article
        className={`${styles.movimento} ${styles.habitar}`}
        aria-labelledby="proc-habitar"
      >
        <div className={`container ${styles.habitarGrid}`}>
          <div className={styles.movTexto}>
            <Reveal>
              <h3 id="proc-habitar" className={styles.movNome}>
                O espaço ganha sentido quando é ocupado.
              </h3>
            </Reveal>
            <p className={styles.movFrase}>
              Interior e exterior, circulação, luz, escala humana. A
              arquitetura termina quando o espaço começa a ser habitado.
            </p>
          </div>
        </div>
        <div className={`container ${styles.habitarMedia}`}>
          <Reveal variant="wipe">
            <figure className={styles.figura}>
              <div className={styles.figuraTalho}>
                <Image
                  src="/img/sala.jpg"
                  alt="Estar habitado com sofás, madeira e sol da tarde atravessando o ambiente"
                  width={2000}
                  height={1333}
                  sizes="(min-width: 900px) 60vw, 100vw"
                  className={styles.imgHabitar}
                />
              </div>
              <figcaption className={styles.legenda}>
                <span>Permanência — o objeto dá lugar ao uso</span>
              </figcaption>
            </figure>
          </Reveal>
        </div>
      </article>

      {/* Marcador G—G': transição PROCESSO → próxima seção */}
      <div className={styles.cutLine} aria-hidden="true">
        <span className={styles.cutLabel}>G — G’</span>
      </div>
    </section>
  );
}
