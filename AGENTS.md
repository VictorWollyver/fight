# AGENTS.md: fight (front-end)

Instruções para agentes de IA e pessoas que trabalham neste repositório.

## O jogo

FIGHT é uma disputa online de cliques, inspirada nos sites que medem cliques por segundo (CPS). Um jogador cria uma sala com nome e, se quiser, senha, manda o link para um amigo, e quem clicar mais no tempo da partida vence. Depois vêm regras configuráveis por sala e modos: tela inteira clicável, só uma zona pequena, e zona que muda de lugar.

São dois repositórios:

- `fight` (este): Next.js, React, Tailwind, Socket.IO client. Textos em pt-BR.
- [`fight-api`](https://github.com/VictorWollyver/fight-api): Fastify, Socket.IO, Prisma com MongoDB. O contrato dos eventos fica no `AGENTS.md` de lá.

## Entregas

O plano está em [`docs/MILESTONES.md`](docs/MILESTONES.md): 51 milestones pequenas, mais ideias futuras. **Leia a milestone inteira antes de codar.**

- Uma milestone = um PR = um repositório. Se precisar mexer nos dois, são duas milestones.
- Branch `mXX-resumo` a partir de `main`; PR para `main` com título `[MXX] ...`. A branch `develop` é antiga e não é mais usada.
- Confira se as dependências já estão em `main`. Se não estiverem, pare e avise.
- Não aproveite o PR para refatorar o que a milestone não cita. Registre como milestone nova.
- O PR diz o que mudou, como testar e o que ficou de fora; com mudança de tela, traz prints em desktop e em 390 px.
- Só está pronto quando o "Pronto quando" foi de fato verificado. Se não deu para verificar, diga.
- No mesmo PR, troque ⬜ por ✅ no título da milestone em `docs/MILESTONES.md`.
- Quem abre o PR não aprova o próprio PR: o outro da dupla revisa.

## Comandos

```bash
npm ci
npm run dev           # http://localhost:3000, com a API em :3001
npm run build
npm run typecheck
npm run lint          # só confere
npm run format        # corrige formato e o que o Biome souber corrigir
```

O CI roda lint, typecheck e build em todo PR para `main`. O build baixa a fonte do Google e precisa de internet.

## Organização

- `src/app`: rotas (`/`, `/create`, `/rooms`, `/rooms/[id]`). O que só uma rota usa fica na pasta dela.
- `src/app/actions/rooms.ts`: chamadas HTTP à API, como server actions.
- `src/components`: componentes compartilhados.
- `src/lib`: clientes e configuração.

## Regras técnicas

- **O servidor decide.** Tempo, placar, fase e vencedor vêm da API. O front pode antecipar o próprio clique na tela, mas corrige pelo valor recebido e nunca encerra a partida.
- HTTP serve para listar, criar e consultar salas. Entrar, sair, ficar pronto e jogar são pelo socket.
- Renderizar uma página nunca altera dados. O código atual faz isso em `rooms/[id]/page.tsx` e é a causa de o amigo não conseguir entrar.
- Uma única conexão de socket por aba. Todo `on` tem um `off` na limpeza do efeito.
- Use componentes de servidor por padrão; `"use client"` só onde há interação.
- Endereços vêm de variável de ambiente. Só o que é público leva `NEXT_PUBLIC_`.
- Sem `any`, sem `!`, sem `console.log` no que for enviado.
- Nunca mostre nem registre senha de sala.

## Design

A identidade é intencional. **Não troque nem "modernize":**

- Fundo azul-noite `#0f172a`, sempre escuro.
- Fonte Patrick Hand SC, com cara de escrita à mão.
- Títulos vazados: classe `.title`, com contorno branco e miolo da cor do fundo.
- Caixas com traço grosso (5 px), cantos `rounded-xl` e fundo transparente.
- Cor com função: **verde** para entrar e confirmar, **amarelo** para voltar e sair, **azul** para criar. Ao passar o mouse, a cor preenche e brilha.
- Pouca coisa na tela, tudo grande.

Ao criar tela:

- Procure um componente antes de escrever classes. Se a mesma combinação aparecer pela segunda vez, vire componente.
- Cor nova entra como token em `globals.css` e `tailwind.config.ts`, nunca em hexadecimal na tela.
- Funciona em 360 px, tem foco visível e pode ser usada com teclado.
- Todo botão visível faz alguma coisa. Toda tela com dados tem carregando, vazio e erro.
- Animação durante a partida usa só `transform` e `opacity`, e respeita `prefers-reduced-motion`.
