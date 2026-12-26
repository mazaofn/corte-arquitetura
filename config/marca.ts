/** Identidade e avisos da marca. Trocar aqui muda o site inteiro. */
const producao = process.env.VERCEL_PROJECT_PRODUCTION_URL;

export const marca = {
  nome: "Nuca",
  nomeCompleto: "Nuca Barbearia",
  /** Defina NEXT_PUBLIC_SITE_URL ao publicar. Nenhum domínio foi inventado. */
  url: process.env.NEXT_PUBLIC_SITE_URL ?? (producao ? `https://${producao}` : "http://localhost:3000"),
  frase: "Corte bem-feito até na nuca.",
  descricao:
    "Site conceitual de barbearia criado pela Zentrix Interactive: serviços, preços ilustrativos e um agendamento de demonstração. A Nuca é uma marca fictícia.",
  aviso: "Barbearia fictícia. Projeto conceitual da Zentrix Interactive.",
  avisoPrecos: "Preços e durações são ilustrativos.",
  imagem: { url: "/opengraph-image.jpg", width: 1200, height: 630, alt: "A palavra Nuca em laranja, atrás de uma pessoa de costas com o cabelo recém-cortado" },
  estudio: { nome: "Zentrix Interactive", url: "https://zentrixinteractive.com" },
};

export const menu = [
  { href: "/servicos", rotulo: "Serviços e preços" },
  { href: "/casa", rotulo: "A casa" },
  { href: "/galeria", rotulo: "Galeria" },
  { href: "/contato", rotulo: "Contato" },
];
