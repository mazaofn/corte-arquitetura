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
        <div className={styles.introTop}>
          <p className="plate">02 — Processo</p>
          <p className="plate" aria-hidden="true">
            Como pensamos
          </p>
        </div>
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
          <p className={styles.verbos} aria-label="Quatro gestos do corte">
            <span>permanecer</span>
            <span aria-hidden="true">/</span>
            <span>retirar</span>
            <span aria-hidden="true">/</span>
            <span>abrir</span>
            <span aria-hidden="true">/</span>
            <span>conectar</span>
          </p>
        </div>
      </div>

      {/* 01 — CONTEXTO: aberto, imagem dominante, muito negativo */}
      <article className={styles.movimento} aria-labelledby="proc-contexto">
        <div className={`container ${styles.contextoGrid}`}>
          <div className={styles.movTexto}>
            <p className="plate">01 / Contexto</p>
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
                <img
                  src="/img/casa-dusk.jpg"
                  alt="Casa de volumes claros sob sol alto, entre jardim e rua"
                  width={1600}
                  height={1200}
                  loading="lazy"
                  decoding="async"
                  className={styles.imgContexto}
                />
                <span className={styles.talho} aria-hidden="true">
                  <b>N — orientação</b>
                </span>
              </div>
              <figcaption className={styles.legenda}>
                <span>Leitura do lugar — sol, rua, paisagem</span>
                <span aria-hidden="true">ESC 1:500</span>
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
          <p className={styles.cortePlate}>02 / Corte</p>
          <Reveal>
            <h3 id="proc-corte" className={styles.corteNome}>
              Retirar também é construir.
            </h3>
          </Reveal>
          <Reveal variant="wipe">
            <figure className={`${styles.figura} ${styles.corteFigura}`}>
              <div className={styles.figuraTalho}>
                <img
                  src="/img/materia-luz.jpg"
                  alt="Parede de concreto aparente atravessada por lâminas de luz natural lateral"
                  width={2000}
                  height={1333}
                  loading="lazy"
                  decoding="async"
                  className={styles.imgCorte}
                />
                <span
                  className={`${styles.talho} ${styles.talhoCorte}`}
                  aria-hidden="true"
                >
                  <b>vazio — luz</b>
                </span>
              </div>
              <figcaption className={styles.legenda}>
                <span>Abertura — o corte constrói com luz</span>
                <span aria-hidden="true">ESC 1:50</span>
              </figcaption>
            </figure>
          </Reveal>
          <p className={styles.corteVerbos} aria-label="Gestos do corte">
            <span>abrir</span>
            <span aria-hidden="true">—</span>
            <span>atravessar</span>
            <span aria-hidden="true">—</span>
            <span>enquadrar</span>
            <span aria-hidden="true">—</span>
            <span>dar passagem</span>
          </p>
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
          <p className="plate">03 / Matéria</p>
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
              <img
                src="/img/materia-concreto.jpg"
                alt="Detalhe de parede em concreto aparente atravessada por lâminas de luz"
                width={2000}
                height={3000}
                loading="lazy"
                decoding="async"
                className={styles.imgDetalhe}
              />
              <figcaption className={styles.legenda}>
                <span>concreto — peso e sombra</span>
              </figcaption>
            </figure>
          </Reveal>
          <Reveal variant="wipe">
            <figure className={styles.figura}>
              <img
                src="/img/materia-madeira.jpg"
                alt="Detalhe de ripado de madeira com junta metálica e faixa de vidro"
                width={2000}
                height={3001}
                loading="lazy"
                decoding="async"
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
            <p className="plate">04 / Habitar</p>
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
                <img
                  src="/img/sala.jpg"
                  alt="Estar habitado com sofás, madeira e sol da tarde atravessando o ambiente"
                  width={2000}
                  height={1333}
                  loading="lazy"
                  decoding="async"
                  className={styles.imgHabitar}
                />
                <span
                  className={`${styles.talho} ${styles.talhoHabitar}`}
                  aria-hidden="true"
                >
                  <b>percurso — luz 16h40</b>
                </span>
              </div>
              <figcaption className={styles.legenda}>
                <span>Permanência — o objeto dá lugar ao uso</span>
                <span aria-hidden="true">ESC 1:50</span>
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
