import Link from "next/link";
import styles from "./SiteHeader.module.css";

export function SiteHeader() {
  return (
    <header className={styles.header}>
      <div className={`container ${styles.inner}`}>
        <Link href="#topo" className={styles.brand} aria-label="Corte — início">
          <span className={styles.brandMark} aria-hidden="true" />
          <span className={styles.brandName}>CORTE</span>
          <span className={styles.brandSub}>ARQ.</span>
        </Link>
        <nav className={styles.nav} aria-label="Navegação principal">
          <Link href="#obras" className={styles.navLink}>
            Obras
          </Link>
          <Link href="#processo" className={styles.navLink}>
            Processo
          </Link>
          <Link href="#manifesto" className={styles.navLink}>
            Manifesto
          </Link>
          <Link href="#contato" className={styles.navCta}>
            Contato
          </Link>
        </nav>
      </div>
    </header>
  );
}
