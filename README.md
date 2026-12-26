# Nuca Barbearia

Site conceitual de uma barbearia fictícia, criado pela Zentrix Interactive para demonstrar presença digital e agendamento. A marca, os preços, os horários e as vagas são demonstrativos.

## A marca

A nuca é a parte do corte que o cliente não vê, e a que denuncia um trabalho apressado. A Nuca promete o contrário: o atendimento só termina depois que o espelho de mão mostra a parte de trás.

- **Cores:** azul do avental `#c9d6f2`, laranja do couro `#f2581d`, castanho do cabelo `#2b120a` e branco.
- **Tipos:** Special Gothic Expanded One nos títulos e Special Gothic no texto.
- **Logotipo:** o nome com a base cortada em faixas cada vez mais finas, como um degradê. Fica em `components/Logo.tsx`.
- **Nome:** passou só por uma busca rápida na internet. Isso não é pesquisa de marca nem garantia de disponibilidade.

## Rodar

```bash
npm install
npm run dev
```

Verificações: `npm run typecheck`, `npm run lint` e `npm run build`.

## Onde trocar os dados

| Arquivo | O que guarda |
|---|---|
| `config/marca.ts` | Nome, frase, avisos, menu e endereço do site |
| `config/servicos.ts` | Serviços, descrições, durações, preços e fotos |
| `config/agenda.ts` | Dias, turnos, intervalo, antecedência e ocupação simulada |
| `config/contato.ts` | WhatsApp, endereço e redes, vazios de propósito |
| `config/perguntas.ts` | Perguntas frequentes |
| `lib/fotos.ts` | Fotos, textos alternativos e autoria |

`NEXT_PUBLIC_SITE_URL` define o endereço usado em links canônicos, mapa do site e imagem de compartilhamento.

## Agendamento

`components/Agendamento.tsx` cuida da tela, `lib/agenda.ts` calcula dias e vagas e `lib/reserva.ts` valida e entrega o pedido. Hoje o canal ativo é o de demonstração: ele espera um segundo, não envia, não grava e não reserva nada.

Para operar de verdade:

1. Implemente `CanalDeReserva` em `lib/reserva.ts`, para WhatsApp, sistema de agenda ou API própria, e troque a exportação `canal`. O texto pronto está em `mensagemDoPedido`.
2. Substitua `vagas` por uma consulta à agenda real. O servidor precisa conferir a vaga de novo ao receber o pedido.
3. Inclua aviso de privacidade e base legal para tratar nome e telefone.
4. Remova os avisos de demonstração.

## Fotos

Autoria, origem e licença estão em [CREDITOS_IMAGENS.md](CREDITOS_IMAGENS.md) e na página `/creditos`.
