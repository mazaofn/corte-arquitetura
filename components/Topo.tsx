"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { site } from "@/lib/site";
import { Marca } from "./Marca";
import s from "./Topo.module.css";

const itens = [
  { href: "/#casas", rotulo: "Casas", raiz: "/casas" },
  { href: "/escritorio", rotulo: "Escritório", raiz: "/escritorio" },
  { href: "/contato", rotulo: "Contato", raiz: "/contato" },
];

export function Topo() {
  const rota = usePathname();
  return (
    <header className={s.topo}>
      <Link href="/" className={s.marca} aria-label="CORTE Arquitetura, página inicial" translate="no">
        <Marca />
      </Link>
      <p className={s.aviso}>{site.aviso}</p>
      <nav className={s.nav} aria-label="Principal">
        {itens.map((i) => (
          <Link key={i.href} href={i.href} aria-current={rota.startsWith(i.raiz) ? "page" : undefined}>
            {i.rotulo}
          </Link>
        ))}
      </nav>
    </header>
  );
}
