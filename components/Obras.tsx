import { Reveal } from "@/components/motion/motion";
import styles from "./Obras.module.css";

/**
 * OBRAS — percurso por três estudos residenciais fictícios.
 * Ritmo: impacto → variação → respiro. Sem cards, sem carrossel.
 */
export function Obras() {
  return (
    <section className={styles.obras} id="obras" aria-labelledby="obras-title">
      {/* Introdução */}
      <div className={`container ${styles.intro}`}>
        <div className={styles.introTop}>
          <p className="plate">01 — Obras</p>
          <p className="plate" aria-hidden="true">
            Três estudos
          </p>
        </div>
        <Reveal>
          <h2 id="obras-title" className={styles.introTitle}>
            Arquitetura residencial pensada a partir do espaço, da matéria e
            da luz.
          </h2>
        </Reveal>
      </div>

      {/* OBRA 01 — impacto: massa horizontal + título sobreposto */}
      <article className={styles.obra01} aria-labelledby="obra-travessia">
        <div className={`container ${styles.obra01Head}`}>
          <p className="plate">Nº 01 — Residência</p>
          <p className="plate" aria-hidden="true">
            Atibaia — SP · 2024
          </p>
        </div>
        <div className={`container ${styles.obra01Media}`}>
          <Reveal variant="wipe">
            <figure className={styles.figure}>
              <img
                src="/img/casa-travessia.jpg"
                alt="Casa de volumes escuros com ripado de madeira iluminado ao entardecer"
                width={1373}
                height={2048}
                loading="lazy"
                decoding="async"
                className={styles.imgWide}
              />
            </figure>
          </Reveal>
        </div>
        <div className={`container ${styles.obra01Body}`}>
          <Reveal>
            <h3 id="obra-travessia" className={styles.obraTitle}>
              <span className={styles.obraTitleInner}>Casa Travessia</span>
            </h3>
          </Reveal>
          <div className={styles.obra01Grid}>
            <p className={styles.concept}>
              Um volume escuro atravessa o terreno e se abre em madeira para
              a luz do fim de tarde. Privacidade na rua, transparência no
              pátio.
            </p>
            <dl className={styles.specs}>
              <div>
                <dt>Programa</dt>
                <dd>Residência</dd>
              </div>
              <div>
                <dt>Materiais</dt>
                <dd>Madeira, aço, vidro</dd>
              </div>
              <div>
                <dt>Escopo</dt>
                <dd>Arquitetura</dd>
              </div>
            </dl>
          </div>
        </div>
      </article>

      {/* Marcador de corte B—B' */}
      <div className={styles.cutLine} aria-hidden="true">
        <span className={styles.cutLabel}>B — B’</span>
      </div>

      {/* OBRA 02 — variação: texto à esquerda, imagem vertical à direita */}
      <article className={styles.obra02} aria-labelledby="obra-patio">
        <div className={`container ${styles.obra02Grid}`}>
          <div className={styles.obra02Text}>
            <p className="plate">Nº 02 — Residência</p>
            <Reveal>
              <h3 id="obra-patio" className={styles.obraTitleSmall}>
                Casa Pátio
              </h3>
            </Reveal>
            <p className={styles.concept}>
              O estar se abre em vidro para o pátio. A parede de madeira
              conduz o olhar e o jardim passa a fazer parte da casa.
            </p>
            <dl className={styles.specsCol}>
              <div>
                <dt>Local</dt>
                <dd>Valinhos — SP</dd>
              </div>
              <div>
                <dt>Ano</dt>
                <dd>2023</dd>
              </div>
              <div>
                <dt>Materiais</dt>
                <dd>Madeira, pedra, vidro</dd>
              </div>
              <div>
                <dt>Escopo</dt>
                <dd>Arquitetura e interiores</dd>
              </div>
            </dl>
          </div>
          <Reveal variant="wipe" className={styles.obra02Media}>
            <figure className={styles.figure}>
              <img
                src="/img/casa-patio.jpg"
                alt="Estar com parede de madeira e porta de vidro aberta para o pátio e o jardim"
                width={2000}
                height={1360}
                loading="lazy"
                decoding="async"
                className={styles.imgWide2}
              />
              <figcaption className={styles.caption}>
                <span>Estar e pátio — vidro, madeira, pedra</span>
                <span aria-hidden="true">ESC 1:100</span>
              </figcaption>
            </figure>
          </Reveal>
        </div>
      </article>

      {/* Marcador de corte C—C' */}
      <div className={styles.cutLine} aria-hidden="true">
        <span className={styles.cutLabel}>C — C’</span>
      </div>

      {/* OBRA 03 — respiro: detalhe interior, escala menor, silenciosa */}
      <article className={styles.obra03} aria-labelledby="obra-vao">
        <div className={`container ${styles.obra03Grid}`}>
          <Reveal variant="wipe">
            <figure className={styles.figure}>
              <img
                src="/img/interior.jpg"
                alt="Escada de madeira com guarda-corpo de aço e pendentes em interior de pé-direito duplo"
                width={1373}
                height={2048}
                loading="lazy"
                decoding="async"
                className={styles.imgDetail}
              />
            </figure>
          </Reveal>
          <div className={styles.obra03Text}>
            <p className="plate">Nº 03 — Reforma de interior</p>
            <Reveal>
              <h3 id="obra-vao" className={styles.obraTitleSmall}>
                Casa Vão
              </h3>
            </Reveal>
            <p className={styles.concept}>
              Uma reforma que abre o vão da escada e deixa a estrutura
              conduzir a luz. Madeira e aço dividem o percurso entre os
              pavimentos.
            </p>
            <dl className={styles.specsCol}>
              <div>
                <dt>Local</dt>
                <dd>São Paulo — SP</dd>
              </div>
              <div>
                <dt>Ano</dt>
                <dd>2025</dd>
              </div>
              <div>
                <dt>Materiais</dt>
                <dd>Madeira, aço</dd>
              </div>
            </dl>
          </div>
        </div>
      </article>
    </section>
  );
}
