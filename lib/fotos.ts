/**
 * Fotografias reais publicadas na Unsplash, com autoria e página de origem.
 * Licença e registro completo em CREDITOS_IMAGENS.md.
 * As pessoas fotografadas não têm relação com a marca.
 */
export type Foto = {
  src: string;
  w: number;
  h: number;
  /** Ponto que permanece visível quando a foto é recortada. */
  foco: string;
  alt: string;
  autor: string;
  pagina: string;
};

const lista = {
  "nuca-abertura": { src: "/fotos/nuca-abertura.jpg", w: 2400, h: 1601, foco: "50% 30%", alt: "Pessoa de costas, com o cabelo curto e a nuca aparada, contra fundo branco", autor: "Diego Sánchez", pagina: "https://unsplash.com/photos/ENMjfGTcLHM" },
  "nuca-azul": { src: "/fotos/nuca-azul.jpg", w: 2400, h: 1600, foco: "50% 40%", alt: "Nuca de cabelo castanho médio e gola de camisa azul, contra fundo azul-claro", autor: "George Huffman", pagina: "https://unsplash.com/photos/9mDU8BxZVkA" },
  "nuca-tatuada": { src: "/fotos/nuca-tatuada.jpg", w: 1600, h: 2400, foco: "60% 40%", alt: "Pessoa de costas em três quartos, com degradê baixo, tatuagem no pescoço e óculos escuros", autor: "Michael Dagonakis", pagina: "https://unsplash.com/photos/gdNbaOEb7h0" },
  "nuca-raspada": { src: "/fotos/nuca-raspada.jpg", w: 1600, h: 2400, foco: "40% 35%", alt: "Cabeça raspada na máquina vista por trás, com o contorno bem marcado, contra fundo marrom", autor: "Ibrahim Nkrumah-Boateng", pagina: "https://unsplash.com/photos/2ceeRTLilCg" },
  "nuca-loira": { src: "/fotos/nuca-loira.jpg", w: 1600, h: 2400, foco: "50% 60%", alt: "Pessoa loira de costas, com cabelo na altura da nuca, diante de um muro de concreto", autor: "Nathan Dumlao", pagina: "https://unsplash.com/photos/rjEIEZcbCYY" },
  "degrade-textura": { src: "/fotos/degrade-textura.jpg", w: 2400, h: 1600, foco: "60% 60%", alt: "Degradê com topo texturizado sob um facho de luz", autor: "Langanis Studio", pagina: "https://unsplash.com/photos/nahzpyAy-hw" },
  "degrade-topete": { src: "/fotos/degrade-topete.jpg", w: 1800, h: 2400, foco: "50% 25%", alt: "Degradê médio com topete e barba cheia, em camisa xadrez azul", autor: "Amir Javadzadeh", pagina: "https://unsplash.com/photos/OmlPIy03PGk" },
  "corte-maquina": { src: "/fotos/corte-maquina.jpg", w: 2400, h: 1602, foco: "65% 45%", alt: "Máquina de corte subindo pela lateral de um corte tradicional, visto por trás", autor: "Agustin Fernandez", pagina: "https://unsplash.com/photos/m21YynrKdsw" },
  "corte-degrade": { src: "/fotos/corte-degrade.jpg", w: 2400, h: 1600, foco: "60% 50%", alt: "Mãos de barbeiro com pente e máquina fazendo a transição de um degradê", autor: "Michael DeMoya", pagina: "https://unsplash.com/photos/Q82AM6BWBPM" },
  "corte-tesoura": { src: "/fotos/corte-tesoura.jpg", w: 1600, h: 2400, foco: "50% 45%", alt: "Pente e tesoura trabalhando no topo do cabelo, em preto e branco", autor: "Peter Vimalis", pagina: "https://unsplash.com/photos/CMt1rgM5Y0I" },
  "corte-cacheado": { src: "/fotos/corte-cacheado.jpg", w: 1805, h: 2400, foco: "50% 40%", alt: "Barbeiro de luvas ajusta o corte de um cliente de cabelo cacheado", autor: "Obi", pagina: "https://unsplash.com/photos/-sRVfY0f2d8" },
  "acabamento-testa": { src: "/fotos/acabamento-testa.jpg", w: 1920, h: 2400, foco: "50% 35%", alt: "Barbeiro marca o contorno da testa com a máquina de acabamento", autor: "Mitchell Orr", pagina: "https://unsplash.com/photos/xO8OpsasyZA" },
  "acabamento-navalha": { src: "/fotos/acabamento-navalha.jpg", w: 1600, h: 2400, foco: "50% 45%", alt: "Navalha contornando a orelha e a nuca de um cliente", autor: "Fábio Alves", pagina: "https://unsplash.com/photos/DYetcnz0jRY" },
  "barba-tesoura": { src: "/fotos/barba-tesoura.jpg", w: 1600, h: 2400, foco: "60% 45%", alt: "Tesoura aparando a barba de um cliente de perfil, sob avental listrado", autor: "Mr Shave", pagina: "https://unsplash.com/photos/4k60yfGy7fU" },
  "barba-creme": { src: "/fotos/barba-creme.jpg", w: 1600, h: 2400, foco: "55% 45%", alt: "Pessoa de perfil com creme de barbear no rosto e no pescoço", autor: "Patrik Velich", pagina: "https://unsplash.com/photos/eC3EQeMnGVg" },
  "barbeiro-atento": { src: "/fotos/barbeiro-atento.jpg", w: 1600, h: 2400, foco: "55% 45%", alt: "Barbeiro de boné inclinado sobre o cliente para conferir o corte", autor: "Mitchell Orr", pagina: "https://unsplash.com/photos/X03HwElKqfM" },
  "cadeira-ladrilho": { src: "/fotos/cadeira-ladrilho.jpg", w: 1800, h: 2400, foco: "50% 65%", alt: "Cadeira antiga de barbeiro sobre piso de ladrilho hexagonal vermelho e branco", autor: "Ilia", pagina: "https://unsplash.com/photos/e3T9DZ1g2Aw" },
  "cadeira-vermelha": { src: "/fotos/cadeira-vermelha.jpg", w: 1600, h: 2400, foco: "50% 55%", alt: "Cadeiras de barbeiro em couro vermelho diante de um espelho", autor: "Georgi Kyurpanov", pagina: "https://unsplash.com/photos/XTAtx9UhNBo" },
  "salao-espelhos": { src: "/fotos/salao-espelhos.jpg", w: 2400, h: 1600, foco: "60% 60%", alt: "Salão claro com espelhos de moldura de madeira e cadeiras de barbeiro", autor: "Waves Barbershop", pagina: "https://unsplash.com/photos/QmH_pfIuojQ" },
  "bancada-janela": { src: "/fotos/bancada-janela.jpg", w: 1600, h: 2400, foco: "50% 75%", alt: "Escovas e frascos sobre a bancada de madeira, ao lado da janela", autor: "Nazmi Javier", pagina: "https://unsplash.com/photos/rXDFSbVa694" },
  "ferramentas-laranja": { src: "/fotos/ferramentas-laranja.jpg", w: 2400, h: 1920, foco: "50% 50%", alt: "Tesouras, máquina, pentes de altura, navalha e escova alinhados sobre fundo laranja", autor: "Sinval Carvalho", pagina: "https://unsplash.com/photos/WbEibGKHBMY" },
  "maquinas-gancho": { src: "/fotos/maquinas-gancho.jpg", w: 1600, h: 2400, foco: "50% 45%", alt: "Máquinas de corte penduradas em ganchos na parede", autor: "Nazmi Javier", pagina: "https://unsplash.com/photos/iVIfMA9zSfQ" },
} satisfies Record<string, Foto>;

export type FotoId = keyof typeof lista;

export const fotos: Record<FotoId, Foto> = lista;

export const licenca = { nome: "Licença Unsplash", url: "https://unsplash.com/license" };
