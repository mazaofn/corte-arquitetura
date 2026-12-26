import { emReais, emTempo, type Servico } from "@/config/servicos";
import { dataPorExtenso } from "@/lib/agenda";

export type Pedido = { servico: Servico; data: string; hora: string; nome: string; telefone: string; observacao: string };

export type Resultado = { tipo: "demonstracao"; mensagem: string } | { tipo: "enviado"; protocolo?: string };

/**
 * Ponto único de integração. O formulário só conhece esta interface.
 * Para operar de verdade, crie outro canal (WhatsApp, sistema de agenda ou API)
 * e troque a exportação `canal`. A tela final muda sozinha pelo `tipo`.
 */
export interface CanalDeReserva {
  enviar(pedido: Pedido): Promise<Resultado>;
}

export function mensagemDoPedido(p: Pedido) {
  return [
    "Olá! Quero marcar um horário.",
    `Serviço: ${p.servico.nome} (${emTempo(p.servico.minutos)}, ${emReais(p.servico.preco)})`,
    `Dia: ${dataPorExtenso(p.data)}, às ${p.hora}`,
    `Nome: ${p.nome}`,
    `WhatsApp: ${p.telefone}`,
    p.observacao && `Observação: ${p.observacao}`,
  ]
    .filter(Boolean)
    .join("\n");
}

/** Não envia, não grava e não reserva nada. A espera existe só para mostrar o estado de carregamento. */
const canalDeDemonstracao: CanalDeReserva = {
  async enviar(pedido) {
    await new Promise((ok) => setTimeout(ok, 1100));
    return { tipo: "demonstracao", mensagem: mensagemDoPedido(pedido) };
  },
};

export const canal: CanalDeReserva = canalDeDemonstracao;

export const LIMITE_OBSERVACAO = 240;

/** Aceita telefone brasileiro com DDD, com ou sem +55. Devolve só os dígitos ou null. */
export function lerTelefone(v: string) {
  let d = v.replace(/\D/g, "");
  if (d.length > 11 && d.startsWith("55")) d = d.slice(2);
  return /^[1-9][1-9](9\d{8}|[2-5]\d{7})$/.test(d) ? d : null;
}

export const formatarTelefone = (d: string) => `(${d.slice(0, 2)}) ${d.slice(2, -4)}-${d.slice(-4)}`;

export function validar(nome: string, telefone: string) {
  const erros: { nome?: string; telefone?: string } = {};
  if ((nome.match(/\p{L}/gu) ?? []).length < 2) erros.nome = "Escreva seu nome, com pelo menos duas letras.";
  if (!lerTelefone(telefone)) erros.telefone = "Escreva o número com DDD. Exemplo: 11\u00a091234\u20115678.";
  return erros;
}
