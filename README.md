# 🏝️ Hearthisle

*(antes chamado de "Vila das Ilhas")*

> Jogo de sobrevivência e construção de vila em pixel art, com ondas de monstros à noite, NPCs que trabalham sozinhos, várias ilhas para explorar, cavernas subterrâneas e **multiplayer cooperativo online**. Tudo feito em **HTML5 Canvas e JavaScript puro**, sem engine e sem bibliotecas.

![Vila durante o dia](docs/imagens/vila.png)

<p align="center">
  <img src="docs/imagens/caverna.png" width="49%" alt="Explorando a caverna da Mina">
  <img src="docs/imagens/wave.png" width="49%" alt="Noite de wave com a Base da Guarda">
</p>

---

## 🎮 Sobre o jogo

Em **Hearthisle** você começa sozinho numa ilha com um **Núcleo** de cristal. De dia você corta árvores, quebra pedras e constrói casas. Com casas chegam moradores, e cada morador recebe uma **profissão**: lenhador, minerador, agricultor, guarda, arqueiro, curandeiro, ferreiro ou cozinheiro. A partir daí a vila trabalha sozinha.

À noite começa uma **wave**: monstros atacam o Núcleo. Se ele cair, o jogo acaba. A cada noite os inimigos ficam mais fortes, e a cada 5 waves aparece um **chefe**.

Para crescer, você pesquisa tecnologias, viaja para outras ilhas (deserto, floresta, neve, pântano, vulcão e região sombria), encontra minérios melhores, forja equipamentos, funda colônias e explora as cavernas debaixo de cada ilha.

## ✨ Funcionalidades

### Mundo e exploração
- **7 ilhas com biomas próprios**: Inicial, Deserto, Floresta, Neve, Pântano, Vulcânica e Região Sombria. Cada uma tem recursos, minério e criaturas diferentes.
- **Cavernas subterrâneas**: você entra pela Mina de cada ilha e chega numa caverna gerada por *autômato celular*, com veios de pedra, carvão e o minério da ilha, iluminada só ao redor do jogador.
- **Ilhas sob demanda**: uma ilha só é criada e desenhada na primeira viagem para ela. Isso deixa o jogo leve mesmo com o mundo grande.
- Ciclo de **dia e noite**, árvores que renascem, pesca, cais e expedições.

### Vila e automação
- **15 tipos de construção** com níveis de 1 a 5: casas, Mina, Fazenda, Cozinha, Ferraria, Base da Guarda, Quartel, Enfermaria, Feira, Cais, Núcleo Avançado, muralhas, portões e outras.
- **NPCs com profissão, nível e aptidões**. Eles escolhem tarefas sozinhos por uma *central de tarefas* (um dono por recurso) e andam pelo mapa com **pathfinding A\***.
- Mineradores descem até a caverna, procuram o veio, mineram e voltam ao depósito.
- **Fome da vila**: a Fazenda produz trigo e a Cozinha transforma em pão.
- **Colônias**: um Núcleo Avançado em outra ilha, com trabalhadores e guarnição próprios.
- **Economia**: Feira com moedas, preços de mercado, contratos de profissionais e venda de equipamentos.

### Combate e personagem
- **5 classes**: Guerreiro, Arqueiro, Ladino, Mago e Invocador. Cada uma tem habilidades com efeitos visuais.
- O Invocador aprende a invocar os monstros que derrota.
- Personagem em camadas (corpo, cabelo, roupa e armadura) montado por código. O equipamento aparece no boneco.
- XP, níveis, árvore de atributos, **conjuntos de armadura** com bônus e mais de 8 tipos de minério e barra.
- **Waves e chefes**: Rei Slime, Rei Esqueleto, Morcego Caveira, Rei Sombrio e chefes do pack Franuka. A dificuldade se adapta à força da vila e ao número de jogadores.
- **Esquadrões**: os soldados podem defender, seguir o jogador ou patrulhar. O curandeiro vai até os feridos durante a luta.

### Progressão
- **Árvore de tecnologia** (inspirada em Forager e Nova Lands): construções, receitas, ilhas e profissões são liberadas por pesquisa.
- Bestiário, dicas de primeiro uso, tutorial em pop-ups e ajuda completa (F1).

### Multiplayer cooperativo
- **Coop online** pelo navegador: o anfitrião cria uma sala, mostra o código e os amigos entram com ele.
- **Servidor autoritativo** (o anfitrião) com sincronização parcial da vila, previsão local e permissões para os convidados.
- O convidado pode construir, pesquisar, minerar, viajar e entrar nas cavernas, e todos veem as mesmas mudanças.

### Plataformas
- **Teclado e mouse**, **controle (gamepad)** e **celular** (joystick e botões na tela, só no celular).
- Save automático no navegador, com vários slots e a opção de "voltar ao último dia vivo".

## 🕹️ Controles (teclado)

| Tecla | Ação |
|---|---|
| WASD / setas | Andar (subir na porta da Mina entra na caverna) |
| E | Coletar / minerar |
| J ou clique esquerdo | Atacar |
| K, clique direito e Espaço | Habilidades |
| B | Construir |
| Tab | Janela da Vila |
| C / H / P / U | Fabricar / Pesquisar / Atributos / Melhorar |
| I | Mochila |
| G / F | Pegar do / guardar no depósito |
| V | Comer |
| Z | Dormir |
| F1 | Ajuda |
| Esc | Pausa |

## 🚀 Como rodar

> **Sobre a arte:** este repositório é a vitrine pública do projeto. Os sprites vêm de packs pagos (Smallburg e Franuka), cujas licenças proíbem redistribuir os arquivos. Por isso, aqui cada imagem foi trocada por uma imagem transparente do mesmo tamanho: **todo o código está aqui**, mas o jogo roda sem os desenhos. As capturas de tela acima mostram o jogo completo.

Requisito: [Node.js](https://nodejs.org) 18 ou mais novo. O servidor não usa nenhuma dependência externa.

```bash
node servidor.js
```

Depois abra `http://localhost:3000` no navegador (ou a porta definida em `PORT`).

## 🛠️ Tecnologias e decisões técnicas

- **JavaScript puro + Canvas 2D**: um único arquivo `jogo.html`, sem frameworks nem build.
- **Node.js** com **WebSocket** implementado à mão em `servidor.js`, sem pacotes npm.
- **Pathfinding A\*** numa grade de 8 px com cache, usado por NPCs e monstros.
- **Geração procedural**: ilhas por elipses com ruído e cavernas por autômato celular com semente fixa. O mapa é o mesmo para todos os jogadores do coop.
- **Desenho preguiçoso**: cada ilha e cada caverna tem a própria imagem, criada só quando aparece. A câmera mostra apenas a região atual.
- **Dados em tabelas** (itens, receitas, tipos de inimigo, waves, tecnologias), no estilo dos *Resources* da Godot.
- **Música e efeitos sonoros gerados por código** (Web Audio).
- **Segurança do online**: o servidor impede que alguém se passe por outro jogador, limita tamanho e ritmo das mensagens, recusa conexões de outros sites e envia cabeçalhos de segurança (CSP). Há um teste com 13 ataques simulados em `ferramentas/teste-seguranca.js`.
- Testes automatizados com **Playwright**: simulações de dias inteiros, *fuzz*, save/load e coop com dois navegadores comparando o estado do anfitrião e do convidado.

## 📁 Estrutura

```
jogo.html          o jogo inteiro (código + imagens embutidas)
servidor.js        servidor HTTP + WebSocket das salas do coop
package.json       configuração para o Render
docs/TAREFAS.md    diário de desenvolvimento, etapa por etapa
docs/ESTRUTURA.md  mapa técnico do código, etapa por etapa
docs/imagens/      capturas de tela
```

## 📜 Histórico de desenvolvimento

O jogo foi feito em **mais de 150 etapas** pequenas, cada uma implementada, testada e documentada. O detalhe completo está em [`docs/TAREFAS.md`](docs/TAREFAS.md). Resumo das fases:

| Fase | Etapas | O que entrou |
|---|---|---|
| **Primeiros passos** | 0–13 | Personagem andando na ilha, árvores, corte de madeira, casa, dia/noite, primeiro slime, ataque, waves, lenhador e guarda automáticos, save e controles de celular |
| **A. Sobrevivência** | 14–17 | Árvores que renascem, vida do jogador e dos NPCs, habitantes e estruturas de profissão, pedras |
| **B. Itens e crafting** | 18–21b | Tabela de itens, depósito da vila, receitas, equipamentos com atributos, estruturas com níveis |
| **C. Personagem e classes** | 22–29 | Personagem em camadas, criação de personagem, 5 classes, arco, magia, invocações, habilidades, XP e atributos |
| **D. Tecnologia** | 30–31 | Árvore de tecnologia que libera construções, receitas e ilhas |
| **E. Profissões** | 32–40 | Minerador, agricultor, ferreiro, quartel, arqueiro, curandeiro, central de tarefas e esquadrões |
| **F. Defesa** | 41–46 | Muralhas e portões, novos inimigos por dados, chefes a cada 5 waves, balanceamento dinâmico |
| **G. Mundo** | 47–56 | Mundo com 7 ilhas e biomas (deserto, neve, pântano, vulcão, sombras), expedições, automação, som e música |
| **H. Multiplayer** | 57–62 | Coop com anfitrião e convidado, servidor WebSocket, mouse e controle, ajuda e tutorial |
| **Minérios e visual** | 63–67 | Novos minérios e equipamentos, Mina nova, rotas de NPC sem colisão, construção pelo mouse |
| **Vila viva** | 68–76 | Fazenda e Cozinha com fome, HUD limpo, janela da Vila, **colônias**, monstros e chefes do pack Franuka, desempenho |
| **Economia** | 77–87 | Tecnologia redesenhada, **Feira e moedas**, pesca, cais, preços de mercado, equilíbrio de combate, demolir e mover |
| **Polimento de portfólio** | 88–98 | Chat, reviver no coop, dicas de primeiro uso, aptidões dos NPCs, novo ritmo do dia, Mina em cada ilha |
| **Coop de verdade** | 99–125 | Coop pela internet revisado, convidado igual ao anfitrião, permissões, online mais fluido, proteção contra perda de mundo, busca de bugs |
| **Interface e plataformas** | 126–143 | Pack de UI, NPCs andando de forma natural, **controles mobile**, tela cheia, **gamepad**, dificuldade por número de jogadores, efeitos das habilidades |
| **Equilíbrio e ícones** | 144–153 | Ferreiro e carvão, Feira balanceada, ícones redesenhados, save mais robusto, limite de moradores |
| **Mundo maior e mais leve** | 154–157 | Pacote de equilíbrio, construir em outras ilhas, **ilhas criadas sob demanda**, balanceamento com simulação de 16 dias |
| **Subterrâneo** | 158 | **Cavernas** em cada ilha pela Mina, mineradores trabalhando dentro delas, ilha principal maior, ilhas vizinhas escondidas |
| **Segurança** | 160 | Servidor online protegido contra falsificação de jogador, enxurrada de mensagens e conexões de outros sites |
| **Nome oficial** | 159 | O jogo passa a se chamar **Hearthisle** e ganha uma vitrine pública sem os assets pagos |

## 🎨 Créditos

- Cenários, personagens, interface e caverna: packs **Smallburg**.
- Monstros e chefes: **Franuka** ([franuka.itch.io](https://franuka.itch.io)).
- Os assets são usados no jogo conforme as licenças dos packs, que **proíbem redistribuí-los**. Por isso eles ficam só no repositório privado; a vitrine pública leva o código sem a arte.
- Código, design do jogo, sons e música: desenvolvidos para este projeto.
