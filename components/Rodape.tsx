import Link from "next/link";
import { casas } from "@/lib/casas";
import { site } from "@/lib/site";
import { Marca } from "./Marca";
import s from "./Rodape.module.css";

export function Rodape() {
  return (
    <footer className={s.rodape}>
      <div className={s.colunas}>
        <p className={s.texto}>
          A CORTE não existe. É um projeto conceitual da{" "}
          <a href={site.zentrix} translate="no">Zentrix Interactive</a>. As casas mostradas aqui existem, são de outros
          arquitetos e aparecem como referência.
        </p>
        <nav aria-label="Casas">
          <ul>
            {casas.map((c) => (
              <li key={c.slug}>
                <Link href={`/casas/${c.slug}`}>{c.nome}</Link>
              </li>
            ))}
          </ul>
        </nav>
        <nav aria-label="Páginas">
          <ul>
            <li><Link href="/">Início</Link></li>
            <li><Link href="/escritorio">Escritório</Link></li>
            <li><Link href="/contato">Contato</Link></li>
            <li><Link href="/creditos">Créditos das fotos</Link></li>
          </ul>
        </nav>
      </div>
      <Marca className={s.marca} />
    </footer>
  );
}
