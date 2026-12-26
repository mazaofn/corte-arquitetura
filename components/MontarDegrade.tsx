"use client";

import Link from "next/link";
import { useState } from "react";
import { Foto } from "./Foto";
import s from "./MontarDegrade.module.css";

/** Medidas usuais dos pentes de máquina, em milímetros. Variam um pouco entre fabricantes. */
const PENTES = [0.5, 3, 6, 10, 13, 16, 19, 22, 25];
const NUCA = [0, 1, 2, 3];
const ALTO = [1, 2, 3, 4, 5, 6, 7, 8];
const FIOS = 56;

const medida = (n: number) => (n === 0 ? "sem pente, quase pele" : `${PENTES[n]} mm`);

export function MontarDegrade() {
  const [nuca, setNuca] = useState(0);
  const [alto, setAlto] = useState(4);
  const mudarNuca = (n: number) => {
    setNuca(n);
    if (alto <= n) setAlto(n + 1);
  };
  const pedido = `Degradê começando na ${nuca} e subindo até a ${alto}.`;

  const grupo = (titulo: string, nome: string, opcoes: number[], valor: number, mudar: (n: number) => void) => (
    <fieldset>
      <legend>{titulo}</legend>
      <div className={s.opcoes}>
        {opcoes.map((n) => (
          <label key={n}>
            <input type="radio" name={nome} value={n} checked={valor === n} disabled={nome === "alto" && n <= nuca} onChange={() => mudar(n)} />
            <span>{n}</span>
          </label>
        ))}
      </div>
      <p>{medida(valor)}</p>
    </fieldset>
  );

  return (
    <section className={s.secao} aria-labelledby="t-degrade">
      <div className={s.texto}>
        <h2 id="t-degrade">Monte o degradê e chegue sabendo o que pedir.</h2>
        <p>O número é o pente da máquina: quanto maior, mais cabelo fica. Escolha onde começa e até onde sobe.</p>
        <div className={s.controles}>
          {grupo("Na nuca", "nuca", NUCA, nuca, mudarNuca)}
          {grupo("No alto da lateral", "alto", ALTO, alto, setAlto)}
        </div>
      </div>
      <div className={s.lado}>
        <div className={s.fios} aria-hidden="true">
          {Array.from({ length: FIOS }, (_, i) => {
            const t = i / (FIOS - 1);
            const suave = t * t * (3 - 2 * t);
            const mm = PENTES[nuca] + (PENTES[alto] - PENTES[nuca]) * suave;
            return <i key={i} style={{ transform: `scaleY(${(mm / 25).toFixed(4)})` }} />;
          })}
        </div>
        <div className={s.pontas} aria-hidden="true">
          <span>nuca</span>
          <span>alto da lateral</span>
        </div>
        <div className={s.pedido}>
          <p aria-live="polite">
            <span>Peça assim:</span> {pedido}
          </p>
          <Link href={`/agendar?servico=degrade&nuca=${nuca}&alto=${alto}`} className="botao escuro">
            Agendar com esse pedido
          </Link>
        </div>
      </div>
      <Foto id="ferramentas-laranja" sizes="(max-width: 860px) 100vw, 50vw" className={s.foto} />
    </section>
  );
}
