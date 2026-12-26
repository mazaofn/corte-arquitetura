import Image from "next/image";
import Link from "next/link";
import { Foto } from "@/components/Foto";
import { Logo } from "@/components/Logo";
import { MontarDegrade } from "@/components/MontarDegrade";
import { Perguntas } from "@/components/Perguntas";
import { Vitrine } from "@/components/Vitrine";
import { quadro } from "@/config/agenda";
import { marca } from "@/config/marca";
import s from "./page.module.css";

export const metadata = { alternates: { canonical: "/" }, openGraph: { url: "/", images: [marca.imagem] } };

const sessao = [
  { t: "Primeiro, a conversa", d: "Você conta como usa o cabelo no dia a dia e o que incomoda nele. A altura e os pentes são combinados antes de ligar a máquina." },
  { t: "Depois, o corte", d: "Lavagem, corte e contorno na navalha. O tempo é só seu: ninguém é encaixado no meio do seu horário." },
  { t: "No fim, o espelho", d: "O espelho de mão vai atrás da sua cabeça. Você olha a nuca com calma e pede o ajuste que quiser." },
];

export default function Inicio() {
  return (
    <>
      <section className={s.hero}>
        <Logo tamanho="grande" className={s.nome} />
        <Image className={s.pessoa} src="/fotos/nuca-recorte.webp" alt="Pessoa de costas, com o cabelo curto e a nuca aparada" width={1597} height={1542} sizes="(max-width: 900px) 108vw, 50vw" preload />
        <div className={s.proposta}>
          <h1>
            Corte <span>bem-feito</span> até na nuca.
          </h1>
          <p>Cabelo e barba com hora marcada. Você só levanta da cadeira depois de conferir a nuca no espelho.</p>
          <div className={s.acoes}>
            <Link href="/agendar" className={`botao ${s.principal}`}>
              Agendar horário
            </Link>
            <a href="#servicos" className="elo">
              Ver serviços e preços
            </a>
          </div>
        </div>
        <p className={s.selo}>{marca.aviso}</p>
      </section>

      <section id="servicos" className={s.servicos} aria-labelledby="t-servicos">
        <h2 id="t-servicos">O que vamos fazer hoje?</h2>
        <Vitrine />
      </section>

      <section className={s.sessao} aria-labelledby="t-sessao">
        <Foto id="corte-tesoura" sizes="(max-width: 860px) 100vw, 45vw" className={s.sessaoFoto} />
        <div>
          <h2 id="t-sessao">Uma pessoa por vez, do começo ao fim.</h2>
          <ol>
            {sessao.map((x) => (
              <li key={x.t}>
                <h3>{x.t}</h3>
                <p>{x.d}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <MontarDegrade />

      <section className={s.casa} aria-labelledby="t-casa">
        <Foto id="salao-espelhos" sizes="100vw" className={s.casaFoto} />
        <div className={s.casaTexto}>
          <h2 id="t-casa">Luz clara, espelho grande e nenhuma pressa.</h2>
          <p>Dá para ver o corte de verdade, porque a luz não esconde nada. Música baixa, café passado e conversa só se você quiser.</p>
          <Link href="/casa" className="elo">
            Conhecer a casa
          </Link>
        </div>
      </section>

      <section className={s.costas} aria-labelledby="t-costas">
        <div className={s.costasTopo}>
          <h2 id="t-costas">O lado que todo mundo vê, menos você.</h2>
          <Link href="/galeria" className="elo">
            Abrir a galeria
          </Link>
        </div>
        <div className={s.fila} tabIndex={0} role="group" aria-label="Fotos de cortes vistos de trás">
          <Foto id="nuca-tatuada" sizes="(max-width: 760px) 66vw, 24vw" />
          <Foto id="nuca-raspada" sizes="(max-width: 760px) 66vw, 24vw" />
          <Foto id="nuca-loira" sizes="(max-width: 760px) 66vw, 24vw" />
          <Foto id="degrade-topete" sizes="(max-width: 760px) 66vw, 24vw" />
        </div>
        <p className="nota">Fotos ilustrativas de bancos de imagem. As pessoas não são clientes nem equipe da Nuca.</p>
      </section>

      <section className={s.perguntas} aria-labelledby="t-perguntas">
        <div>
          <h2 id="t-perguntas">Antes de marcar</h2>
          <Link href="/contato#perguntas" className="elo">
            Ver todas as perguntas
          </Link>
        </div>
        <Perguntas resumo />
      </section>

      <section className={s.fim} aria-labelledby="t-fim">
        <div>
          <h2 id="t-fim">Sua cadeira está livre quando?</h2>
          <dl>
            {quadro.map((q) => (
              <div key={q.dias}>
                <dt>{q.dias}</dt>
                <dd>{q.horas}</dd>
              </div>
            ))}
          </dl>
          <Link href="/agendar" className="botao">
            Agendar horário
          </Link>
          <p className="nota">Horários ilustrativos. O agendamento é uma demonstração.</p>
        </div>
        <Foto id="nuca-azul" sizes="(max-width: 860px) 100vw, 60vw" className={s.fimFoto} />
      </section>
    </>
  );
}
