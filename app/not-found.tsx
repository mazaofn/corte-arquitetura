import type { Metadata } from "next";
import Link from "next/link";
import { Foto } from "@/components/Foto";
import s from "./not-found.module.css";

export const metadata: Metadata = {
  title: "Página não encontrada",
  description: "Esta página não existe ou mudou de endereço.",
  robots: { index: false, follow: false },
};

export default function NaoEncontrada() {
  return (
    <section className={s.vazio}>
      <h1>Esta porta não dá em lugar nenhum.</h1>
      <p>Esta página não existe ou mudou de endereço.</p>
      <Link className="botao" href="/">Voltar ao início</Link>
      <Foto id="farn-balanco" className={s.foto} sizes="100vw" legenda="Casa Farnsworth, Mies van der Rohe, Plano, 1951" />
    </section>
  );
}
