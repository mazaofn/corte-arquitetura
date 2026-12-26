import Link from "next/link";
import { quadro } from "@/config/agenda";
import { marca, menu } from "@/config/marca";
import { Logo } from "./Logo";
import s from "./Rodape.module.css";

export function Rodape() {
  return (
    <footer className={s.rodape}>
      <div className={s.marca}>
        <Link href="/" aria-label={`${marca.nome}, página inicial`}>
          <Logo />
        </Link>
        <p>{marca.frase}</p>
      </div>
      <nav aria-label="Rodapé">
        <h2>Páginas</h2>
        <ul>
          {[...menu, { href: "/agendar", rotulo: "Agendar horário" }, { href: "/creditos", rotulo: "Créditos das fotos" }].map((m) => (
            <li key={m.href}>
              <Link href={m.href}>{m.rotulo}</Link>
            </li>
          ))}
        </ul>
      </nav>
      <div>
        <h2>Horários ilustrativos</h2>
        <dl>
          {quadro.map((q) => (
            <div key={q.dias}>
              <dt>{q.dias}</dt>
              <dd>{q.horas}</dd>
            </div>
          ))}
        </dl>
      </div>
      <div className={s.aviso}>
        <h2>Sobre este site</h2>
        <p>
          A Nuca não existe. É um projeto conceitual da <a href={marca.estudio.url}>{marca.estudio.nome}</a> para mostrar como uma barbearia pode se
          apresentar e receber pedidos de horário. Preços, horários e vagas são demonstrativos, e as pessoas nas fotos não fazem parte da marca.
        </p>
      </div>
    </footer>
  );
}
