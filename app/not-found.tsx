import Link from "next/link";
import type { Metadata } from "next";
import styles from "./not-found.module.css";

export const metadata: Metadata = {
  title: "Página não encontrada",
  description:
    "A página que você procurou não existe ou foi movida. Volte para a página inicial do CORTE.",
  robots: { index: false, follow: false },
};

export default function NotFound() {
  return (
    <section className={styles.wrap} aria-labelledby="not-found-title">
      <div className={`container ${styles.inner}`}>
        <p className={styles.meta}>CORTE — Erro 404</p>
        <hr className={styles.rule} aria-hidden="true" />
        <h1
          id="not-found-title"
          tabIndex={-1}
          autoFocus
          className={styles.title}
        >
          Esta prancha não existe.
        </h1>
        <p className={styles.body}>
          A página que você procurou não foi encontrada ou foi movida. Volte
          ao início para continuar o percurso.
        </p>
        <div className={styles.actions}>
          <Link href="/" className={styles.cta}>
            Voltar para a home
          </Link>
          <Link href="/#contato" className={styles.ghost}>
            Iniciar conversa
          </Link>
        </div>
      </div>
    </section>
  );
}
