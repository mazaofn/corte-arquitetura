/**
 * Agenda demonstrativa. Horas em formato 24 h, no fuso da barbearia.
 * `null` significa fechado. O índice é o dia da semana: 0 é domingo.
 */
export type Turno = { abre: string; fecha: string } | null;

const semana: Turno = { abre: "10:00", fecha: "20:00" };

export const agenda = {
  fuso: "America/Sao_Paulo",
  turnos: [null, null, semana, semana, semana, semana, { abre: "09:00", fecha: "18:00" }] as Turno[],
  /** Intervalo entre um horário e outro, em minutos. */
  passo: 30,
  /** Quantos dias para frente é possível marcar. */
  diasAbertos: 28,
  /** Antecedência mínima para marcar no próprio dia, em minutos. */
  antecedencia: 60,
  /** Parcela de horários mostrados como ocupados na demonstração (0 a 1). */
  ocupacao: 0.3,
};

/** Texto do quadro de horários. */
export const quadro = [
  { dias: "Terça a sexta", horas: "10h às 20h" },
  { dias: "Sábado", horas: "9h às 18h" },
  { dias: "Domingo e segunda", horas: "Fechado" },
];
