"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { acharServico, emReais, emTempo, grupos, servicos } from "@/config/servicos";
import { dataPorExtenso, dias, horaFim, mesPorExtenso, vagas } from "@/lib/agenda";
import { canal, formatarTelefone, lerTelefone, LIMITE_OBSERVACAO, validar, type Resultado } from "@/lib/reserva";
import { Foto } from "./Foto";
import s from "./Agendamento.module.css";

const ETAPAS = ["Serviço", "Dia e horário", "Seus dados", "Revisão"];
const SEMANA = ["seg", "ter", "qua", "qui", "sex", "sáb", "dom"];
const maiuscula = (t: string) => t.charAt(0).toUpperCase() + t.slice(1);

type Erros = { servico?: string; data?: string; hora?: string; nome?: string; telefone?: string };

function observacaoInicial(q: URLSearchParams) {
  const [a, b] = [q.get("nuca") ?? "", q.get("alto") ?? ""];
  return /^[0-3]$/.test(a) && /^[1-8]$/.test(b) && Number(b) > Number(a) ? `Degradê começando na ${a} e subindo até a ${b}.` : "";
}

export function Agendamento() {
  const busca = useSearchParams();
  const [agora, setAgora] = useState(() => new Date());
  const [etapa, setEtapa] = useState(0);
  const [servicoId, setServicoId] = useState(() => acharServico(busca.get("servico"))?.id ?? "");
  const [data, setData] = useState("");
  const [hora, setHora] = useState("");
  const [nome, setNome] = useState("");
  const [telefone, setTelefone] = useState("");
  const [observacao, setObservacao] = useState(() => observacaoInicial(busca));
  const [erros, setErros] = useState<Erros>({});
  const [aviso, setAviso] = useState("");
  const [enviando, setEnviando] = useState(false);
  const [falhou, setFalhou] = useState(false);
  const [resultado, setResultado] = useState<Resultado | null>(null);
  const titulo = useRef<HTMLHeadingElement>(null);
  const caixa = useRef<HTMLFormElement>(null);
  const moveu = useRef(false);

  const servico = acharServico(servicoId);
  const minutos = servico?.minutos ?? 30;

  // O botão Voltar do navegador volta uma etapa, sem perder o que foi preenchido.
  useEffect(() => {
    const aoVoltar = (e: PopStateEvent) => {
      moveu.current = true;
      setErros({});
      setResultado(null);
      setEtapa(typeof e.state?.etapa === "number" ? e.state.etapa : 0);
    };
    window.addEventListener("popstate", aoVoltar);
    return () => window.removeEventListener("popstate", aoVoltar);
  }, []);

  // A cada etapa, o foco vai para o título dela.
  useEffect(() => {
    if (!moveu.current) return;
    titulo.current?.focus({ preventScroll: true });
    titulo.current?.scrollIntoView({ block: "start" });
  }, [etapa, resultado]);

  function irPara(n: number) {
    moveu.current = true;
    setErros({});
    setFalhou(false);
    setEtapa(n);
    window.history.pushState({ etapa: n }, "");
  }

  function focarErro(e: Erros) {
    const campo = Object.keys(e)[0];
    requestAnimationFrame(() => {
      const alvos = caixa.current?.querySelectorAll<HTMLInputElement>(`[name="${campo}"]:not(:disabled)`);
      (Array.from(alvos ?? []).find((x) => x.checked) ?? alvos?.[0])?.focus();
    });
  }

  function escolherServico(id: string) {
    setServicoId(id);
    setErros({});
    const novo = acharServico(id);
    if (!novo || !hora) return;
    const cabe = vagas(data, novo.minutos, agora).some((v) => v.hora === hora && v.livre);
    setAviso(cabe ? "" : `${novo.nome} leva ${emTempo(novo.minutos)} e não cabe às ${hora}. Escolha outro horário.`);
    if (!cabe) setHora("");
  }

  function escolherData(d: string) {
    setData(d);
    setHora("");
    setAviso("");
    setErros({});
  }

  function conferir(ate: number): [number, Erros] | null {
    if (!servico) return [0, { servico: "Escolha um serviço para continuar." }];
    if (ate >= 1) {
      if (!data) return [1, { data: "Escolha um dia para ver os horários." }];
      if (!hora) return [1, { hora: "Escolha um horário livre para continuar." }];
      if (!vagas(data, minutos, new Date()).some((v) => v.hora === hora && v.livre)) {
        setHora("");
        setAgora(new Date());
        return [1, { hora: "Esse horário acabou de passar. Escolha outro." }];
      }
    }
    if (ate >= 2) {
      const e = validar(nome, telefone);
      if (Object.keys(e).length) return [2, e];
    }
    return null;
  }

  async function avancar(e: React.FormEvent) {
    e.preventDefault();
    if (enviando) return;
    const problema = conferir(etapa);
    if (problema) {
      const [onde, lista] = problema;
      if (onde !== etapa) irPara(onde);
      setErros(lista);
      focarErro(lista);
      return;
    }
    if (etapa < 3) {
      irPara(etapa + 1);
      return;
    }
    setEnviando(true);
    setFalhou(false);
    try {
      const r = await canal.enviar({ servico: servico!, data, hora, nome: nome.trim(), telefone: formatarTelefone(lerTelefone(telefone)!), observacao: observacao.trim() });
      moveu.current = true;
      setResultado(r);
    } catch {
      setFalhou(true);
    } finally {
      setEnviando(false);
    }
  }

  function recomecar() {
    setAgora(new Date());
    setServicoId("");
    setData("");
    setHora("");
    setNome("");
    setTelefone("");
    setObservacao("");
    setAviso("");
    setResultado(null);
    irPara(0);
  }

  const erro = (campo: keyof Erros) =>
    erros[campo] && (
      <p id={`erro-${campo}`} className={s.erro} role="alert">
        {erros[campo]}
      </p>
    );

  if (resultado && servico) {
    const demonstracao = resultado.tipo === "demonstracao";
    return (
      <section className={s.fim} aria-labelledby="t-etapa">
        <div>
          <h2 id="t-etapa" ref={titulo} tabIndex={-1}>
            {demonstracao ? "Demonstração concluída. Nenhum horário foi reservado." : "Pedido enviado."}
          </h2>
          <p>
            {demonstracao
              ? "Seus dados não saíram deste navegador. Em uma barbearia de verdade, a mensagem abaixo chegaria agora à equipe, que confirmaria o horário com você."
              : "A barbearia vai confirmar o horário com você."}
          </p>
          {resultado.tipo === "demonstracao" && (
            <figure className={s.mensagem}>
              <figcaption>Mensagem que a barbearia receberia</figcaption>
              <blockquote>{resultado.mensagem}</blockquote>
            </figure>
          )}
          <div className={s.acoes}>
            <button type="button" className="botao" onClick={recomecar}>
              Testar de novo
            </button>
            <Link href="/" className="elo">
              Voltar ao início
            </Link>
          </div>
        </div>
        <Foto id="barbeiro-atento" sizes="(max-width: 860px) 100vw, 40vw" className={s.fimFoto} />
      </section>
    );
  }

  const calendario = dias(minutos, agora);
  const vazios = (calendario[0].semana + 6) % 7;
  const horarios = data ? vagas(data, minutos, agora) : [];
  const primeiroMes = mesPorExtenso(calendario[0].data);
  const ultimoMes = mesPorExtenso(calendario[calendario.length - 1].data);

  return (
    <div className={s.agenda}>
      <form ref={caixa} className={s.caixa} onSubmit={avancar} noValidate>
        <ol className={s.etapas} aria-label="Etapas">
          {ETAPAS.map((t, i) => (
            <li key={t} aria-current={i === etapa ? "step" : undefined} data-feita={i < etapa || undefined}>
              {i < etapa && !enviando ? (
                <button type="button" onClick={() => irPara(i)} aria-label={`Voltar para ${t}`}>
                  {t}
                </button>
              ) : (
                <span>{t}</span>
              )}
            </li>
          ))}
        </ol>

        {etapa === 0 && (
          <fieldset className={s.grupo} aria-describedby={erros.servico ? "erro-servico" : undefined}>
            <legend>
              <h2 id="t-etapa" ref={titulo} tabIndex={-1}>
                Qual serviço?
              </h2>
            </legend>
            {erro("servico")}
            {grupos.map((g) => (
              <div key={g} className={s.familia}>
                <h3>{g}</h3>
                {servicos
                  .filter((x) => x.grupo === g)
                  .map((x) => (
                    <label key={x.id} className={s.servico}>
                      <input type="radio" name="servico" value={x.id} checked={servicoId === x.id} onChange={() => escolherServico(x.id)} />
                      <span className={s.marca} aria-hidden="true" />
                      <span className={s.nome}>{x.nome}</span>
                      <span className={s.tempo}>{emTempo(x.minutos)}</span>
                      <span className={s.preco}>{emReais(x.preco)}</span>
                    </label>
                  ))}
              </div>
            ))}
          </fieldset>
        )}

        {etapa === 1 && (
          <>
            <h2 id="t-etapa" ref={titulo} tabIndex={-1}>
              Que dia fica bom?
            </h2>
            {aviso && (
              <p className={s.aviso} role="status">
                {aviso}
              </p>
            )}
            <fieldset className={s.grupo} aria-describedby={erros.data ? "erro-data" : undefined}>
              <legend className={s.mes}>{maiuscula(primeiroMes === ultimoMes ? primeiroMes : `${primeiroMes} e ${ultimoMes}`)}</legend>
              {erro("data")}
              <div className={s.calendario}>
                {SEMANA.map((d) => (
                  <span key={d} className={s.semana} aria-hidden="true">
                    {d}
                  </span>
                ))}
                {Array.from({ length: vazios }, (_, i) => (
                  <span key={i} aria-hidden="true" />
                ))}
                {calendario.map((d) => (
                  <label key={d.data} className={s.dia}>
                    <input
                      type="radio"
                      name="data"
                      value={d.data}
                      checked={data === d.data}
                      disabled={!d.aberto}
                      onChange={() => escolherData(d.data)}
                      aria-label={`${dataPorExtenso(d.data)}${d.aberto ? "" : ", sem horários"}`}
                    />
                    <span aria-hidden="true">{d.dia}</span>
                  </label>
                ))}
              </div>
              <p className="nota">Dias riscados estão fechados ou sem vaga para {servico ? emTempo(servico.minutos) : "este serviço"}.</p>
            </fieldset>
            {data && (
              <fieldset className={s.grupo} aria-describedby={erros.hora ? "erro-hora" : undefined}>
                <legend>
                  <h3 aria-live="polite">Horários de {dataPorExtenso(data)}</h3>
                </legend>
                {erro("hora")}
                <div className={s.horas}>
                  {horarios.map((v) => (
                    <label key={v.hora} className={s.hora}>
                      <input
                        type="radio"
                        name="hora"
                        value={v.hora}
                        checked={hora === v.hora}
                        disabled={!v.livre}
                        aria-label={v.livre ? v.hora : `${v.hora}, indisponível`}
                        onChange={() => {
                          setHora(v.hora);
                          setAviso("");
                          setErros({});
                        }}
                      />
                      <span aria-hidden="true">{v.hora}</span>
                    </label>
                  ))}
                </div>
                <p className="nota">Disponibilidade inventada para a demonstração.</p>
              </fieldset>
            )}
          </>
        )}

        {etapa === 2 && (
          <>
            <h2 id="t-etapa" ref={titulo} tabIndex={-1}>
              Para quem é o horário?
            </h2>
            <div className={s.campo}>
              <label htmlFor="nome">Nome</label>
              <input
                id="nome"
                name="nome"
                autoComplete="name"
                maxLength={80}
                required
                value={nome}
                aria-invalid={!!erros.nome}
                aria-describedby={erros.nome ? "erro-nome" : undefined}
                onChange={(e) => {
                  setNome(e.target.value);
                  setErros((x) => ({ ...x, nome: undefined }));
                }}
              />
              {erro("nome")}
            </div>
            <div className={s.campo}>
              <label htmlFor="telefone">WhatsApp com DDD</label>
              <input
                id="telefone"
                name="telefone"
                type="tel"
                inputMode="tel"
                autoComplete="tel-national"
                maxLength={20}
                required
                value={telefone}
                aria-invalid={!!erros.telefone}
                aria-describedby={erros.telefone ? "erro-telefone" : "dica-telefone"}
                onChange={(e) => {
                  setTelefone(e.target.value);
                  setErros((x) => ({ ...x, telefone: undefined }));
                }}
                onBlur={() => {
                  const d = lerTelefone(telefone);
                  if (d) setTelefone(formatarTelefone(d));
                }}
              />
              {erro("telefone") || (
                <p id="dica-telefone" className="nota">
                  Pode ser um número fictício.
                </p>
              )}
            </div>
            <div className={s.campo}>
              <label htmlFor="observacao">Observação, se quiser</label>
              <textarea id="observacao" name="observacao" rows={3} maxLength={LIMITE_OBSERVACAO} value={observacao} aria-describedby="dica-observacao" onChange={(e) => setObservacao(e.target.value)} />
              <p id="dica-observacao" className="nota">
                {observacao.length} de {LIMITE_OBSERVACAO} caracteres
              </p>
            </div>
            <p className={s.privado}>O que você digitar fica só nesta página. Nada é enviado nem guardado.</p>
          </>
        )}

        {etapa === 3 && servico && (
          <>
            <h2 id="t-etapa" ref={titulo} tabIndex={-1}>
              Está tudo certo?
            </h2>
            <dl className={s.revisao}>
              {[
                { t: "Serviço", v: `${servico.nome}, ${emTempo(servico.minutos)}`, e: 0 },
                { t: "Dia e horário", v: `${maiuscula(dataPorExtenso(data))}, das ${hora} às ${horaFim(hora, servico.minutos)}`, e: 1 },
                { t: "Nome", v: nome, e: 2 },
                { t: "WhatsApp", v: telefone, e: 2 },
                { t: "Observação", v: observacao.trim() || "Nenhuma", e: 2 },
              ].map((l) => (
                <div key={l.t}>
                  <dt>{l.t}</dt>
                  <dd>{l.v}</dd>
                  <dd>
                    <button type="button" onClick={() => irPara(l.e)} disabled={enviando} aria-label={`Alterar ${l.t.toLowerCase()}`}>
                      Alterar
                    </button>
                  </dd>
                </div>
              ))}
            </dl>
            <p className={s.privado}>Ao concluir, nenhum horário é reservado e nenhuma mensagem é enviada.</p>
            {falhou && (
              <p className={s.erro} role="alert">
                Não foi possível concluir. Tente de novo.
              </p>
            )}
          </>
        )}

        <div className={s.acoes}>
          <button type="submit" className="botao" aria-disabled={enviando}>
            {enviando && <span className={s.giro} aria-hidden="true" />}
            {etapa < 3 ? "Continuar" : enviando ? "Concluindo…" : "Concluir demonstração"}
          </button>
          {etapa > 0 && !enviando && (
            <button type="button" className={s.voltar} onClick={() => irPara(etapa - 1)}>
              Voltar
            </button>
          )}
          <span className={s.vivo} role="status">
            {enviando ? "Concluindo a demonstração" : ""}
          </span>
        </div>
      </form>

      <aside className={s.resumo} data-vazio={!servico || undefined} aria-label="Resumo do horário">
        <Foto id={servico?.foto ?? "ferramentas-laranja"} sizes="(max-width: 1000px) 1px, 30vw" className={s.resumoFoto} decorativa />
        <div>
          <p className={s.resumoNome}>{servico?.nome ?? "Nenhum serviço escolhido"}</p>
          {servico && (
            <p>
              {emTempo(servico.minutos)}, {emReais(servico.preco)}
            </p>
          )}
          {data && (
            <p>
              {maiuscula(dataPorExtenso(data))}
              {hora && `, ${hora}`}
            </p>
          )}
          <p className="nota">Valores ilustrativos</p>
        </div>
      </aside>
    </div>
  );
}
