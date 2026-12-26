export type Pergunta = { p: string; r: string; naInicial?: boolean };

/** Respostas de demonstração. Uma barbearia real deve revisar cada política. */
export const perguntas: Pergunta[] = [
  { p: "Preciso marcar hora?", r: "Marcar garante a cadeira livre quando você chega. Quem passa sem hora é atendido se houver um intervalo.", naInicial: true },
  { p: "Não sei o nome do corte que eu quero. E agora?", r: "Traga uma foto ou descreva o que incomoda no corte atual. A escolha é feita com você na cadeira, antes de ligar a máquina.", naInicial: true },
  { p: "Vocês cortam cabelo cacheado e crespo?", r: "Sim. O corte respeita a curvatura e é conferido com o cabelo seco, que é como você usa no dia a dia.", naInicial: true },
  { p: "E se eu me atrasar?", r: "Com até 10 minutos, o serviço segue normal. Passando disso, pode ser preciso reduzir o serviço ou remarcar, para não atrasar quem vem depois.", naInicial: true },
  { p: "De quanto em quanto tempo devo voltar?", r: "Degradê costuma pedir manutenção entre duas e três semanas. Corte na tesoura aguenta de quatro a seis. Se só o contorno cresceu, o acabamento resolve." },
  { p: "Criança pode cortar?", r: "Pode. O corte infantil atende até 12 anos e reserva tempo para pausas. Um responsável fica ao lado da cadeira." },
  { p: "O agendamento deste site funciona de verdade?", r: "O fluxo funciona, mas é uma demonstração: a Nuca é fictícia e nenhum horário é reservado. Os dados digitados não são enviados nem guardados." },
];
