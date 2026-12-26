import { Reveal } from "@/components/motion/motion";
import styles from "./Contato.module.css";

/**
 * CONTATO — encerramento forte e simples. Reaproveita o destino de
 * contato já existente no projeto (mailto do footer). Nada inventado.
 */
export function Contato() {
  return (
    <section
      className={styles.contato}
      id="contato"
      aria-labelledby="contato-title"
    >
      <div className={`container ${styles.inner}`}>
        <Reveal>
          <h2 id="contato-title" className={styles.titulo}>
            Tem um espaço para transformar?
          </h2>
        </Reveal>
        <p className={styles.linha}>
          Vamos conversar sobre o que pode ser feito dele.
        </p>
        <a className={styles.cta} href="mailto:contato@corte.exemplo">
          Escrever para o escritório
        </a>
        <p className={styles.nota}>
          O CORTE é um escritório fictício. O endereço contato@corte.exemplo é
          ilustrativo e não recebe mensagens.
        </p>
      </div>
    </section>
  );
}
