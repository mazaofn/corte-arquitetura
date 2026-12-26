"use client";

import { useId, useRef, useState, type PointerEvent } from "react";
import styles from "./CasaEmCorte.module.css";

/**
 * Uma casa de estudo descrita em metros. A planta e o corte saem dos
 * mesmos dados: mover o plano (y) recalcula paredes, lajes e vidros.
 */
type Ambiente = {
  nome: string;
  x: [number, number];
  y: [number, number];
  /** Pé-direito. Ausente = espaço aberto. */
  h?: number;
};

const AMBIENTES: Ambiente[] = [
  { nome: "Estar", x: [0, 9], y: [0, 7], h: 4.4 },
  { nome: "Cozinha", x: [0, 9], y: [7, 12], h: 2.8 },
  { nome: "Entrada", x: [9, 13], y: [0, 2.5], h: 2.6 },
  { nome: "Pátio", x: [9, 13], y: [2.5, 12] },
  { nome: "Quarto", x: [13, 20], y: [0, 5], h: 3 },
  { nome: "Estúdio", x: [13, 20], y: [5, 8], h: 3.7 },
  { nome: "Suíte", x: [13, 20], y: [8, 12], h: 3 },
];

/** Vãos de vidro nas paredes transversais ao corte: posição x e trecho y. */
const VAOS: { x: number; y: [number, number] }[] = [
  { x: 0, y: [2, 5.5] },
  { x: 0, y: [8.5, 11] },
  { x: 9, y: [0.6, 1.9] },
  { x: 9, y: [3, 6.5] },
  { x: 9, y: [7.6, 11.4] },
  { x: 13, y: [0.6, 1.9] },
  { x: 13, y: [5.5, 7.5] },
  { x: 13, y: [8.6, 11.4] },
  { x: 20, y: [1, 4] },
  { x: 20, y: [9, 11] },
];

const LARGURA = 20;
const FUNDO = 12;
const PAREDE = 0.25;
const LAJE = 0.35;
const VERGA = 2.35;
const E = 40; // unidades de desenho por metro
const MARGEM = 1.2 * E;
const TOPO = 5.4 * E;

const X = (m: number) => MARGEM + m * E;
const Z = (m: number) => TOPO - m * E;
const Y = (m: number) => 0.6 * E + m * E;
const dentro = (v: number, [a, b]: [number, number]) => v >= a && v < b;

function Corte({ y }: { y: number }) {
  const cortados = AMBIENTES.filter((a) => dentro(y, a.y));
  const altura = (x: number) =>
    Math.max(
      0,
      ...cortados
        .filter((a) => a.h && (a.x[0] === x || a.x[1] === x))
        .map((a) => a.h ?? 0),
    );
  const temPatio = cortados.some((a) => a.nome === "Pátio");

  return (
    <svg
      viewBox={`0 0 ${LARGURA * E + 2 * MARGEM} ${TOPO + 1.7 * E}`}
      className={styles.desenho}
      aria-hidden="true"
    >
      {/* O que fica atrás do plano aparece em vista, com traço fino. */}
      <g className={styles.vista}>
        {AMBIENTES.filter((a) => a.h && a.y[0] > y).map((a) => (
          <rect
            key={a.nome}
            x={X(a.x[0])}
            y={Z((a.h ?? 0) + LAJE)}
            width={(a.x[1] - a.x[0]) * E}
            height={((a.h ?? 0) + LAJE) * E}
          />
        ))}
      </g>

      {temPatio ? (
        <g className={styles.arvore}>
          <path d={`M${X(11)} ${Z(0)}V${Z(2)}M${X(11)} ${Z(1.2)}l22 -34M${X(11)} ${Z(1.5)}l-20 -30`} />
          <circle cx={X(11)} cy={Z(3.1)} r={1.35 * E} />
        </g>
      ) : null}

      {/* Terreno e piso */}
      <g className={styles.massa}>
        <rect x={0} y={Z(0)} width={X(0)} height={LAJE * E} className={styles.terra} />
        <rect x={X(LARGURA)} y={Z(0)} width={MARGEM} height={LAJE * E} className={styles.terra} />
        {cortados.map((a) =>
          a.h ? (
            <g key={a.nome}>
              <rect x={X(a.x[0])} y={Z(0)} width={(a.x[1] - a.x[0]) * E} height={LAJE * E} />
              <rect
                x={X(a.x[0]) - (PAREDE * E) / 2}
                y={Z(a.h + LAJE)}
                width={(a.x[1] - a.x[0] + PAREDE) * E}
                height={LAJE * E}
              />
            </g>
          ) : (
            <rect
              key={a.nome}
              x={X(a.x[0])}
              y={Z(-0.18)}
              width={(a.x[1] - a.x[0]) * E}
              height={(LAJE - 0.18) * E}
              className={styles.terra}
            />
          ),
        )}
      </g>

      {/* Paredes: cheias onde o plano encontra massa, vidro onde há vão. */}
      {[0, 9, 13, 20].map((x) => {
        const h = altura(x);
        if (!h) return null;
        const vao = VAOS.some((v) => v.x === x && dentro(y, v.y));
        return (
          <g key={x}>
            <rect
              x={X(x) - (PAREDE * E) / 2}
              y={Z(h)}
              width={PAREDE * E}
              height={(vao ? h - VERGA : h) * E}
              className={styles.cheio}
            />
            {vao ? (
              <path
                d={`M${X(x) - 2} ${Z(VERGA)}V${Z(0)}M${X(x) + 2} ${Z(VERGA)}V${Z(0)}`}
                className={styles.vidro}
              />
            ) : null}
          </g>
        );
      })}

      {/* Escala humana: 1,70 m */}
      <g className={styles.pessoa} transform={`translate(${X(3.2)} ${Z(0)})`}>
        <circle cx="0" cy={-1.58 * E} r={0.12 * E} />
        <path d={`M-9 0L-6 ${-0.8 * E}L-9 ${-1.38 * E}H9L6 ${-0.8 * E}L9 0H3L0 ${-0.7 * E}L-3 0Z`} />
      </g>

      <g className={styles.nomes}>
        {cortados.map((a) => (
          <text key={a.nome} x={X((a.x[0] + a.x[1]) / 2)} y={Z(0) + 1.15 * E}>
            {a.nome}
          </text>
        ))}
      </g>
    </svg>
  );
}

function Planta({ y, onMover }: { y: number; onMover: (y: number) => void }) {
  const svg = useRef<SVGSVGElement>(null);
  const alto = Y(FUNDO) + 0.6 * E;

  function mover(e: PointerEvent<SVGSVGElement>) {
    const caixa = svg.current?.getBoundingClientRect();
    if (!caixa) return;
    const m = (((e.clientY - caixa.top) / caixa.height) * alto - Y(0)) / E;
    onMover(Math.min(FUNDO - 0.25, Math.max(0.25, Math.round(m * 4) / 4)));
  }

  return (
    <svg
      ref={svg}
      viewBox={`0 0 ${LARGURA * E + 2 * MARGEM} ${alto}`}
      className={`${styles.desenho} ${styles.planta}`}
      aria-hidden="true"
      onPointerDown={(e) => {
        e.currentTarget.setPointerCapture(e.pointerId);
        mover(e);
      }}
      onPointerMove={(e) => {
        if (e.currentTarget.hasPointerCapture(e.pointerId)) mover(e);
      }}
    >
      {AMBIENTES.map((a) => (
        <g key={a.nome} data-cortado={dentro(y, a.y)} className={styles.comodo}>
          <rect
            x={X(a.x[0])}
            y={Y(a.y[0])}
            width={(a.x[1] - a.x[0]) * E}
            height={(a.y[1] - a.y[0]) * E}
            data-aberto={!a.h}
          />
        </g>
      ))}
      <circle cx={X(11)} cy={Y(7)} r={1.35 * E} className={styles.copa} />
      {VAOS.map((v) => (
        <path
          key={`${v.x}-${v.y[0]}`}
          d={`M${X(v.x)} ${Y(v.y[0])}V${Y(v.y[1])}`}
          className={styles.vaoPlanta}
        />
      ))}
      <path d={`M0 ${Y(y)}H${LARGURA * E + 2 * MARGEM}`} className={styles.plano} />
      <path
        d={`M4 ${Y(y)}l14 -12v24ZM${LARGURA * E + 2 * MARGEM - 4} ${Y(y)}l-14 -12v24Z`}
        className={styles.seta}
      />
    </svg>
  );
}

export function CasaEmCorte() {
  const [y, setY] = useState(4);
  const id = useId();
  const nomes = AMBIENTES.filter((a) => dentro(y, a.y)).map((a) => a.nome);
  const lista = new Intl.ListFormat("pt-BR").format(nomes);

  return (
    <figure className={styles.estudo}>
      <Corte y={y} />
      <Planta y={y} onMover={setY} />
      <figcaption className={styles.controle}>
        <label htmlFor={id}>Mova o corte e veja a casa mudar</label>
        <input
          id={id}
          type="range"
          min={0.25}
          max={FUNDO - 0.25}
          step={0.25}
          value={y}
          aria-valuetext={`Corte a ${y.toLocaleString("pt-BR")} metros da frente: ${lista}`}
          onChange={(e) => setY(Number(e.target.value))}
        />
        <p>
          O plano atravessa <strong>{lista}</strong>. Casa de estudo, desenhada
          para esta página.
        </p>
      </figcaption>
    </figure>
  );
}
