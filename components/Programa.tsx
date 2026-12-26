"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import { fotos, type FotoId } from "@/lib/fotos";
import s from "./Programa.module.css";

type Opcao = { rotulo: string; frase: string; foto: FotoId; obra: string };

const terrenos = {
  plano: { rotulo: "Plano", frase: "um terreno plano", foto: "farn-terraco", obra: "Casa Farnsworth, Mies van der Rohe" },
  encosta: { rotulo: "Em encosta", frase: "um terreno em encosta", foto: "vidro-lado", obra: "Casa de Vidro, Lina Bo Bardi" },
  agua: { rotulo: "Com água", frase: "um terreno com água", foto: "arroio-arco", obra: "Casa sobre o Arroio, Amancio Williams" },
  rua: { rotulo: "De frente para a rua", frase: "um lote de frente para a rua", foto: "pet-durbin", obra: "Casa Durbin, Guy Peterson" },
} satisfies Record<string, Opcao>;

const materias = {
  pedra: { rotulo: "Pedra", frase: "pedra aparente", foto: "cascata-canto", obra: "Casa da Cascata, Frank Lloyd Wright" },
  madeira: { rotulo: "Madeira", frase: "madeira por dentro", foto: "farn-nucleo", obra: "Casa Farnsworth, Mies van der Rohe" },
  vidro: { rotulo: "Vidro e aço", frase: "vidro e aço", foto: "stahl-beiral", obra: "Casa Stahl, Pierre Koenig" },
  concreto: { rotulo: "Concreto", frase: "concreto aparente", foto: "arroio-baixo", obra: "Casa sobre o Arroio, Amancio Williams" },
} satisfies Record<string, Opcao>;

const pisosOp = { um: "Um", dois: "Dois", tres: "Três" } as const;
const pisosFrase = { um: "um piso", dois: "dois pisos", tres: "três pisos" } as const;

type Terreno = keyof typeof terrenos;
type Materia = keyof typeof materias;
type Pisos = keyof typeof pisosOp;

function Quadro({ opcoes, valor, ansiosa }: { opcoes: Record<string, Opcao>; valor: string; ansiosa?: boolean }) {
  const f = fotos[opcoes[valor].foto];
  return (
    <figure className={s.quadro}>
      {Object.entries(opcoes).map(([k, o]) => {
        const x = fotos[o.foto];
        const ativa = k === valor;
        return <Image key={k} src={x.src} alt={ativa ? x.alt : ""} aria-hidden={!ativa} data-ativa={ativa || undefined} fill sizes="(max-width: 48rem) 100vw, 50vw" preload={ansiosa && ativa} style={{ objectPosition: x.foco }} />;
      })}
      <figcaption>
        {opcoes[valor].obra}. Foto: <a href={f.pagina} translate="no">{f.autor}</a>,{" "}
        {f.licencaUrl ? <a href={f.licencaUrl}>{f.licenca}</a> : f.licenca}
      </figcaption>
    </figure>
  );
}

function Grupo<T extends string>({ nome, legenda, opcoes, valor, mudar }: { nome: string; legenda: string; opcoes: [T, string][]; valor: T; mudar: (v: T) => void }) {
  return (
    <fieldset className={s.grupo}>
      <legend>{legenda}</legend>
      <div>
        {opcoes.map(([k, rotulo]) => (
          <label key={k}>
            <input type="radio" name={nome} value={k} checked={valor === k} onChange={() => mudar(k)} />
            <span>{rotulo}</span>
          </label>
        ))}
      </div>
    </fieldset>
  );
}

const pares = <T extends string>(o: Record<T, { rotulo: string }>) => (Object.entries(o) as [T, { rotulo: string }][]).map(([k, v]): [T, string] => [k, v.rotulo]);

export function Programa() {
  const [terreno, setTerreno] = useState<Terreno>("encosta");
  const [materia, setMateria] = useState<Materia>("pedra");
  const [pisos, setPisos] = useState<Pisos>("dois");
  const [falta, setFalta] = useState("");
  const [estado, setEstado] = useState<"" | "ok" | "erro">("");
  const carta = useRef<HTMLParagraphElement>(null);

  const extra = falta.trim().replace(/[.\s]+$/, "");
  const texto = `Olá, CORTE. Tenho ${terrenos[terreno].frase} e penso em uma casa de ${pisosFrase[pisos]}, com ${materias[materia].frase}.${extra ? ` O que não pode faltar: ${extra}.` : ""} Podemos conversar?`;

  const usar = <T,>(f: (v: T) => void) => (v: T) => {
    f(v);
    setEstado("");
  };

  const copiar = async () => {
    try {
      await navigator.clipboard.writeText(texto);
      setEstado("ok");
    } catch {
      setEstado("erro");
      const r = document.createRange();
      if (carta.current) {
        r.selectNodeContents(carta.current);
        const sel = window.getSelection();
        sel?.removeAllRanges();
        sel?.addRange(r);
      }
    }
  };

  return (
    <div className={s.programa}>
      <div className={s.quadros}>
        <Quadro opcoes={terrenos} valor={terreno} ansiosa />
        <Quadro opcoes={materias} valor={materia} />
      </div>
      <div className={s.escolhas}>
        <Grupo nome="terreno" legenda="Como é o terreno?" opcoes={pares(terrenos)} valor={terreno} mudar={usar(setTerreno)} />
        <Grupo nome="materia" legenda="Que matéria atrai você?" opcoes={pares(materias)} valor={materia} mudar={usar(setMateria)} />
        <Grupo nome="pisos" legenda="Quantos pisos?" opcoes={Object.entries(pisosOp) as [Pisos, string][]} valor={pisos} mudar={usar(setPisos)} />
        <div className={s.campo}>
          <label htmlFor="falta">O que não pode faltar? (opcional)</label>
          <input id="falta" name="falta" type="text" maxLength={140} autoComplete="off" placeholder="Uma mesa para dez pessoas…" value={falta} onChange={(e) => usar(setFalta)(e.target.value)} />
        </div>
      </div>
      <div className={s.mensagem}>
        <p ref={carta} className={s.carta}>{texto}</p>
        <div className={s.acao}>
          <button type="button" className="botao" onClick={copiar}>Copiar mensagem</button>
          <p role="status">
            {estado === "ok" && "Mensagem copiada."}
            {estado === "erro" && "O navegador bloqueou a cópia. O texto está selecionado: use Ctrl+C."}
          </p>
          <p className={s.nota}>A CORTE é fictícia e não recebe mensagens. Nada do que você escreve sai desta página.</p>
        </div>
      </div>
    </div>
  );
}
