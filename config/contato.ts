/**
 * Canais de contato. Ficam vazios de propósito: a marca é fictícia.
 * Ao preencher um valor, a página de contato passa a mostrar o canal real.
 */
export type Canal = { rotulo: string; valor: string | null; href: string | null; quandoVazio: string };

export const canais: Canal[] = [
  { rotulo: "WhatsApp", valor: null, href: null, quandoVazio: "Aqui entra o número da barbearia, com a conversa abrindo em um toque." },
  { rotulo: "Endereço", valor: null, href: null, quandoVazio: "Aqui entram a rua, o ponto de referência e o link para o mapa." },
  { rotulo: "Instagram", valor: null, href: null, quandoVazio: "Aqui entra o perfil com os cortes da semana." },
];
