import styles from "./SiteFooter.module.css";

export function SiteFooter() {
  return (
    <footer className={styles.footer}>
      <div className={`container ${styles.inner}`}>
        <div className={styles.top}>
          <p className={styles.brand}>CORTE — Arquitetura</p>
          <a className={styles.mail} href="mailto:contato@corte.arq.br">
            contato@corte.arq.br
          </a>
        </div>
        <div className={styles.meta}>
          <p>São Paulo — Brasil</p>
          <p>Residencial autoral</p>
        </div>
        <p className={styles.disclaimer}>
          Projeto demonstrativo fictício desenvolvido pela Zentrix Interactive.
          Projetos, imagens e informações são ilustrativos.
        </p>
      </div>
    </footer>
  );
}
