import type { FotoId } from "@/lib/fotos";

/** Dados demonstrativos: preços em reais e durações em minutos. */
export type Servico = {
  id: string;
  nome: string;
  grupo: "Cortes" | "Barba" | "Detalhes";
  resumo: string;
  inclui: string[];
  minutos: number;
  preco: number;
  foto: FotoId;
  /** Aparece na lista principal da página inicial. */
  principal?: boolean;
};

export const servicos: Servico[] = [
  {
    id: "corte-tradicional",
    nome: "Corte tradicional",
    grupo: "Cortes",
    resumo: "Tesoura em cima, máquina ou tesoura nas laterais. Cresce sem perder a forma.",
    inclui: ["Conversa e medida antes de cortar", "Lavagem", "Contorno da nuca na navalha"],
    minutos: 45,
    preco: 55,
    foto: "corte-maquina",
    principal: true,
  },
  {
    id: "degrade",
    nome: "Degradê",
    grupo: "Cortes",
    resumo: "Baixo, médio ou alto. A lateral sobe de um pente ao outro sem marca no caminho.",
    inclui: ["Escolha da altura e dos pentes", "Lavagem", "Contorno da nuca na navalha"],
    minutos: 60,
    preco: 65,
    foto: "corte-degrade",
    principal: true,
  },
  {
    id: "corte-e-barba",
    nome: "Corte e barba",
    grupo: "Cortes",
    resumo: "Os dois no mesmo horário, para a costeleta ligar o cabelo à barba do jeito certo.",
    inclui: ["Qualquer corte da lista", "Barba completa com toalha quente", "Lavagem"],
    minutos: 90,
    preco: 95,
    foto: "degrade-topete",
    principal: true,
  },
  {
    id: "maquina",
    nome: "Máquina, um pente só",
    grupo: "Cortes",
    resumo: "A mesma altura na cabeça toda, com o contorno limpo.",
    inclui: ["Escolha do pente", "Contorno da nuca e das orelhas"],
    minutos: 30,
    preco: 40,
    foto: "nuca-raspada",
  },
  {
    id: "infantil",
    nome: "Corte infantil",
    grupo: "Cortes",
    resumo: "Até 12 anos, no ritmo da criança. Quem acompanha fica ao lado da cadeira.",
    inclui: ["Pausas quando precisar", "Contorno só com máquina, sem navalha"],
    minutos: 45,
    preco: 50,
    foto: "cadeira-vermelha",
  },
  {
    id: "barba",
    nome: "Barba",
    grupo: "Barba",
    resumo: "Tesoura no volume, navalha no contorno e toalha quente antes e depois.",
    inclui: ["Desenho do contorno", "Toalha quente", "Hidratação do fio e da pele"],
    minutos: 30,
    preco: 45,
    foto: "barba-tesoura",
    principal: true,
  },
  {
    id: "acabamento",
    nome: "Acabamento",
    grupo: "Detalhes",
    resumo: "Nuca, orelhas e testa refeitas entre um corte e outro.",
    inclui: ["Contorno na máquina e na navalha", "Sem mexer no comprimento"],
    minutos: 30,
    preco: 25,
    foto: "acabamento-testa",
    principal: true,
  },
  {
    id: "sobrancelha",
    nome: "Sobrancelha",
    grupo: "Detalhes",
    resumo: "Limpeza discreta na navalha ou na pinça, sem mudar o desenho.",
    inclui: ["Limpeza dos fios soltos"],
    minutos: 15,
    preco: 20,
    foto: "barbeiro-atento",
  },
];

export const grupos = ["Cortes", "Barba", "Detalhes"] as const;

export const acharServico = (id: string | null | undefined) => servicos.find((s) => s.id === id);

const real = new Intl.NumberFormat("pt-BR", { style: "currency", currency: "BRL", maximumFractionDigits: 0 });
export const emReais = (v: number) => real.format(v);

export function emTempo(min: number) {
  const h = Math.floor(min / 60);
  const m = min % 60;
  if (!h) return `${m} min`;
  return m ? `${h} h ${m} min` : `${h} h`;
}
