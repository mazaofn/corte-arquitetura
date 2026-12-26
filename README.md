# CORTE Arquitetura

Site de um escritório de arquitetura **fictício**, criado pela [Zentrix Interactive](https://zentrixinteractive.com) como projeto conceitual de direção de arte, UX/UI e desenvolvimento web.

A CORTE não tem equipe, clientes nem obras. As casas mostradas no site são **reais, de outros arquitetos**, e aparecem como referência editorial, com autoria, lugar, ano e crédito do fotógrafo.

## Conceito

Para entender uma casa, é preciso abri-la. Cada casa é apresentada por fora e por dentro ao mesmo tempo, com uma parede rosa que o visitante move entre as duas fotografias. O rosa vem do carmim usado em desenhos do século XVIII para marcar a alvenaria cortada.

## Páginas

| Rota | Conteúdo |
|---|---|
| `/` | Abertura, cinco casas de referência, conceito e convite |
| `/casas/[slug]` | Leitura de cada casa: `stahl`, `cascata`, `tugendhat`, `vidro`, `farnsworth` |
| `/escritorio` | Método, serviços e processo |
| `/contato` | Três escolhas com fotografia, que viram uma mensagem para copiar. Nada é enviado |
| `/creditos` | Autoria, origem e licença de cada foto |

## Direção visual

- **Fotografia** como protagonista, encostada em campos de cor inteiros, sem vãos nem cartões.
- **Cores:** rosa `#f4768d`, tinta `#10201c`, gesso `#dde3e0` e um campo por casa: azul, ocre, vermelho, verde e folha.
- **Tipografia:** Familjen Grotesk.

## Imagens

Origem, autor e licença estão em [`CREDITOS_IMAGENS.md`](CREDITOS_IMAGENS.md) e em `lib/fotos.ts`. Não inclua foto sem registrar os dois.

## Desenvolvimento

```bash
npm install
npm run dev
npm run build
npm run lint
```

Next.js, React, TypeScript e CSS Modules.
