import type { FotoId } from "./fotos";

/**
 * Casas reais, de outros arquitetos, usadas como referência editorial.
 * Nenhuma é obra da CORTE, e as páginas dizem isso.
 */
export type Casa = {
  slug: "stahl" | "cascata" | "tugendhat" | "vidro" | "farnsworth";
  nome: string;
  arquiteto: string;
  lugar: string;
  ano: string;
  frase: string;
  hoje: string;
  fora: FotoId;
  dentro: FotoId;
  /** Rótulos do controle, da primeira e da segunda foto, quando a segunda foto não é um interior. */
  lados?: [string, string];
  decisao: string;
  texto: string[];
  cheia: FotoId;
  luz: { titulo: string; texto: string; foto: FotoId };
  materia: { titulo: string; texto: string; foto: FotoId };
  ultima?: FotoId;
};

export const casas: Casa[] = [
  {
    slug: "stahl",
    nome: "Casa Stahl",
    arquiteto: "Pierre Koenig",
    lugar: "Los Angeles, Estados Unidos",
    ano: "1959–1960",
    frase: "Aço e vidro na beira do morro, com a cidade no lugar da parede.",
    hoje: "Também conhecida como Case Study House 22.",
    fora: "stahl-piscina",
    dentro: "stahl-sala",
    decisao: "Fechada para a rua, aberta para a cidade.",
    texto: [
      "O terreno era tão difícil que outros arquitetos recusaram o trabalho. Pierre Koenig aceitou e pôs a casa em L sobre uma base de concreto, com a piscina no meio.",
      "Quase tudo é aço e vidro. O lado da rua se fecha; o lado do vale não tem parede nenhuma, e a sala termina onde Los Angeles começa.",
    ],
    cheia: "stahl-mesa",
    luz: {
      titulo: "O beiral faz a sombra",
      texto: "Uma casa de vidro no sol da Califórnia precisa de aba. A cobertura passa da linha do vidro e protege a sala sem tirar a vista.",
      foto: "stahl-beiral",
    },
    materia: {
      titulo: "Uma parede que deixa passar o ar",
      texto: "Contra tanto vidro, um painel de blocos vazados de concreto dá peso e textura. O sol atravessa os furos e muda o desenho ao longo do dia.",
      foto: "stahl-bloco",
    },
    ultima: "stahl-flor",
  },
  {
    slug: "cascata",
    nome: "Casa da Cascata",
    arquiteto: "Frank Lloyd Wright",
    lugar: "Mill Run, Pensilvânia, Estados Unidos",
    ano: "1936–1939",
    frase: "Os terraços avançam sobre a água, presos à rocha.",
    hoje: "Patrimônio Mundial da UNESCO desde 2019, aberta à visitação.",
    fora: "cascata-ponte",
    dentro: "cascata-sala",
    decisao: "Não de frente para a cascata: em cima dela.",
    texto: [
      "A família Kaufmann conhecia bem aquele riacho. Em vez de uma casa com vista para a queda, Wright desenhou uma casa apoiada na pedra ao lado, com a sala em balanço sobre a água.",
      "De dentro quase não se vê a cascata. Ouve-se. É uma decisão que nenhuma fachada explica.",
    ],
    cheia: "cascata-queda",
    luz: {
      titulo: "Baixo, escuro, e então a janela",
      texto: "Os tetos são baixos e a pedra é escura. O olho procura a claridade e encontra a mata, em faixas de janela que correm até o canto.",
      foto: "cascata-canto",
    },
    materia: {
      titulo: "A pedra veio do próprio terreno",
      texto: "O arenito das paredes foi tirado da propriedade e assentado em camadas irregulares, como a rocha do leito do riacho.",
      foto: "cascata-rio",
    },
  },
  {
    slug: "tugendhat",
    nome: "Villa Tugendhat",
    arquiteto: "Ludwig Mies van der Rohe, com Lilly Reich nos interiores",
    lugar: "Brno, Tchéquia",
    ano: "1929–1930",
    frase: "Uma parede de ônix organiza a sala inteira.",
    hoje: "Patrimônio Mundial da UNESCO desde 2001, aberta à visitação.",
    fora: "tug-jardim",
    dentro: "tug-chaise",
    decisao: "A estrutura sustenta. A parede só separa.",
    texto: [
      "Pilares de aço em forma de cruz carregam a casa. Livres do peso, as paredes viram objetos: uma curva de madeira em volta da mesa, um plano reto de pedra entre o estar e a biblioteca.",
      "Entra-se por cima, pela rua. A sala fica um andar abaixo, aberta para o jardim em toda a largura.",
    ],
    cheia: "tug-onix",
    luz: {
      titulo: "Um cômodo sem porta",
      texto: "A mesa de jantar fica dentro de um semicírculo de madeira escura. Ninguém sai da sala para comer, mas todos percebem que chegaram a outro lugar.",
      foto: "tug-ebano",
    },
    materia: {
      titulo: "A pedra que acende",
      texto: "O ônix veio do Marrocos e é um pouco translúcido. No fim da tarde, quando o sol baixa, a parede ganha luz. Em frente, dois grandes vidros descem para dentro do piso por motor elétrico.",
      foto: "tug-pedra",
    },
  },
  {
    slug: "vidro",
    nome: "Casa de Vidro",
    arquiteto: "Lina Bo Bardi",
    lugar: "São Paulo, Brasil",
    ano: "1951",
    frase: "Uma sala suspensa entre as árvores do Morumbi.",
    hoje: "Sede do Instituto Bardi.",
    fora: "vidro-lado",
    dentro: "vidro-sob",
    lados: ["De frente", "Embaixo"],
    decisao: "O morro ficou como estava.",
    texto: [
      "Lina Bo Bardi desenhou a casa para morar com Pietro Maria Bardi. Para não mexer na encosta, ergueu a frente sobre pilotis finos e deixou o terreno passar por baixo.",
      "Atrás, onde o morro encosta na casa, as paredes são brancas e fechadas. São duas casas em uma: a que flutua e a que pousa.",
    ],
    cheia: "vidro-escada",
    luz: {
      titulo: "Um vazio para a árvore",
      texto: "No meio da sala há um pátio envidraçado e aberto embaixo. Uma árvore do terreno passa por ele e leva claridade ao centro da planta.",
      foto: "vidro-reflexo",
    },
    materia: {
      titulo: "Chegar por baixo",
      texto: "A entrada fica na sombra, entre pilares pintados de azul. A escada leve sobe daí para a claridade da sala.",
      foto: "vidro-pilares",
    },
  },
  {
    slug: "farnsworth",
    nome: "Casa Farnsworth",
    arquiteto: "Ludwig Mies van der Rohe",
    lugar: "Plano, Illinois, Estados Unidos",
    ano: "1951",
    frase: "Dois planos brancos e, entre eles, o bosque.",
    hoje: "Museu, aberto à visitação.",
    fora: "farn-terraco",
    dentro: "farn-poltronas",
    decisao: "Um cômodo só, a 1,60 m do chão.",
    texto: [
      "O terreno alaga quando o rio Fox sobe. Mies levantou o piso acima da maior cheia conhecida até então e apoiou tudo em oito pilares de aço, soldados por fora das lajes.",
      "O rio passou dessa marca mais de uma vez; em 1996 a água quebrou os vidros. A casa foi restaurada e continua no mesmo lugar.",
    ],
    cheia: "farn-sombra",
    luz: {
      titulo: "O único volume é de madeira",
      texto: "Cozinha, banheiros e lareira estão reunidos em um núcleo solto no meio da sala. Em volta dele, sem paredes, se dorme, se come e se trabalha.",
      foto: "farn-nucleo",
    },
    materia: {
      titulo: "Uma escada que quase não pousa",
      texto: "Entre a grama e a porta há dois lances largos e uma plataforma. Cada um parece solto do seguinte.",
      foto: "farn-degraus",
    },
    ultima: "farn-balanco",
  },
];

export const casaPorSlug = (slug: string) => casas.find((c) => c.slug === slug);
