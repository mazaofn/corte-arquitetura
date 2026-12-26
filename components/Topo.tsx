"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useRef } from "react";
import { marca, menu } from "@/config/marca";
import { Logo } from "./Logo";
import s from "./Topo.module.css";

export function Topo() {
  const rota = usePathname();
  const painel = useRef<HTMLDialogElement>(null);
  const fechar = () => painel.current?.close();
  const atual = (href: string) => (rota === href ? "page" : undefined);

  return (
    <header className={s.topo}>
      <Link href="/" className={s.logo} aria-label={`${marca.nome}, página inicial`}>
        <Logo />
      </Link>
      <nav className={s.nav} aria-label="Principal">
        {menu.map((m) => (
          <Link key={m.href} href={m.href} aria-current={atual(m.href)}>
            {m.rotulo}
          </Link>
        ))}
      </nav>
      <Link href="/agendar" className={`botao ${s.agendar}`} aria-current={atual("/agendar")}>
        Agendar
      </Link>
      <button type="button" className={s.abrir} aria-haspopup="dialog" onClick={() => painel.current?.showModal()}>
        Menu
      </button>
      <dialog ref={painel} className={s.painel} aria-label="Menu">
        <div className={s.barra}>
          <Link href="/" className={s.logo} aria-label={`${marca.nome}, página inicial`} onClick={fechar}>
            <Logo />
          </Link>
          <button type="button" className={s.fechar} onClick={fechar}>
            Fechar
          </button>
        </div>
        <nav aria-label="Menu">
          {menu.map((m) => (
            <Link key={m.href} href={m.href} aria-current={atual(m.href)} onClick={fechar}>
              {m.rotulo}
            </Link>
          ))}
        </nav>
        <Link href="/agendar" className="botao" onClick={fechar}>
          Agendar horário
        </Link>
        <p>{marca.aviso}</p>
      </dialog>
    </header>
  );
}
