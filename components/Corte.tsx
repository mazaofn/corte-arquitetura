"use client";

import Image from "next/image";
import { useId, useRef, useState, type CSSProperties, type PointerEvent, type ReactNode } from "react";
import type { Foto } from "@/lib/fotos";
import s from "./Corte.module.css";

type Props = {
  fora: Foto;
  dentro: Foto;
  nome: string;
  lados?: [string, string];
  creditos: ReactNode;
  children: ReactNode;
};

/**
 * A mesma casa fotografada por fora e por dentro, separadas por uma parede
 * rosa que anda com o mouse, o toque ou o teclado.
 */
export function Corte({ fora, dentro, nome, lados = ["Fora", "Dentro"], creditos, children }: Props) {
  const id = useId();
  const arrasto = useRef<{ x: number; v: number } | null>(null);
  const [valor, setValor] = useState(50);
  const [mexeu, setMexeu] = useState(false);

  const mover = (v: number) => {
    setMexeu(true);
    setValor(Math.round(Math.max(0, Math.min(100, v))));
  };
  const baixar = (e: PointerEvent<HTMLDivElement>) => {
    if (e.button !== 0) return;
    arrasto.current = { x: e.clientX, v: valor };
    e.currentTarget.setPointerCapture(e.pointerId);
  };
  const arrastar = (e: PointerEvent<HTMLDivElement>) => {
    const a = arrasto.current;
    if (!a) return;
    const d = e.clientX - a.x;
    if (Math.abs(d) > 4) mover(a.v + (d / e.currentTarget.clientWidth) * 100);
  };
  const soltar = () => {
    arrasto.current = null;
  };

  return (
    <section className={s.corte} style={{ "--p": `${valor}%` } as CSSProperties} data-mexeu={mexeu || undefined} aria-labelledby="titulo">
      <div className={s.palco} onPointerDown={baixar} onPointerMove={arrastar} onPointerUp={soltar} onPointerCancel={soltar}>
        <Image src={fora.src} alt={fora.alt} fill sizes="(max-width: 62rem) 175vw, 100vw" quality={85} preload draggable={false} style={{ objectPosition: fora.foco }} />
        <div className={s.dentro}>
          <Image src={dentro.src} alt={dentro.alt} fill sizes="(max-width: 62rem) 175vw, 100vw" quality={85} preload draggable={false} style={{ objectPosition: dentro.foco }} />
        </div>
        <div className={s.parede} aria-hidden="true" />
      </div>
      <div className={s.pe}>
        <div className={s.texto}>{children}</div>
        <div className={s.controle}>
          <label htmlFor={id}>Mova a parede da {nome}</label>
          <input
            id={id}
            type="range"
            min={0}
            max={100}
            step={1}
            value={valor}
            aria-valuetext={`${lados[1]}: ${valor}%. ${lados[0]}: ${100 - valor}%`}
            onChange={(e) => mover(Number(e.target.value))}
          />
          <p className={s.estados} aria-hidden="true">
            <span>{lados[0]}</span>
            <span>{lados[1]}</span>
          </p>
          <p className={s.creditos}>{creditos}</p>
        </div>
      </div>
    </section>
  );
}
