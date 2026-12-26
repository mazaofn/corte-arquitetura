import Image from "next/image";
import Link from "next/link";
import { Reveal } from "@/components/motion/motion";
import { Obras } from "@/components/Obras";
import { Processo } from "@/components/Processo";
import { Manifesto } from "@/components/Manifesto";
import { Faq } from "@/components/Faq";
import { Contato } from "@/components/Contato";
import styles from "./page.module.css";

export default function CortePage() {
  return (
    <>
      <section className={styles.hero} id="topo" aria-labelledby="hero-title">
        <div className={`container ${styles.heroTitleWrap}`}>
          <Reveal>
            <h1 id="hero-title" className={styles.heroTitle}>
              Casas pensadas
              <br />
              para permanecer
            </h1>
          </Reveal>
          <div className={styles.heroSub}>
            <p>
              Arquitetura residencial autoral — espaço, matéria e luz natural.
              Proporção antes de ornamento.
            </p>
            <Link href="#contato" className={styles.heroCta}>
              Iniciar conversa
            </Link>
          </div>
        </div>

        <div className={styles.cutLine} aria-hidden="true">
          <span className={styles.cutLabel}>A — A’</span>
        </div>

        <div className={`container ${styles.heroMediaWrap}`}>
          <figure className={styles.heroFigure}>
            <Image
              src="/img/casa-horizonte.jpg"
              alt="Casa contemporânea em concreto e vidro sob luz natural"
              width={1920}
              height={1080}
              preload
              sizes="(min-width: 80rem) 80rem, 100vw"
            />
            <figcaption className={styles.heroCaption}>
              <span>Casa Horizonte — concreto, madeira, vidro</span>
            </figcaption>
          </figure>
        </div>
      </section>
      <Obras />
      <Processo />
      <Manifesto />
      <Faq />
      <Contato />
    </>
  );
}
