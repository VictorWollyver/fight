# FIGHT

Disputa online de cliques: crie uma sala, mande o link para um amigo e vence quem clicar mais. Este repositório é o front, em Next.js. A API fica no [`fight-api`](https://github.com/VictorWollyver/fight-api).

## Rodar na sua máquina

1. Suba a API em `http://localhost:3001`, seguindo o [README dela](https://github.com/VictorWollyver/fight-api#readme).
2. Baixe e inicie o front:

   ```bash
   git clone https://github.com/VictorWollyver/fight.git
   cd fight
   npm ci
   npm run dev
   ```

3. Abra <http://localhost:3000>.

O `npm run dev` já usa os endereços locais de `.env.development`. Não é preciso criar nenhum arquivo.

## Variáveis de ambiente

| Variável | Quem usa | Para quê |
|---|---|---|
| `API_URL` | Servidor do Next | Endereço da API |
| `NEXT_PUBLIC_SOCKET_URL` | Navegador | Endereço do socket. É pública e fica gravada no build |
| `FRONT_URL` | Servidor do Next | Endereço deste site, no link de convite |

Para usar outros endereços, ou para rodar `npm run build` e `npm start` na sua máquina, copie `.env.example` para `.env.local` e ajuste. O `.env.local` não vai para o Git.

## Comandos

| Comando | O que faz |
|---|---|
| `npm run dev` | Sobe o site e atualiza a cada alteração |
| `npm run lint` | Confere o código, sem alterar nada |
| `npm run format` | Corrige a formatação |
| `npm run typecheck` | Confere os tipos |
| `npm run build` | Gera a versão de produção (baixa a fonte do Google, precisa de internet) |
| `npm start` | Sobe a versão de produção |

Regras de trabalho e design: [`AGENTS.md`](AGENTS.md). Plano: [`docs/MILESTONES.md`](docs/MILESTONES.md).
