"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import { fotos, type FotoId } from "@/lib/fotos";
import s from "./Galeria.module.css";

const temas = {
  Nucas: ["nuca-tatuada", "nuca-azul", "nuca-raspada", "nuca-loira", "nuca-abertura"],
  Cortes: ["degrade-textura", "corte-maquina", "degrade-topete", "corte-cacheado", "corte-degrade", "corte-tesoura", "acabamento-testa", "acabamento-navalha"],
  Barba: ["barba-tesoura", "barba-creme"],
  Ofício: ["cadeira-ladrilho", "ferramentas-laranja", "maquinas-gancho", "salao-espelhos", "bancada-janela", "cadeira-vermelha", "barbeiro-atento"],
} satisfies Record<string, FotoId[]>;

type Tema = keyof typeof temas;
const ordem: FotoId[] = [
  "nuca-tatuada", "ferramentas-laranja", "nuca-raspada", "degrade-textura", "barba-tesoura", "cadeira-ladrilho", "nuca-azul", "corte-cacheado", "nuca-loira", "corte-maquina", "maquinas-gancho",
  "degrade-topete", "acabamento-testa", "salao-espelhos", "barba-creme", "corte-degrade", "corte-tesoura", "cadeira-vermelha", "nuca-abertura", "acabamento-navalha", "bancada-janela", "barbeiro-atento",
];

export function Galeria() {
  const [tema, setTema] = useState<Tema | null>(null);
  const [aberta, setAberta] = useState<FotoId>(ordem[0]);
  const janela = useRef<HTMLDialogElement>(null);
  const lista = tema ? ordem.filter((id) => (temas[tema] as FotoId[]).includes(id)) : ordem;
  const f = fotos[aberta];
  const passar = (n: number) => setAberta(lista[(lista.indexOf(aberta) + n + lista.length) % lista.length]);

  return (
    <div className={s.galeria}>
      <div className={s.filtros} role="group" aria-label="Filtrar fotos">
        {[null, ...(Object.keys(temas) as Tema[])].map((t) => (
          <button key={t ?? "todas"} type="button" aria-pressed={tema === t} onClick={() => setTema(t)}>
            {t ?? "Todas"}
          </button>
        ))}
        <span role="status">{lista.length} fotos</span>
      </div>
      <ul className={s.mural}>
        {lista.map((id, i) => (
          <li key={id}>
            <button
              type="button"
              aria-label={`Ampliar: ${fotos[id].alt}`}
              onClick={() => {
                setAberta(id);
                janela.current?.showModal();
              }}
            >
              <Image src={fotos[id].src} alt="" width={fotos[id].w} height={fotos[id].h} sizes="(max-width: 600px) 50vw, (max-width: 1000px) 33vw, 25vw" preload={i < 2} />
            </button>
          </li>
        ))}
      </ul>
      <dialog
        ref={janela}
        className={s.janela}
        aria-label="Foto ampliada"
        onKeyDown={(e) => {
          if (e.key === "ArrowRight") passar(1);
          if (e.key === "ArrowLeft") passar(-1);
        }}
        onClick={(e) => e.target === e.currentTarget && e.currentTarget.close()}
      >
        <figure>
          <Image key={aberta} src={f.src} alt={f.alt} width={f.w} height={f.h} sizes="95vw" loading="lazy" />
          <figcaption>
            <p aria-live="polite">{f.alt}.</p>
            <p>
              Foto de <a href={f.pagina}>{f.autor}</a>, na Unsplash
            </p>
          </figcaption>
        </figure>
        <div className={s.botoes}>
          <button type="button" onClick={() => passar(-1)}>
            Anterior
          </button>
          <button type="button" onClick={() => passar(1)}>
            Próxima
          </button>
          <button type="button" autoFocus onClick={() => janela.current?.close()}>
            Fechar
          </button>
        </div>
      </dialog>
    </div>
  );
}
