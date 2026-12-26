import type { Metadata } from "next";
import Link from "next/link";
import { Foto } from "@/components/Foto";
import s from "./not-found.module.css";

export const metadata: Metadata = { title: "Página não encontrada", robots: { index: false } };

export default function NaoEncontrada() {
  return (
    <section className={s.pagina}>
      <div>
        <h1>Esta página virou as costas.</h1>
        <p>O endereço não existe ou mudou de lugar.</p>
        <Link href="/" className="botao">
          Voltar ao início
        </Link>
      </div>
      <Foto id="nuca-loira" sizes="(max-width: 860px) 100vw, 50vw" className={s.foto} />
    </section>
  );
}
