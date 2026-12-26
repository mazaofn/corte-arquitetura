import { agenda } from "@/config/agenda";

/** Datas trafegam como "AAAA-MM-DD" e horas como "HH:MM", sempre no fuso da barbearia. */
export type Dia = { data: string; dia: number; semana: number; aberto: boolean };
export type Vaga = { hora: string; livre: boolean };

const min = (h: string) => Number(h.slice(0, 2)) * 60 + Number(h.slice(3));
const hora = (m: number) => `${String(Math.floor(m / 60)).padStart(2, "0")}:${String(m % 60).padStart(2, "0")}`;
const utc = (data: string) => new Date(`${data}T12:00:00Z`);

export function agoraNaBarbearia(agora: Date) {
  const p = Object.fromEntries(
    new Intl.DateTimeFormat("en-CA", {
      timeZone: agenda.fuso,
      year: "numeric",
      month: "2-digit",
      day: "2-digit",
      hour: "2-digit",
      minute: "2-digit",
      hourCycle: "h23",
    })
      .formatToParts(agora)
      .map((x) => [x.type, x.value]),
  );
  return { data: `${p.year}-${p.month}-${p.day}`, minutos: Number(p.hour) * 60 + Number(p.minute) };
}

/** Número estável entre 0 e 1 para cada data e hora: a demonstração não muda a cada clique. */
function sorteio(texto: string) {
  let h = 2166136261;
  for (let i = 0; i < texto.length; i++) h = Math.imul(h ^ texto.charCodeAt(i), 16777619);
  h = Math.imul(h ^ (h >>> 15), 2246822507);
  return ((h ^ (h >>> 13)) >>> 0) / 4294967296;
}

export function vagas(data: string, minutos: number, agora: Date): Vaga[] {
  const turno = agenda.turnos[utc(data).getUTCDay()];
  const hoje = agoraNaBarbearia(agora);
  if (!turno || data < hoje.data) return [];
  const fim = min(turno.fecha);
  const minimo = data === hoje.data ? hoje.minutos + agenda.antecedencia : 0;
  const ocupado = (m: number) => sorteio(`${data} ${hora(m)}`) < agenda.ocupacao;
  const lista: Vaga[] = [];
  for (let m = min(turno.abre); m + minutos <= fim; m += agenda.passo) {
    let livre = m >= minimo;
    // O serviço precisa caber inteiro antes do próximo horário ocupado.
    for (let c = m; livre && c < m + minutos; c += agenda.passo) livre = !ocupado(c);
    lista.push({ hora: hora(m), livre });
  }
  return lista;
}

export function dias(minutos: number, agora: Date): Dia[] {
  const inicio = utc(agoraNaBarbearia(agora).data);
  return Array.from({ length: agenda.diasAbertos }, (_, i) => {
    const d = new Date(inicio.getTime() + i * 86400000);
    const data = d.toISOString().slice(0, 10);
    return { data, dia: d.getUTCDate(), semana: d.getUTCDay(), aberto: vagas(data, minutos, agora).some((v) => v.livre) };
  });
}

const fmt = (o: Intl.DateTimeFormatOptions) => new Intl.DateTimeFormat("pt-BR", { timeZone: "UTC", ...o });
const longo = fmt({ weekday: "long", day: "numeric", month: "long" });
const mes = fmt({ month: "long", year: "numeric" });

export const dataPorExtenso = (data: string) => longo.format(utc(data));
export const mesPorExtenso = (data: string) => mes.format(utc(data));
export const horaFim = (inicio: string, minutos: number) => hora(min(inicio) + minutos);
