"use client";

import Link from "next/link";
import { useState } from "react";
import { marca } from "@/config/marca";
import { emReais, emTempo, servicos } from "@/config/servicos";
import { Foto } from "./Foto";
import s from "./Vitrine.module.css";

const lista = servicos.filter((x) => x.principal);

/** Lista de serviços. A foto acompanha o item sob o ponteiro ou o foco. */
export function Vitrine() {
  const [ativo, setAtivo] = useState(lista[0].id);
  return (
    <div className={s.vitrine}>
      <div className={s.fotos} aria-hidden="true">
        {lista.map((x) => (
          <div key={x.id} data-ativo={x.id === ativo || undefined}>
            <Foto id={x.foto} sizes="(max-width: 860px) 1px, 60vw" className={s.foto} decorativa />
          </div>
        ))}
      </div>
      <div>
        <ul className={s.lista}>
          {lista.map((x) => (
            <li key={x.id}>
              <Link href={`/agendar?servico=${x.id}`} data-ativo={x.id === ativo || undefined} onPointerEnter={() => setAtivo(x.id)} onFocus={() => setAtivo(x.id)}>
                <Foto id={x.foto} sizes="(max-width: 860px) 160px, 1px" className={s.mini} decorativa />
                <span className={s.nome}>{x.nome}</span>
                <span className={s.preco}>{emReais(x.preco)}</span>
                <span className={s.resumo}>{x.resumo}</span>
                <span className={s.tempo}>{emTempo(x.minutos)}</span>
              </Link>
            </li>
          ))}
        </ul>
        <div className={s.pe}>
          <Link href="/servicos" className="elo">
            Ver a lista completa
          </Link>
          <p className="nota">{marca.avisoPrecos}</p>
        </div>
      </div>
    </div>
  );
}
