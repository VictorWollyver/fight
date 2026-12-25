# FIGHT: milestones

Plano de entregas dos dois repositórios: [`fight`](https://github.com/VictorWollyver/fight) (**WEB**) e [`fight-api`](https://github.com/VictorWollyver/fight-api) (**API**). Este arquivo é a única cópia do plano. Regras de trabalho e decisões técnicas ficam no `AGENTS.md` de cada repositório.

## Como pegar uma milestone

1. Escolha uma cujas dependências já estejam em `main` e avise o outro.
2. Crie a branch `m11-senha-com-hash` a partir de `main`.
3. Faça só o que a milestone pede. Achou outra coisa? Anote como milestone nova.
4. Abra o PR para `main` com o título `[M11] Senha com hash`, dizendo como testar. Se mudou tela, inclua print em desktop e em 390 px.
5. O outro revisa. Mergeado = entregue. Para ver o que já saiu, busque por `[M` nos PRs dos dois repositórios.

Cada milestone é **1 PR em 1 repositório**. Tamanho: **P** = poucos arquivos; **M** = uma funcionalidade inteira, ainda revisável de uma vez.

## Onde o projeto está hoje

Analisado em 25/12/2026. O código que estava em `develop` foi levado para `main`, que passa a ser a base de tudo. "Testado" = reproduzido com API, Mongo e navegador; "código" = visto na leitura.

**Já existe:** home com nickname, criar sala, listar salas, página da sala, conexão Socket.IO e uma identidade visual própria.

**Ainda não dá para jogar.** O que impede:

| # | Problema | Como sei | Resolve em |
|---|---|---|---|
| 1 | O amigo não consegue entrar. A sala nasce com 1 jogador e abrir a página soma mais 1, então o criador sozinho já deixa a sala em 2/2 | Testado | M14, M17, M18 |
| 2 | O contador de cliques nunca conta. A lista `players` do servidor nunca é preenchida | Testado | M13, M25, M29 |
| 3 | Ninguém entra em sala privada. A API recusa sempre e não há campo de senha | Testado | M13, M19 |
| 4 | `GET /rooms` devolve a senha das salas em texto puro | Testado | M11 |
| 5 | A API não sobe em Linux: importa `./class/player`, mas o arquivo é `Player.ts` | Testado | M01 |
| 6 | Fechar a aba não libera a vaga, e chamar "sair" repetidas vezes leva a sala a `-2/2` | Testado | M14, M17 |
| 7 | O round dura 30 **milissegundos** (`ROUND_TIME = 30` no `setTimeout`) e quem encerra é o navegador | Código | M24, M29 |
| 8 | Cliques são enviados a todos os conectados, não só à sala | Código | M13, M25 |
| 9 | Com o sistema em tema claro, o texto dos botões some (`--foreground` igual ao fundo) | Testado | M34 |
| 10 | Endereço `localhost:3001` fixo no código: não funciona publicado | Código | M04 |
| 11 | O botão COPIAR não faz nada, e no celular a lista de salas corta | Código / testado | M20, M38 |
| 12 | `npm audit` acusa falhas críticas e altas nos dois repositórios | Testado | M07, M08 |

**O visual é bom e fica.** O que falta é virar sistema: hoje só `Button` é compartilhado, e a caixa de borda preta de 5 px é reescrita à mão em home, lista, sala, inputs e header.

## Visão geral

| Fase | Resultado ao terminar | Milestones |
|---|---|---|
| 0. Base | Projeto roda, testa e valida em qualquer máquina | M01–M08 |
| 1. Salas | Dois amigos entram na mesma sala, com ou sem senha | M09–M22 |
| 2. Partida | **MVP: dá para jogar e ver quem ganhou, no ar** | M23–M33 |
| 3. Design system | Mesmo visual, com peças reutilizáveis, celular e acessibilidade | M34–M41 |
| 4. Configuração | O dono da sala define as regras | M42–M45 |
| 5. Modos de jogo | Tela inteira, zona pequena e alvo móvel | M46–M51 |
| 6. Depois | Histórico, ranking e extras | M52–M56 |

### Como dividir em duas pessoas

| Etapa | Pessoa A (API) | Pessoa B (WEB) |
|---|---|---|
| 1 | M01, M02, M03, M05, M07 | M04, M06, M08, M34, M35, M36, M37 |
| 2 | M09 a M15 | M38, M39, M20, depois M16 |
| 3 | M23 a M27 | M17, M19, M21, M22 |
| 4 | M18, M32, M42, M46 | M28 a M31, M33 |
| 5 | M43, M48, M50 | M40, M41, M44, M45, M47, M49, M51 |

A fase 3 quase não depende da API: serve para a pessoa B nunca ficar parada. Os eventos entre os dois lados estão combinados no `AGENTS.md` do `fight-api`.

---

## Fase 0. Base

### M01 · API · A API sobe em qualquer sistema
Depende de: nada · **P**
- Corrigir o import para `./class/Player`; ouvir em `0.0.0.0`.
- `.env.example` com valores que funcionam (`PORT=3001` e URL do Mongo local).
- Scripts `build`, `start` e `typecheck`; `.nvmrc` com versão fixa.

**Pronto quando:** `npm ci && npm run typecheck && npm run build && npm start` funciona em Linux.

### M02 · API · Ambiente local em um comando
Depende de: M01 · **P**
- `docker-compose.yml` com MongoDB em replica set (o Prisma exige isso para várias escritas).
- README com o passo a passo do zero até a API respondendo.

**Pronto quando:** quem nunca rodou o projeto consegue seguindo só o README.

### M03 · API · Base de testes
Depende de: M01 · **P**
- Separar `buildApp()` (monta) de `server.ts` (escuta a porta).
- Vitest, com um teste de `GET /health` via `app.inject`.

**Pronto quando:** `npm test` passa sem abrir porta e sem Mongo.

### M04 · WEB · Endereços por variável de ambiente
Depende de: nada · **P**
- Trocar os `http://localhost:3001` de `actions/rooms.ts` e `ClickBox.tsx` por `API_URL` (servidor) e `NEXT_PUBLIC_SOCKET_URL` (navegador), lidas em um só arquivo.
- `.env.example`; README real no lugar do padrão do Next.

**Pronto quando:** a busca por `localhost` em `src/` não encontra nada.

### M05 · API · Lint e CI
Depende de: M03 · **P**
- Zerar o `biome check src` (hoje 6 erros). Scripts `lint` e `format`.
- GitHub Actions em PR para `main`: lint, typecheck, testes, build.

**Pronto quando:** um PR com erro de tipo fica vermelho.

### M06 · WEB · Limpeza, lint e CI
Depende de: nada · **P**
- Remover o que não é usado: `JoinButton`, `lib/socket.ts`, `actions/cookies.ts`, `@types/node-cron`, `console.log`, imports mortos.
- Converter `apiError.js` para TypeScript; zerar o Biome (hoje 12 erros). Manter `ClickEffect`, que entra na M40.
- GitHub Actions em PR para `main`: lint, typecheck, build.

**Pronto quando:** CI verde e nenhuma mudança visível.

### M07 · API · Atualizar dependências
Depende de: M03, M05 · **M**
- Remover `fastify-socket.io` (só aceita Fastify 4) e ligar o `socket.io` direto em `app.server`.
- Fastify 5 e plugins compatíveis.

**Pronto quando:** `npm audit` sem falha alta ou crítica, ou com a exceção justificada no PR.

### M08 · WEB · Atualizar Next e React
Depende de: M04, M06 · **M**
- Seguir o guia oficial de migração. Pontos já conhecidos: `useFormState` vira `useActionState`; `cookies()` e `params` são assíncronos.

**Pronto quando:** todas as telas iguais às de antes e `npm audit` sem falha alta ou crítica.

---

## Fase 1. Salas

### M09 · API · Erros e validação padronizados
Depende de: M03 · **P**
- Um único tratador de erros com resposta `{ code, message }`, e status corretos: 400, 401, 404, 409.
- Validar **antes** de usar o body (hoje `/create` sem body dá 500) e nunca responder duas vezes (hoje faltam `return` no `catch`).
- Corrigir mensagens, como "Precisa ter pelo menos de 20 caracteres" para o limite **máximo**.

**Pronto quando:** testes cobrem body ausente, nome vazio, nome longo e sala inexistente.

### M10 · API · Rotas REST limpas
Depende de: M09 · **P**
- `GET /rooms`, `POST /rooms`, `GET /rooms/:id`. Manter as antigas funcionando até a M18.

**Pronto quando:** as três têm teste e o front atual segue funcionando.

### M11 · API · Senha protegida
Depende de: M09 · **P**
- Guardar hash com salt (`scrypt`, nativo do Node).
- Nenhuma resposta contém senha nem hash: a sala sai com `hasPassword: boolean`.

**Pronto quando:** um teste garante que `password` não aparece em nenhuma resposta.

### M12 · API · Regras da sala em memória
Depende de: M03 · **M**
- Classes `Room` e `RoomManager`, sem Fastify nem Socket.IO: entrar, sair, sala cheia, dono, nickname repetido.
- Se o dono sai, o jogador mais antigo vira dono.
- O acesso às salas passa por uma interface assíncrona (`RoomStore`), com a versão em memória. É o que permite trocar por Redis na M57 sem mexer nas regras.

**Pronto quando:** todas as regras têm teste unitário.

### M13 · API · Entrar na sala pelo socket
Depende de: M07, M11, M12 · **M**
- Eventos tipados conforme o contrato; validar com Zod o que chega.
- `room:join` com nickname e senha, respondendo sucesso ou código de erro; `room:state` só para quem está na sala.
- `POST /rooms` devolve um `hostToken`, para o criador entrar como dono sem redigitar a senha.
- Remover os eventos antigos de clique e `ROUND_END`: eles nunca funcionaram.

**Pronto quando:** teste com dois clientes reais cobre entrada, senha errada e sala cheia, e um terceiro cliente fora da sala não recebe nada.

### M14 · API · Saída e desconexão
Depende de: M13 · **P**
- `room:leave` e `disconnect` liberam a vaga uma única vez.
- A quantidade de jogadores na listagem vem da memória, não de contador no banco.

**Pronto quando:** fechar a aba libera a vaga e o número nunca fica negativo nem acima do limite.

### M15 · API · Limpar salas vazias
Depende de: M14 · **P**
- Remover sala vazia após 60 s, inclusive se ninguém chegou a entrar; ao iniciar, limpar as que sobraram no banco.
- Substitui `triggers/delete-inactive-rooms.ts` (todo comentado) e dispensa o `node-cron`.

**Pronto quando:** testado com relógio simulado.

### M16 · WEB · Conexão com a sala
Depende de: M04, M13 · **M**
- Um cliente Socket.IO compartilhado e um hook `useRoom(roomId)` com estado, erro e ações.
- Tipos dos eventos iguais aos do contrato.

**Pronto quando:** montar e desmontar a tela não deixa conexões abertas (testar com StrictMode).

### M17 · WEB · Página da sala com jogadores ao vivo
Depende de: M10, M14, M16 · **M**
- Trocar as chamadas HTTP pelas rotas da M10. Entrar pelo socket. Abrir a página não pode mais chamar `joinRoomById` nem alterar dados.
- Mostrar os jogadores, quem é o dono e a vaga livre. Remover o `permanentRedirect`, que o navegador pode guardar em cache.

**Pronto quando:** dois navegadores se veem na sala; atualizar a página 5 vezes não muda a contagem.

### M18 · API · Remover rotas antigas
Depende de: M17 · **P**
- Apagar `create`, `getRoomById`, `joinRoomById`, `leaveRoomById` e o campo `currentPlayersCount`.

**Pronto quando:** nenhum dos dois repositórios cita essas rotas.

### M19 · WEB · Entrar em sala privada
Depende de: M17 · **P**
- Cadeado na lista; pedir a senha antes de entrar; mensagem para senha errada.
- Campo de senha com `type="password"` e botão de mostrar, também na criação.

**Pronto quando:** funciona pela lista e pelo link direto.

### M20 · WEB · Botão COPIAR
Depende de: nada · **P**
- Copiar o link e trocar o texto por "COPIADO!" por 2 s. Usar o endereço atual do site.

**Pronto quando:** o link colado abre a sala; se o navegador negar a cópia, o texto fica selecionado.

### M21 · WEB · Nickname para quem chega por link
Depende de: M17 · **P**
- Quem abre o link sem nickname informa o nome na própria página e segue para a sala.
- Limite de 1 a 16 caracteres, sem espaços nas pontas; trocar o `alert()` por erro no campo.

**Pronto quando:** em janela anônima, o link leva à sala sem passar pela home.

### M22 · WEB · Estados da lista e da sala
Depende de: M17 · **P**
- Telas de carregando, nenhuma sala, sala cheia, sala inexistente e API fora do ar.

**Pronto quando:** com a API desligada, toda tela mostra mensagem e botão de tentar de novo.

---

## Fase 2. Partida (MVP)

### M23 · API · Pronto e início
Depende de: M14 · **P**
- `player:ready`. Com 2 ou mais jogadores e todos prontos, a partida começa. Sair cancela o "pronto".

**Pronto quando:** não começa com um jogador só.

### M24 · API · Ciclo da partida
Depende de: M23 · **M**
- Fases `LOBBY → COUNTDOWN → PLAYING → FINISHED → LOBBY`, com relógio **do servidor**. Padrão: 3 s de contagem e 10 s de partida.
- Voltar ao lobby zera os "prontos": é isso que faz a revanche.

**Pronto quando:** testes com relógio simulado cobrem o ciclo e a saída de um jogador em cada fase.

### M25 · API · Contagem de cliques
Depende de: M24 · **M**
- Contar só em `PLAYING`, só de quem está na sala. Placar enviado no máximo 10 vezes por segundo.
- Resultado com cliques, CPS, vencedor ou empate.

**Pronto quando:** clique antes, depois ou de fora da sala não conta.

### M26 · API · Limite contra autoclick
Depende de: M25 · **P**
- Ignorar cliques acima de um teto por segundo, configurável por ambiente (começar em 30).
- O navegador não garante que o clique é humano; por isso a defesa fica no servidor.

**Pronto quando:** 1.000 eventos em 1 s contam no máximo o teto.

### M27 · API · Reconexão
Depende de: M24 · **M**
- Token por jogador: quem cai e volta em até 10 s recupera vaga e placar. Não voltou: o outro vence.

**Pronto quando:** testes cobrem voltar a tempo e não voltar.

### M28 · WEB · Pronto e contagem regressiva
Depende de: M17, M23, M24 · **P**
- Botão PRONTO, estado de cada jogador e 3, 2, 1, FIGHT! em tamanho grande.

**Pronto quando:** os dois navegadores mostram a contagem juntos.

### M29 · WEB · Arena
Depende de: M25, M28 · **M**
- Reescrever `ClickBox`: área de clique, tempo restante, meu placar e o do adversário.
- Responder ao clique na hora e corrigir pelo placar do servidor. Usar `pointerdown`; segurar tecla não conta.

**Pronto quando:** o número final é igual nos dois navegadores.

### M30 · WEB · Resultado e revanche
Depende de: M29 · **P**
- Vencedor, cliques e CPS de cada um, empate, botões REVANCHE e SAIR.
- Ignorar cliques por 1 s, para ninguém acertar REVANCHE sem querer.

**Pronto quando:** dá para jogar três partidas seguidas sem atualizar a página.

### M31 · WEB · Avisos de conexão
Depende de: M27, M29 · **P**
- "Reconectando...", "adversário caiu" e retorno à partida.

**Pronto quando:** desligar a rede por 5 s no meio do jogo não perde a partida.

### M32 · API · Publicar a API
Depende de: M15, M25 · **P**
- Hospedagem com processo **sempre ligado** e WebSocket; função serverless não serve, porque as partidas ficam em memória. Uma instância só.
- CORS restrito ao endereço do front; limite de requisições na criação de salas.

**Pronto quando:** `/health` responde publicamente e outra origem é recusada.

### M33 · WEB · Publicar o front e testar o jogo inteiro
Depende de: M30, M32 · **M**
- Front publicado apontando para a API.
- Teste Playwright com dois navegadores: criar, entrar pelo link, jogar, ver o vencedor.

**Pronto quando:** vocês dois jogam de casas diferentes. **Aqui o MVP está pronto.**

---

## Fase 3. Design system

Regra da fase: **mesma cara, código melhor.** Fundo azul-noite, fonte Patrick Hand SC, título vazado, traço grosso e cores vivas não mudam.

### M34 · WEB · Tokens e tema único
Depende de: nada · **P**
- Tema só escuro: remover `prefers-color-scheme`, que hoje apaga os textos no tema claro.
- Nomear o que está solto: superfície (`#020617`), borda, texto secundário (`#9ca3af`), erro, sucesso, espessura e raio.
- Avaliar no PR, com print, uma borda um pouco mais clara: preto sobre `#0f172a` quase não contrasta.

**Pronto quando:** não há cor em hexadecimal fora do arquivo de tokens.

### M35 · WEB · Button completo
Depende de: M34 · **P**
- Variante `neutral` (a caixa preta), tamanhos `sm`, `md` e `lg`, estados de foco, desabilitado e carregando.
- `className` de quem usa deve somar, não substituir; sem `theme`, hoje sai a classe `undefined`.
- Links com aparência de botão devem ser links: hoje há `<button>` dentro de `<a>` em `/rooms`.

**Pronto quando:** home, header, sala e lista usam só esse componente.

### M36 · WEB · Campos de formulário
Depende de: M34 · **P**
- `TextField`, `PasswordField` e `SelectField` em `src/components`, com rótulo e erro. Substituem o `Input` que decide o que renderizar pelo `type`.

**Pronto quando:** home, criação e link da sala usam os mesmos campos, sem `any`.

### M37 · WEB · Caixa, título e estrutura de página
Depende de: M34 · **P**
- `Panel` (a caixa de borda), `Title` (o texto vazado) e `Page`.
- Trocar `100vw` por `100%` e `100vh` por `100dvh`; conteúdo alto deve rolar.
- Dados de autores só no layout raiz, em vez de copiados em cada página.

**Pronto quando:** a borda de 5 px só é escrita dentro dos componentes.

### M38 · WEB · Responsivo
Depende de: M35, M37 · **M**
- Corrigir lista (`40vw`), sala (`720px` fixos), títulos (`9xl` fixo) e header, que vaza da tela.

**Pronto quando:** de 360 px a 1920 px não há corte nem rolagem lateral.

### M39 · WEB · Header, APOIE e SOBRE
Depende de: M35 · **P**
- Logo leva à home; SOBRE vira página com regras e autores; APOIE some até existir um destino.
- Hoje o logo é um `h1`, competindo com o título da página.

**Pronto quando:** nenhum botão do header é decorativo.

### M40 · WEB · Efeito de clique
Depende de: M29 · **P**
- Usar o `ClickEffect` já criado: a marca aparece no ponto do clique e some; o placar dá um pulinho.
- Animar só `transform` e `opacity`, com número máximo de marcas na tela.

**Pronto quando:** 20 cliques por segundo não travam a página.

### M41 · WEB · Acessibilidade e som
Depende de: M29, M35, M36 · **M**
- Foco visível, navegação por teclado, contraste AA nos textos, resultado anunciado por leitor de tela, respeito a `prefers-reduced-motion`.
- Sons curtos de contagem, clique e fim, com botão de mudo lembrado.

**Pronto quando:** dá para criar sala, entrar e ficar pronto só com o teclado.

---

## Fase 4. Configuração da sala

### M42 · API · Configurações da sala
Depende de: M24 · **M**
- Duração (5, 10, 15, 30 ou 60 s), contagem inicial (3, 5 ou 10 s), jogadores (2 a 8) e melhor de 1, 3 ou 5.
- Validar e guardar na criação; o placar de rounds fica para a M43.

**Pronto quando:** valor fora da lista é recusado e a partida respeita o tempo escolhido.

### M43 · API · Melhor de N e ajustes do dono
Depende de: M42 · **M**
- Rounds vencidos e fim ao atingir a maioria; empate repete o round.
- `room:config`: só o dono, só no lobby; mudar as regras tira o "pronto" de todos.

**Pronto quando:** testes cobrem 2 a 0, 2 a 1, empate e tentativa de quem não é dono.

### M44 · WEB · Opções ao criar sala
Depende de: M36, M42 · **P**
- Seção de opções com padrões prontos. Criar uma sala continua exigindo só o nome.

**Pronto quando:** as regras escolhidas aparecem na lista e na sala.

### M45 · WEB · Painel do dono, rounds e sala com até 8
Depende de: M43, M44 · **M**
- Dono edita as regras no lobby; os outros só leem. Placar de rounds e ranking com mais de dois jogadores.

**Pronto quando:** 8 jogadores cabem em 360 px de largura.

---

## Fase 5. Modos de jogo

### M46 · API · Estrutura de modos
Depende de: M25 · **M**
- Interface única: preparar round, validar clique, avançar o tempo. O modo atual (`CLASSIC`) passa a usá-la, sem mudar comportamento.
- Posições sempre de 0 a 1, relativas à arena, para funcionar em qualquer tela.

**Pronto quando:** os testes da M25 passam sem alteração.

### M47 · WEB · Tela inteira e escolha do modo
Depende de: M44, M46 · **M**
- `CLASSIC`: durante a partida, a tela toda é clicável. Sair passa a ser pela tecla Esc ou por um botão pequeno no canto.
- Seletor de modo com nome e descrição, listando só os disponíveis.

**Pronto quando:** clicar em qualquer ponto fora do botão de sair conta.

### M48 · API · Modo zona pequena
Depende de: M46 · **P**
- `SMALL_ZONE`: o servidor sorteia uma zona fixa, igual para todos, e só conta clique dentro dela.

**Pronto quando:** clique fora não conta, mesmo enviado direto pelo socket.

### M49 · WEB · Modo zona pequena
Depende de: M47, M48 · **P**
- Desenhar a zona e sinalizar o clique perdido. Arena com proporção fixa.

**Pronto quando:** a zona aparece no mesmo lugar relativo no celular e no desktop.

### M50 · API · Modo alvo móvel
Depende de: M48 · **M**
- `MOVING_TARGET`: a zona muda de lugar em intervalos, sem repetir a posição.
- Tolerância curta (sugestão: 150 ms) aceitando o alvo anterior, para não punir a internet mais lenta.

**Pronto quando:** testes cobrem alvo atual, anterior dentro do prazo e anterior fora do prazo.

### M51 · WEB · Modo alvo móvel
Depende de: M49, M50 · **M**
- Alvo com movimento e indicação de quando vai trocar.

**Pronto quando:** jogável com 200 ms de latência simulada.

---

## Fase 6. Depois

Ideias já em ordem. Detalhar só quando a fase 5 estiver perto do fim.

- **M52 · API** · Histórico de partidas no MongoDB (depende de M43).
- **M53 · WEB** · Tela de histórico e recorde pessoal de CPS (depende de M52).
- **M54 · AMBOS** · Partida rápida: entrar na primeira sala pública livre ou criar uma. Dividir em dois PRs.
- **M55 · AMBOS** · Espectadores e reações rápidas na sala. Dividir em dois PRs.
- **M56 · AMBOS** · Ranking global. Só vale a pena com contas de usuário e proteção mais forte contra autoclick. Dividir em vários PRs.
- **M57 · API** · Redis (depende de M27 e M32). Implementar `RoomStore` em Redis, com expiração automática de salas vazias, e o adaptador Redis do Socket.IO. Fazer quando acontecer um destes: reiniciar a API derrubar partidas virar incômodo real, ou uma instância não bastar. Pode ser antecipada se a dupla decidir. Cuidado: o relógio de cada partida precisa de uma única instância responsável por ele.

**Outros modos possíveis:** morte súbita (o mais lento sai a cada round), cabo de guerra (barra que pende para quem clica mais), reflexo (só conta depois do sinal; antes, perde ponto) e resistência (manter um CPS mínimo pelo maior tempo).

## Relação com as issues abertas

- [#8 Se juntar a uma nova Room](https://github.com/VictorWollyver/fight/issues/8): coberta por M13, M17 e M19.
- [#9 Configuração do Socket.io](https://github.com/VictorWollyver/fight/issues/9): instalação já feita; o restante está em M07, M13 e M16.
