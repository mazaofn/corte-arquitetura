"use client";

import { useState } from "react";
import { Reveal } from "@/components/motion/motion";
import styles from "./Faq.module.css";

const PERGUNTAS = [
  {
    q: "Vocês trabalham apenas com casas?",
    a: "O foco do CORTE é o residencial — casas novas, reformas e interiores. É onde o método do corte faz mais sentido: lugar, luz e matéria decidindo cada gesto.",
  },
  {
    q: "Vocês atendem projetos fora da cidade?",
    a: "Projetos fora de São Paulo podem ser avaliados caso a caso. O ponto de partida é sempre o mesmo: uma conversa sobre o lugar.",
  },
  {
    q: "Em que momento devo procurar um arquiteto?",
    a: "Quanto antes, melhor — idealmente antes de comprar o terreno ou fechar o programa. O lugar determina o primeiro gesto.",
  },
  {
    q: "Vocês fazem apenas o projeto ou também acompanham a obra?",
    a: "Desenvolvemos o projeto completo e acompanhamos a obra. O corte desenhado precisa ser o corte construído.",
  },
  {
    q: "Como começa um projeto com o CORTE?",
    a: "Com uma conversa: você conta sobre o lugar e sobre como vive. Nós estudamos contexto, proporção e matéria — e propomos um caminho.",
  },
  {
    q: "O CORTE é um escritório de arquitetura real?",
    a: "Não. O CORTE é um projeto fictício desenvolvido pela Zentrix Interactive como demonstração de identidade, design e desenvolvimento web para o segmento de arquitetura.",
  },
];

/**
 * FAQ — perguntas com respostas expansíveis na linguagem do site:
 * linhas editoriais numeradas, sem accordion de SaaS. Botões nativos
 * (teclado e foco gratuitos) com aria-expanded/aria-controls.
 */
export function Faq() {
  const [aberta, setAberta] = useState<number | null>(null);

  return (
    <section className={styles.faq} id="faq" aria-labelledby="faq-title">
      <div className={`container ${styles.intro}`}>
        <div className={styles.introTop}>
          <p className="plate">04 — FAQ</p>
          <p className="plate" aria-hidden="true">
            Cinco perguntas
          </p>
        </div>
        <Reveal>
          <h2 id="faq-title" className={styles.titulo}>
            Perguntas frequentes
          </h2>
        </Reveal>
      </div>

      <div className={`container ${styles.lista}`}>
        {PERGUNTAS.map((item, i) => {
          const open = aberta === i;
          const btnId = `faq-btn-${i}`;
          const panelId = `faq-panel-${i}`;
          return (
            <div className={styles.item} key={btnId}>
              <h3 className={styles.perguntaHead}>
                <button
                  type="button"
                  id={btnId}
                  aria-expanded={open}
                  aria-controls={panelId}
                  className={styles.pergunta}
                  onClick={() => setAberta(open ? null : i)}
                >
                  <span className={styles.numero} aria-hidden="true">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <span className={styles.texto}>{item.q}</span>
                  <span className={styles.sinal} aria-hidden="true">
                    {open ? "—" : "+"}
                  </span>
                </button>
              </h3>
              <div
                id={panelId}
                role="region"
                aria-labelledby={btnId}
                hidden={!open}
                className={styles.resposta}
              >
                <p>{item.a}</p>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
