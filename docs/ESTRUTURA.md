# ESTRUTURA DO PROJETO

Última atualização: 24/11/2026 (Etapa 17 concluída)

## Regras (valem para você e para a IA)
1. Tudo o que existe está listado aqui. Se não está listado, não existe: pergunte antes de inventar.
2. Sempre que adicionar uma seção, função ou asset, atualize este documento.
3. O jogo é UM arquivo: `jogo.html`. O código é dividido em seções com comentários. Cada mudança entra na seção certa.
4. Os assets originais completos ficam no ZIP original (`assets.zip`). Só entra no jogo o que for usado, embutido em base64.

## Configuração
- HTML5 Canvas + JavaScript puro, sem bibliotecas
- Tela interna 640x360, esticada na página com `image-rendering: pixelated` (pixel perfeito)
- Tiles: 16x16 px. Personagem: quadros de 64x64 px (o boneco tem uns 14 px de altura no centro do quadro). Pés no ponto (32, 38) do quadro.

## Controles atuais
Setas ou WASD: andar. Shift: correr. E (segurar perto de uma árvore): cortar. B: ligar/desligar o modo construção. Q (ou Tab): trocar o que será construído (Casa 15 madeira, Cabana do Lenhador 10, Base da Guarda 20). No modo construção: Espaço ou Enter confirma, B ou Esc cancela. T (segurar): acelera o tempo 20 vezes, para testar. Espaço ou J: atacar (fora do modo construção; dentro dele, Espaço confirma a casa). R: recomeçar depois da derrota. N duas vezes: apagar o jogo salvo e recomeçar. Z: dormir até o amanhecer (só de noite, depois da wave). Com o aviso na tela: 1 dormir, 2 continuar. No celular: joystick e botões na tela (sem botão de acelerar o tempo nem de apagar o save). X: inverte as linhas esquerda/direita do personagem.

## Organização do `jogo.html`
| Seção (comentário no código) | O que tem |
|---|---|
| Configuração | Constantes: tamanhos, `FONTES` (imagens em base64), `ANIMS`, posições dos tiles |
| Preparação | `tela`, `ctx`, `carregarImagens()` |
| Mapa | Matriz `mapa` (0 água, 1 grama, 2 areia), lista `arvores`, `plantarArvores()` (semente fixa), `batendoNaArvore()`, lista `casas`, `batendoNaCasa()`, objeto `nucleo` (`x`, `y`, `vida`), `batendoNoNucleo()`, `bloqueado()` (água, troncos, casas e núcleo), `montarMapa()` |
| Jogador | Objeto `jogador`, teclado, `atualizar(dt)` (movimento, colisão, corte, animação) |
| Corte de árvores | `ALCANCE` (22 px), `TEMPO_CORTE` (1,5 s), `CORTE` (alvo e progresso), `avisos` (textos flutuantes), `arvoreMaisProxima()`, `derrubarArvore()` (remove a árvore e guarda +3 madeira no inventário) |
| Ataque do jogador | `ATAQUE` (6 quadros a 16 por segundo, dano no quadro 2, dano 2, alcance 30 px, largura 18 px de cada lado, recuo de 0,15 s), objeto `ataque` (`ativo`, `tempo`, `acertou`, `fila`, `dir`), `atacar()` (liga o ataque; se há slime a menos de 40 px, o cavaleiro vira para o mais próximo; um aperto durante o golpe fica na fila), `aplicarGolpe()` (fere e empurra os slimes numa faixa à frente do jogador). Durante o golpe o personagem fica parado e não corta árvore |
| Inimigos e waves | `TIPOS_INIMIGO` (slime, esqueleto, morcego: vida, velocidade, dano, intervalo, alcance, pés, animações, `voa`), `WAVES` (tabela de ajuste: `base`, `porWave`, `marcoACada`, `bonusMarco`, `maxInimigos`, `fracaoNovo`, `intervaloSpawn`, `tempoMaxSpawn`, `antiTrava`, `metaVitoria`, `desbloqueios`), `WAVE` (estado: `numero`, `estado`, `fila`, `total`, `concluidas`, `abates`), `inimigos` (lista; cada um tem `tipo`, `x`, `y`, `vida`, `estado` = `andar`/`atacar`/`morrer`), `derrota`, `criarInimigo()`, `pontoDeNascimento(t)` (terrestres: grama a 150 px ou mais do núcleo; morcegos: borda do mapa), `ferirInimigo()`, `moverInimigo()`, `destravarInimigo()` (se um inimigo fica preso por mais de 6 s, reaparece perto do núcleo), `atualizarInimigos(dt)`, `dadosDaWave(n)` e `comporWave(n)` (quantidade e tipos), `vivos()`, `restantes()`, `iniciarWave()`, `concluirWave(motivo)`, `atualizarWave(dt)` (libera a fila aos poucos), `aoMudarFase(fase)` (noite inicia a wave; amanhecer encerra a wave e os inimigos recuam) |
| Habitantes, casas e estruturas de profissão | `CIVIL` (vida 15, velocidade 28, raios de passeio), `CASA_VAGAS` (2), tabela `ESTRUTURAS` (casa 15 madeira; Cabana do Lenhador 10, dá a profissão de lenhador; Base da Guarda 20, dá a profissão de guarda), `ORDEM_ESTRUTURAS`, `NOMES`, `EMBLEMAS` (placas 9x9 desenhadas por código: machado e escudo), `civis` (habitantes sem profissão, com ou sem casa), `construcoes` (casas e estruturas: `tipo`, `x`, `y`, `trabalhador`), `variantes` e `criarVariantes()` (a mesma casa de madeira com cor e placa próprias; arte provisória), `todosHabitantes()`, `moradoresDe()`, `vagasLivres()`, `criarCivil()`, `chegarViajante()` (um viajante por dia e um no início do jogo; no máximo 2 sem casa; cada um tem nome e id), `alojarSemTeto()` (quem está sem casa vai para a casa mais perto com vaga, inclusive vaga aberta depois de uma morte), `atribuirProfissoes()` e `promover()` (cada estrutura de profissão sem trabalhador chama o habitante sem profissão que mora numa casa e está mais perto), `passear()`, `atualizarCivis(dt)` (sem casa: vaga perto do núcleo, mesmo à noite; com casa: passeia de dia e se abriga à noite). Se o trabalhador morre, a vaga da estrutura reabre e outro habitante sem profissão a ocupa. `rotuloConstrucao()` mostra nome e ocupação quando o jogador chega perto; habitantes sem profissão mostram "Sem casa" ou "Sem profissão" |
| Vida dos NPCs e alvos dos inimigos | `LENHADOR.vida` (20), `GUARDA.vida` (40), `CIVIL.vida` (15), `NPC_REGEN` (cura 1,5 por segundo depois de 6 s sem dano; vale para habitantes, lenhadores e guardas), `INIMIGO_AGRO` (55 px) e `agro` por tipo (slime 45, esqueleto 60, morcego 70). Cada NPC tem `vida`, `vidaMax`, `pisca`, `ultimoDano`. `candidatosAlvo()` (jogador vivo, guardas, lenhadores e habitantes fora de casa), `alvoValido()`, `ferirAlvo()`, `ferirNpc()` (o habitante que chega a 0 some com o aviso "<nome> caiu!"; se tinha profissão, a vaga da estrutura reabre), `regenerarNpc()`, O inimigo persegue o mais perto dentro do seu `agro`, mantém o alvo até ele se afastar além de 1,6 vezes o `agro`, e sem ninguém por perto vai ao núcleo (o anti-travamento só vale na ida ao núcleo). NPCs feridos piscam e mostram barra de vida. A vida dos NPCs entra no save |
| Dormir depois da wave | `DORMIR` (`oferta`), `podeDormir()` (noite, sem wave ativa, jogador vivo), `dormir()` (pula para o início do amanhecer, ou seja t = 0,9, e recupera a vida), `continuarNoite()`, `BOTOES_OFERTA` (botões do aviso, clicáveis com mouse ou toque na tela). Ao derrotar a wave ainda de noite, o jogo pausa e pergunta: 1 dormir ou 2 continuar jogando na noite sem inimigos. Quem continua pode dormir depois com Z (ou o botão Dormir no celular). Wave encerrada pelo amanhecer não pergunta nada. A oferta não entra no save: ao recarregar na noite sem wave ativa, Z ainda funciona |
| Vida do jogador | `VIDA_JOGADOR` (vida 100, regenera 2 por segundo depois de 6 s sem dano, 4 s caído, perde 25% da madeira, 2 s de invulnerabilidade ao renascer), `INIMIGO_AGRO` (55 px: o inimigo larga o núcleo e persegue o jogador; solta se ele se afastar mais de 88 px), campos novos em `jogador` (`vida`, `estado` = `vivo`/`morto`, `pisca`, `ultimoDano`, `tMorto`, `invul`), `ferirJogador(dano)`, `morrerJogador()`, `renascerJogador()` (volta perto do núcleo), `atualizarVidaJogador(dt)`. Caído: sem controle, sem desenhar o personagem, tela escurecida com contagem. HUD: barra "Vida" no canto superior direito e clarão vermelho ao levar dano. A vida entra no save (o estado caído não) |
| Árvores que renascem | `TEMPO_RENASCER` (90 s), lista `brotos` (`x`, `y`, `tipo`, `tempo`), `removerArvore(a)` (usada pelo jogador e pelo lenhador: tira a árvore e cria o broto), `lugarLivreParaArvore(b)` (chão firme, sem casa, núcleo, árvore, jogador, NPC ou inimigo por perto), `atualizarBrotos(dt)` (quando o tempo acaba a árvore volta; se o lugar estiver ocupado, tenta de novo em 3 s), `desenharBroto()` (árvore pequena que cresce). O broto não bloqueia a passagem e não pode ser cortado. Entra no save |
| NPCs: lenhador | `LENHADOR` (vida 20, velocidade 34, 3 s por árvore, 3 madeira por árvore, distâncias, tempo máximo preso 5 s), lista `npcs` (só os que têm a profissão de lenhador; campos: `id`, `nome`, `casa` (onde mora), `posto` (a Cabana onde trabalha), `x`, `y`, `dir`, `estado`, `alvo`, `progresso`, `carga`, `vida`), `novoLenhador()`, `andarNpc()` (anda e contorna obstáculos), `escolherArvore()` (a mais perto que ninguém reservou), `npcPreso()` (anti-travamento), `atualizarNpcs(dt)`. Estados: `dentro` (escondido na casa onde mora), `procurar`, `ir`, `cortar`, `voltar` (leva a madeira ao núcleo e ela entra no inventário do jogador; se estiver cheio, espera), `casa` (corre para casa ao entardecer). Sai de casa só de dia. Se o jogador cortar a árvore dele, ele escolhe outra |
| NPCs: guarda | `GUARDA` (vida 40, velocidade 46, zona de defesa 170 px ao redor do núcleo, alcance 20, dano 2, golpe de 6 quadros a 14 por segundo com dano no quadro 2, intervalo 0,5 s), lista `guardas` (só quem tem a profissão de guarda, com `posto` = a Base da Guarda), `novoGuarda()`, `posicaoDoPosto(g)` (de pé na frente da sua Base), `virarPara()`, `golpeDoGuarda()`, `atualizarGuardas(dt)` (escolhe o inimigo mais perto dentro da zona de defesa do núcleo, anda até ele e golpeia; sem inimigos volta ao posto; se travar, volta ao posto). Ficam de pé dia e noite |
| Dia e noite | `DURACAO_CICLO` (120 s reais por dia de 24 h), objeto `TEMPO` (`t` de 0 a 1, `dia`, `fase`), `mensagem` (aviso grande), `faseDoDia(t)`, `ehNoite()` (para as waves), `avancarTempo(dt)` |
| Construção | `construindo` (modo ligado), `tipoConstrucao` (o que será construído), `trocarConstrucao()` (Q), `posicaoFantasma()` (à frente do jogador, grade de 8 px), `lugarValido()` (só grama, sem árvore, sem outra construção, sem o jogador no meio e sem a imagem cobrir o núcleo; todas as estruturas têm o mesmo tamanho por enquanto), `alternarConstrucao()` (exige madeira para pelo menos a mais barata), `confirmarConstrucao()` (gasta a madeira do tipo escolhido; ao construir uma casa, quem estava sem casa se muda) |
| Inventário | `ESPACOS` (6), `MAX_PILHA` (99), lista `inventario` (cada espaço é `null` ou `{ id, qtd }`), `icones` (um ícone 16x16 por item), `cabeNoInventario(id, qtd)`, `adicionarItem(id, qtd)`, `quantidadeDe(id)`, `removerItem(id, qtd)` |
| Desenho | `desenhar()`: câmera, mapa, depois árvores e jogador ordenados pela posição vertical (quem está mais embaixo fica na frente); `desenharArvore()` (a árvore treme ao ser cortada), `desenharIluminacao()` (escurece a tela e dá um tom laranja no pôr do sol e no amanhecer), `suave()`, `desenharRelogio()` (relógio, aviso antes da noite e aviso grande ao mudar de fase), `desenharNucleo()` (fonte animada, 4 quadros a cada 160 ms; barra de vida só quando ferida), `desenharSlime()`, `barra()` (barra de vida pequena), HUD do núcleo e contador de slimes no canto superior esquerdo, tela de derrota, `desenharCasa()` (com transparência para o fantasma; no modo construção a área da base fica verde se pode e vermelha se não), `texto()` (texto com contorno), `desenharInterface()` (dica E: cortar ou Inventário cheio, barra de progresso, avisos), `desenharHotbar()` (barra de 6 espaços na parte de baixo da tela, com ícone e quantidade), `criarIconeMadeira()` (ícone de tronco desenhado por código) |
| Desenho (NPC) | `desenharGuarda()` (sprite parado, andando ou golpeando) e `desenharLenhador()` (sprite andando ou parado, balanço e lascas ao cortar, barra de progresso, ícone de madeira na cabeça quando carrega). HUD: linhas "Lenhadores: N" e "Guardas: N/casas" abaixo da linha da wave |
| Controles para celular | HTML `#toque` (joystick `#joy` e botões `#bAtacar`, `#bCortar`, `#bCasa`, `#bGuarda`, `#bCorrer`) com CSS próprio; `tecla(codigo, baixo)` (manda um evento de teclado de mentira, assim o jogo usa a mesma lógica do teclado), `ligarControlesDeToque()` (adiciona a classe `toque` no `body`; chamada em telas de toque ou no primeiro toque), `prepararBotoes()`. Joystick: arrastar vira as setas (zona morta no centro). Atacar: toque rápido (vira OK no modo construção e Reiniciar na derrota). Cortar: segurar. Casa: liga e desliga o modo construção (vira X). Guarda: recruta. Correr: liga e desliga a cada toque. Em modo toque o título e o texto de ajuda somem e a tela ocupa a altura toda. Eventos de ponteiro (`pointer`), então funciona com vários dedos ao mesmo tempo |
| Salvar e carregar | `CHAVE_SAVE` (`meujogo.save`), `VERSAO_SAVE` (2), `salvarJogo()` (guarda no `localStorage`: jogador e sua vida, inventário, árvores, brotos, construções com o tipo, habitantes sem profissão, lenhadores e guardas (nome, id, vida, casa e posto, por índice da lista de construções), vida do núcleo, hora, dia, wave, abates, `proxId`), `carregarJogo()` (lê e confere tudo antes de aplicar; save estranho ou de versão antiga é ignorado), `pedirNovoJogo()` (tecla N duas vezes em 3 s). Salva a cada 5 s, ao trocar de aba e ao fechar. Não salva inimigos nem estados passageiros. Na derrota o save é apagado. Tudo em `try/catch` |
| Ciclo | `ciclo()` com `requestAnimationFrame`; início do jogo |

## Assets embutidos no jogo
| Nome em `FONTES` | Origem | Detalhes |
|---|---|---|
| `idle` | Dungeon pack, `premades/classes/knight/premades_knight_idle.png` | 128x256: 2 quadros por linha, 4 linhas |
| `walk` | idem, `..._walk.png` | 384x256: 6 quadros por linha, 4 linhas |
| `run` | idem, `..._run.png` | 256x256: 4 quadros por linha, 4 linhas |
| `arvores` | Village pack, `tileset_v2/treesn_bushes_seasons.png` | 512x272, 4 linhas de estações com 64 px de distância. Usada a linha de verão (y a partir de 64). Tipos em `TIPOS_ARVORE`: cone (183,96,17,31), redonda (148,98,23,29), cilindro alto (120,96,15,31). Há também uma árvore grande (230,80,34,44) e 4 arbustos (x 288 a 384, y 96) ainda não usados |
| `iconesUI` | UI pack, `icons/16x16_game_icons.png` | 128x64, células de 16x16 (8 colunas, 4 linhas). Usado só o ícone de relógio em (16, 16). Há também coração, moeda, sol, folha, poções e outros ainda não usados |
| `objetos` | Village pack, `tileset_v2/SmallBurg_outside_assets.png` | 512x478. Usada só a fonte animada (núcleo): 4 quadros de 24x25 em (20, 372), (52, 372), (84, 372), (116, 372). A mesma folha tem cercas, pontes, flores, pedras, bancos, postes de luz, placas e uma fonte cinza (linha y=420), ainda não usados |
| `slimeAndar` | Dungeon pack, `enemies/slimes/green/walk/slime_green_walk.png` | 256x256: 4 quadros por linha, 4 linhas. Usada a linha 2 (de frente). O slime ocupa uns 14x8 px no centro; os pés ficam em (32, 34) do quadro |
| `slimeAtacar` | idem, `attack/slime_green_attack.png` | 320x256: 5 quadros por linha (o quadro 3 é o bote). Linha 2 |
| `slimeMorrer` | idem, `death/slime_green_death.png` | 512x128: 8 quadros por linha, 2 linhas. Usada a linha 0 |
| `esqueletoAndar` | Dungeon pack, `enemies/skeletons/skeleton/` (walk) | 256x256: 4 quadros por linha, 4 linhas. Linha 2. Pés em (32, 40) |
| `esqueletoAtacar` | idem (attack) | 384x256: 6 quadros por linha |
| `esqueletoMorrer` | idem (death) | 512x128: 8 quadros |
| `morcegoAndar` | `enemies/bats/bat/` (walk) | 256x256: 4x4. Pés em (32, 29). Voa |
| `morcegoAtacar` | idem (attack) | 320x256: 5 quadros por linha |
| `morcegoMorrer` | idem (death) | 512x128: 8 quadros |
| `npcIdle` | Village pack, `premades/premade_05/character_premade_05_idle.png` | 128x256: 2 quadros por linha, 4 linhas (mesmo formato do cavaleiro). Pés em (32, 38) |
| `npcAndar` | idem, `..._walk.png` | 384x256: 6 quadros por linha, 4 linhas |
| `guardaIdle` | Dungeon pack, `premades/classes/rogue/premades_rogue_idle.png` | 128x256, mesmo formato do cavaleiro. Pés em (32, 38) |
| `guardaAndar` | idem, `..._walk.png` | 384x256 |
| `guardaAtaque` | idem, `premades_rogue_slash_1.png` | 384x256: 6 quadros por linha; o golpe cai no quadro 2 |
| `civilIdle` | Village pack, `premades/premade_01/character_premade_01_idle.png` | 128x256, mesmo formato do cavaleiro. Aparência do habitante sem profissão. Pés em (32, 38) |
| `civilAndar` | idem, `..._walk.png` | 384x256 |
| `ataque` | Dungeon pack, `premades/classes/knight/premades_knight_slash1.png` | 384x256: 6 quadros por linha, 4 linhas (0 direita, 1 esquerda, 2 baixo, 3 cima). O arco branco já faz parte da imagem; o arco fica completo nos quadros 2 e 3. Existe também `premades_knight_slash2.png` (mesmo formato, outro golpe), ainda não usada |
| `casa` | Village pack, `premades/houses/premade_houses_wood_house.png` | 128x128. Usado o recorte (28, 16, 72, 97). A parede toca o chão na linha 94 do recorte; a porta fica no centro. Existe também `premade_houses_pink.png` (128x128) ainda não usada |
| `interface` | UI pack, `ui_grids/grids.png` | 256x160. Usado só o espaço simples de 18x18 em (15, 15). Há também espaços de 26x26 em (51,19), (99,19) e outros |
| `terreno` | Village pack, `tileset_v2/terrain/smallburg_terrain_summer.png` | 1008x399, grade 16x16. Usados: grama (coluna 2, linha 2), água (17, 2), areia (17, 10) |

Linhas do personagem: lado, lado, frente, costas. No jogo atual: esquerda = linha 1 (índice 1), direita = linha 0, baixo = linha 2, cima = linha 3.

## Números do combate e das waves (provisórios, ajustáveis em `TIPOS_INIMIGO` e `WAVES`)
| Item | Valor |
|---|---|
| Vida do núcleo | 200 |
| Slime: vida / velocidade / dano / intervalo | 3 / 22 / 6 / 1,2 s |
| Esqueleto: vida / velocidade / dano / intervalo | 5 / 26 / 10 / 1,5 s |
| Morcego (voa): vida / velocidade / dano / intervalo | 2 / 48 / 4 / 0,9 s |
| Ataque do jogador: dano / alcance / largura | 2 / 30 px / 18 px para cada lado |
| Tamanho da wave | 1 + número da wave; a cada 5 waves (marco) multiplica por 1,3; máximo 40 |
| Novos tipos | esqueleto na wave 6, morcego na wave 11 (cerca de 40% da wave é o tipo novo) |
| Fim da wave | todos derrotados, ou amanhecer |
| Meta | mensagem ao chegar na wave 6; o jogo continua |

Outras cores de slime disponíveis (azul, vermelho, amarelo) e as animações `idle`, `hit` e `attack special` estão em `enemies/slimes/<cor>/` e ainda não foram usadas.

## Fases do dia
| t | Hora do jogo | Fase | Tela |
|---|---|---|---|
| 0 a 0,5 | 06:00 a 18:00 | dia | clara |
| 0,5 a 0,6 | 18:00 a 20:24 | entardecer | escurece, tom laranja, aviso com contagem |
| 0,6 a 0,9 | 20:24 a 03:36 | noite | escura (azul) |
| 0,9 a 1 | 03:36 a 06:00 | amanhecer | clareia, tom laranja |

O jogo começa em t = 0,05 (cerca de 07:12 do dia 1).

## Itens do jogo
| id | Nome | Ícone | Origem |
|---|---|---|---|
| `madeira` | Madeira | tronco 16x16 | Desenhado por código (`criarIconeMadeira()`). Os packs não têm ícone de madeira |

## Onde estão os outros assets (no ZIP original, dentro da pasta `assets/`)
| O quê | Caminho |
|---|---|
| Personagens prontos (cavaleiro, mago, ladino) | `Smallburg_dungeon_pack_v2.13/premades/classes/{knight,mage,rogue}/` (idle, walk, run, jump, roll, slash1, slash2, death_fall, death_blast, special_weapon_1 a 6) |
| Personagens prontos do Village (10) | `SmallBurg_village_pack_v3.18.1_commercial/premades/premade_01` a `premade_10` |
| Slimes (azul, verde, vermelho, amarelo) | `Smallburg_dungeon_pack_v2.13/assets/enemies/slimes/<cor>/` (idle, walk, attack, attack special, hit, death) |
| Esqueletos | `.../enemies/skeletons/skeleton/`, `skeleton_archer/` (só idle e walk), `skeleton king/` (attack, death, hit, idle, special, walk) |
| Morcegos | `.../enemies/bats/bat/` e `skull bat/` |
| Machado, picareta, enxada | `SmallBurg_farm_pack_v3.18/assets/character/tools_axe`, `tools_pickaxe`, `tools_hoe` (camadas de personagem, 448x256) |
| Pinheiro | `SmallBurg_farm_pack_v3.18/assets/woodcutting/pine_tree/` |
| Minérios e gemas | `SmallBurg_farm_pack_v3.18/assets/mining/` e `Smallburg_mine_pack_v1.16/assets/mining/` |
| Casas | `SmallBurg_village_pack_v3.18.1_commercial/assets/housing/` |
| Interface (barras, hotbar, inventário) | `SmallBurg_UI_pack_v1.15/assets/` |

**Ignorar:** pastas `old`, `_olds`, `_undone`, `old version`, `__MACOSX`, arquivos `.DS_Store`, e os packs Fishing e Diving (por enquanto).

## Lacunas conhecidas
Sem áudio; sem torres e muralhas defensivas encontradas; biomas só com estações do ano e praia.

## Licença
- Village pack: uso comercial permitido, proibido redistribuir ou revender os arquivos e usar em NFT.
- Demais packs: uso comercial exige a licença comercial comprada na loja de origem. Confirmar que é a que foi comprada.
- Não publique os arquivos de assets soltos em repositório público.

## Geometria por estrutura (ajuste da Cabana do Lenhador)
- Cada item de `ESTRUTURAS` tem seu próprio `geo` ({sw, sh, base, meiaLargura, alturaBase}); a função `geoDe(tipo)` devolve esse valor. Colisão, posição do fantasma, validação de lugar, rótulos e desenho usam `geoDe`, então estruturas de tamanhos diferentes funcionam.
- Casa (2 moradores) e Base da Guarda: 72x97 (`CASA`). Cabana do Lenhador: 40x77, montada em `criarVariantes()` fatiando a imagem da casa (cortes verticais [0,8],[24,48],[64,72] e parte de baixo desde a linha 44).
- Tintas: lenhador sem tinta (cores originais, nítida); Base da Guarda com azul leve (alfa 0.2). Emblema 11x11 na fachada.
- `lugarValido` agora também impede que a imagem de uma construção cubra a de outra.

## Vagas por estrutura e "a estrutura vira a casa"
- Cada item de `ESTRUTURAS` tem `vagas`: Casa 2, Cabana do Lenhador 1, Base da Guarda 3. `vagasLivres(e)` = vagas menos os habitantes cuja `casa` é essa estrutura. Novas profissões só precisam definir `vagas` e `geo`.
- Ao receber a profissão (`promover`), a `casa` do habitante passa a ser a estrutura de profissão; a casa anterior fica com vaga e é ocupada por quem está sem casa (`alojarSemTeto`).
- `atribuirProfissoes` enche todas as vagas de cada estrutura, pegando o habitante sem profissão (com casa) mais perto.
- Cada guarda da base ocupa um lugar diferente do posto (`posicaoDoPosto` espalha por índice). O campo `trabalhador` não existe mais: a ocupação é calculada pelos habitantes.
- Base da Guarda: 96x97, montada em `criarVariantes()` repetindo trechos lisos do telhado e da parede ao lado da porta. Rótulo mostra ocupação (ex.: "Base da Guarda: 2/3").
- Save: continua versão 2; a validação aceita `casa` de qualquer tipo.

## Etapa 17: pedras e mineração
- `pedras` (lista `{x, y, tipo, rocha:true}`) gerada por `plantarPedras()` com semente fixa (777): 24 pedras na grama, longe de árvores, do início e do núcleo. Sprites do pack da mina (`mining_ores_with_shadows.png`, recortadas numa folha de 5 quadros de 16x16, embutida em `FONTES.pedras`: 0 e 1 grandes, 2 e 3 pequenas, 4 ícone).
- Pedra bloqueia o caminho (`batendoNaPedra` dentro de `bloqueado`) e impede construir em cima (`lugarValido`).
- `recursoMaisProximo()` escolhe a árvore ou pedra mais perto; `infoRecurso()` devolve item, quantidade, tempo e verbo: madeira (3, 1,5 s, "cortar") ou pedra (2, 2,5 s, "minerar"). A mesma barra de progresso e a mesma tecla E servem para os dois.
- `quebrarPedra` guarda `pedrasQuebradas`; `atualizarPedras` devolve a pedra após 150 s (`TEMPO_PEDRA_VOLTA`), esperando se algo estiver em cima.
- Item `pedra` no inventário (ícone criado por `criarIconePedra`). Save: campos opcionais `pedras` e `pedrasQuebradas` (saves antigos continuam válidos e ganham as pedras do mapa novo). Ainda não há ferramenta exigida: picareta entra na Etapa 20.

## Etapa 18: tabela de itens e mochila
- `ITENS` (tabela): cada item tem `nome`, `tipo` (recurso, ferramenta, arma, armadura, comida), `pilha` (máximo por espaço), `desc` e atributos opcionais (`dano`, `defesa`, `slot`, `cura`, `bonus`, `perde`, `futuro`). Hoje obtíveis: madeira e pedra. `futuro: true` = machado, picareta, espada, arco, cajado, capacete, peitoral e pão já existem na tabela, mas só entram no jogo nas Etapas 20, 21, 25, 26 e seguintes.
- Todas as funções do inventário usam `pilhaDe(id)` (não existe mais `MAX_PILHA`); `adicionarItem` rejeita id que não esteja na tabela; itens com pilha 1 ocupam um espaço cada.
- `perde: true` (madeira, pedra) define o que se perde ao morrer; equipamentos e comida não se perdem.
- Save: a validação aceita só ids que existem em `ITENS` e quantidade até a pilha do item (save com id inválido é ignorado).
- Ícones: `criarIcones()` usa o ícone de madeira e de pedra e, para os demais, um ícone provisório (quadrado colorido por tipo com a inicial).
- Mochila: tecla **I**, ou clique/toque na barra de itens (também fecha). `desenharMochila()` lista os 6 espaços com nome, quantidade, tipo e descrição.

## Etapa 19: depósito da vila
- `deposito` (objeto id→quantidade, máximo 999 por item, `DEPOSITO`) é o estoque compartilhado, ligado ao núcleo. Está separado da mochila e não se perde ao morrer.
- Perto da fonte (`pertoDoDeposito`, raio 38): **F** guarda todos os recursos da mochila (`guardarTudo`); **G** pega até 20 de cada recurso que couber (`pegarDoDeposito`). No celular aparecem os botões "Guardar" e "Pegar" só perto da fonte. Aparece a dica "F: guardar G: pegar".
- O lenhador entrega a madeira direto no depósito (não usa mais a mochila do jogador); se o depósito estiver cheio ele espera.
- Construir usa `totalDe('madeira')` (mochila + depósito) e `gastar()` tira primeiro da mochila e depois do depósito. Futuras receitas devem usar `totalDe`/`gastar`.
- HUD: linha "Depósito: madeira X pedra Y". Save: campo opcional `deposito`, validado (ids da tabela `ITENS`, quantidades 0..999); save sem o campo continua válido.

## Etapa 20: bancada de fabricação e receitas
- `BANCADA` ({x, y, w:30, h:25}): forja do pack da fazenda (`smelting_furnaces_rocks`, 5 quadros com fogo animado, embutida em `FONTES.bancada`). Posição escolhida uma vez por `colocarBancada()`: ponto de grama livre mais perto da fonte. Bloqueia a passagem (`batendoNaBancada`) e impede construir em cima.
- `RECEITAS` (tabela): `{ item, custo: {madeira, pedra} }`. Hoje: machado (5 madeira + 3 pedra), picareta (5+5), espada (3+8), arco (10 madeira), cajado (6+4). Os números são chute inicial. O material sai da mochila e, se faltar, do depósito (`totalDe`/`gastar`).
- `motivoSemFabricar` ("Você já tem", "Faltam N ...", "Mochila cheia") e `fabricar(r)`. Só se pode ter 1 de cada ferramenta/arma na mochila.
- Painel (`desenharFabrica`): tecla **C** perto da bancada (raio 34); ↑↓ ou W/S escolhem; Enter, Espaço ou E fabricam; C ou Esc fecham; clique/toque numa receita escolhe, botão "Fabricar" fabrica, toque fora fecha. Fecha sozinho se você se afastar. No celular há o botão "Fabricar" perto da bancada. Com o painel aberto, Espaço não ataca.
- Efeito: `bonusDe(tipo)` lê o campo `bonus` de `ITENS` na mochila: machado corta 50% mais rápido (1,5 s → 1 s), picareta minera 50% mais rápido (2,5 s → 1,67 s). Espada, arco e cajado já se fabricam, mas só passam a valer em combate com os equipamentos (Etapa 21 em diante).
- Itens fabricáveis perderam a marca `futuro` na tabela `ITENS`.

## Etapa 21: equipamentos, ferramentas melhores e mochila com 12 espaços
- **Ferramentas com níveis** (campos `familia`, `nivel`, `bonus`, `rend` em `ITENS`): Machado de Madeira (corta 30% mais rápido, +1 madeira), Machado de Pedra (60%, +2 madeira); Picareta de Madeira (30%, +1 pedra), Picareta de Pedra (60%, +2 pedra). `bonusDe(tipo)` e `rendDe(tipo)` pegam o melhor da mochila; `infoRecurso` soma o rendimento à colheita base (árvore 3, pedra 2). Ferramenta melhor = mais rápido E mais recurso. As melhorias na bancada têm `exige` (gastam a ferramenta de nível anterior) e uma ferramenta inferior não pode ser fabricada se já houver uma melhor (`temItemOuMelhor`). Próximos níveis (ferro etc.) entram ao ganhar novos materiais.
- **Mochila**: `ESPACOS = 12` (grade de 4 colunas, `COLUNAS`). Saves antigos de 6 espaços continuam válidos. Painel novo (tecla **I** ou clique na barra): grade + detalhe do item selecionado + coluna "Equipado".
- **Equipamentos**: `equipado` = { arma, cabeca, peito, pernas, maos } (id do item ou null); o campo `slot` do item diz onde vai. `equipar(i)` troca com o que estiver no espaço; `desequipar(slot)` devolve para a mochila. Controle: setas/WASD movem o cursor (← → trocam de coluna), Enter/Espaço/E equipam ou desequipam; clique/toque no espaço faz o mesmo; toque fora fecha. Equipamento não se perde ao morrer. Save: campo opcional `equipado`, validado (o item precisa existir e ser do espaço certo).
- **Efeitos**: `danoDoJogador()` = dano da arma equipada (Espada 4; sem arma 2). Arco e cajado têm `semEfeito: true` até as Etapas 25 e 26 (equipar não muda o dano). `defesaTotal()` soma a defesa das armaduras; `ferirJogador` reduz o dano em 5% por ponto de defesa (máximo 50%, mínimo de 1 de dano). Armaduras: Capacete de Pedra (1), Peitoral de Pedra (3), Perneiras de Pedra (2), Luvas de Pedra (1), todas provisórias até haver couro e metal.
- **Bancada**: 11 receitas, painel com rolagem (7 linhas visíveis). Ícones de ferramentas, armas e armaduras desenhados por código (`GLIFOS`).
- O personagem ainda não mostra o equipamento no corpo: isso é a Etapa 22.

## Etapa 21b: estruturas melhoráveis
- Cada estrutura tem `nivel` (1 a `NIVEL_MAX` = 5). **Vagas**: `vagasDe(c)` = vagas da tabela + `floor((nivel-1)/2)` (ganha 1 vaga nos níveis 3 e 5). Casa 2→4, Cabana 1→3, Base da Guarda 3→5. Ao subir de nível, `alojarSemTeto()` e `atribuirProfissoes()` preenchem as vagas novas.
- **Custo** (`melhoria` em `ESTRUTURAS` × nível atual, material da mochila e do depósito): Casa 12 madeira + 8 pedra; Cabana 8 + 6; Base da Guarda 10 madeira + 12 pedra. Ex.: Base do nível 1→2 custa 10+12; 2→3 custa 20+24.
- **Trabalhador melhora com o nível da sua estrutura** (`nivelDoTrabalhador`): vida máxima +25% por nível (`aplicarNivel`); lenhador: corta +25% mais rápido, anda +10% e traz +1 madeira por nível; guarda: dano +25% por nível (arredondado), ataca +10% mais rápido, anda +8%. A Casa só ganha vagas.
- **Controle**: tecla **U** perto de uma estrutura (a mais próxima, até 70 px); no celular, botão "Melhorar". O rótulo mostra "Nome Nv N: ocupados/vagas" e a dica "U: melhorar → Nv N+1 (custo)". Quadradinhos dourados embaixo da parede mostram o nível.
- **Save**: o nível é o 4º número de cada estrutura (`[x, y, tipo, nivel]`, opcional: saves antigos viram nível 1). A vida máxima dos trabalhadores é recalculada ao carregar.

## Etapa 22 — Personagem em camadas

- O jogador não usa mais um sprite pronto. `spriteDoJogador(anim)` monta, por código, um canvas 64x64 por quadro empilhando camadas: corpo → calça → sapato → camisa → cabelo (+ armadura por cima quando equipada). O resultado fica em cache (chave = JSON da `aparencia` + se há armadura).
- `OPCOES_VISUAL` lista as variações possíveis (corpo, cabelo, cor do cabelo, camisa, calça, sapato). `aparencia` guarda a escolha atual; `aparenciaValida` valida antes de aplicar.
- As 100 camadas estão em `FONTES` com chaves `c_<anim>_<tipo>_<variação>`; a imagem `armas` tem espada e cajado.
- Armas de corpo a corpo (espada) NÃO são desenhadas: a onda branca do sprite de ataque já é o golpe. Armas de longo alcance (arco, cajado) aparecem na mão (`MAO`) só durante o ataque, apontadas para a frente (`ANG_FRENTE`); parado, nada é mostrado. O arco é desenhado por código.
- O equipamento aparece: armadura equipada troca o visual; arma equipada aparece na mão.
- Save: o campo `aparencia` é opcional; saves antigos continuam válidos e `aparencia` inválida é ignorada.

## Etapa 23 — Criação de personagem

- No jogo novo (sem save válido) o jogo começa pausado numa tela de criação: `criacao.ativa = true`. Enquanto ativa, `atualizar` não roda, o autosave é bloqueado e o teclado vai para `tratarTeclaCriacao`.
- Linhas (`CAMPOS_CRIACAO`): Nome (digitar, até `NOME_MAX`=12), Pele, Cabelo, Cor do cabelo, Camisa, Calça e "Começar a jogar". ↑↓ muda de linha, ←→ troca a opção (usa `OPCOES_VISUAL` e `trocarOpcao`), Enter confirma.
- `desenharCriacao` mostra o personagem em 4x, girando sozinho e usando a mesma `spriteDoJogador` do jogo.
- Celular: tocar numa linha seleciona; tocar no lado esquerdo/direito troca a opção; tocar no Nome abre uma janelinha para digitar; tocar em "Começar" confirma.
- `jogador.nome` entra no save (opcional; saves antigos continuam válidos, nome inválido invalida o save). `#semcriacao` no endereço pula a tela (usado pelos testes).
- Tecla N duas vezes apaga o save e volta para a tela de criação.

## Etapa 23b — NPCs desviam de obstáculos (achar caminho)

- `andarNpc` (usado por civis, lenhadores e guardas) agora planeja uma rota com A* antes de andar. Antes só deslizava pelas paredes e dava um passo de lado, e travava em obstáculos grandes ou em forma de U.
- `gradeBloqueio()`: o mapa vira uma grade de células de 8 px (`CEL`) usando a mesma função `bloqueado` do jogador. É refeita quando muda o número de árvores, pedras ou construções, e a cada 3 s.
- `linhaLivre`: se dá para ir em linha reta, nem usa A*. `acharCaminho`: A* com 8 vizinhos, sem cortar quinas, termina a até 10 px do destino (serve para árvore, porta e núcleo, que são bloqueados) e suaviza o caminho.
- A rota é refeita a cada 0,6 s, quando o destino anda mais de 10 px ou quando o NPC bate em algo. `andarNpc` devolve a distância que falta pelo caminho (não em linha reta), para o detector `npcPreso` não achar que o NPC travou quando ele dá a volta.
- Se não existe caminho, o NPC volta ao comportamento antigo. O detector `npcPreso` continua como rede de segurança.
- Inimigos ainda usam `moverInimigo` (deslizar + contorno + `destravarInimigo`).

## Etapa 23c — Animações de machado e picareta

- As animações vêm do pacote da fazenda (`assets/character/tools_axe` e `tools_pickaxe`): 7 quadros por direção (3 de preparo + 4 de impacto, com faíscas na picareta), mesmas linhas das outras animações. Foram embutidas em `FONTES` como `c_machado_*` e `c_picareta_*` (corpo, cabelo, camisa, calça, sapato, mesmos nomes de `OPCOES_VISUAL`). Os tons "blue_dark"/"green_dark" usam o "blue"/"green" do pacote da fazenda, que têm a mesma cor.
- `ANIMS.machado` e `ANIMS.picareta` (7 quadros, 9 fps).
- Jogador: ao segurar E perto de uma árvore a animação é `machado`; perto de uma pedra é `picareta` (em `atualizar`, variável `nova`).
- `montarCamadas(anim, aparencia, arm)` é a função geral que empilha as camadas. `spriteDoJogador` usa ela com a aparência do jogador; `spriteDoLenhador(n, anim)` usa com `aparenciaDoLenhador(id)` (aparência varia por habitante) e guarda o resultado em `compostosNpc`.
- Lenhador (NPC): idle, walk e machado agora são desenhados por camadas e, ao cortar, ele olha para a árvore. Civis e guardas continuam com sprites prontos.
- Armadura não aparece nas animações de machado e picareta, porque o pacote não traz as peças de armadura para elas. Camada que não existe na animação é pulada.

## Etapa 23d — Ferramentas equipadas automaticamente

- `SLOTS` ganhou `machado` e `picareta` (7 espaços de equipamento). Os 4 itens de ferramenta têm `slot: 'machado'` ou `'picareta'`.
- `adicionarItem`/`cabeNoInventario`: ferramenta nova vai direto para o espaço de equipamento se ele estiver livre (não gasta espaço da mochila). Melhoria (`exige`): a ferramenta velha é tirada do espaço de equipamento e a nova entra no lugar. Também dá para equipar/desequipar à mão na mochila.
- `bonusDe`/`rendDe` agora olham só as ferramentas equipadas (`ferramentasEquipadas()`), não mais o que está na mochila.
- A animação de machado/picareta só aparece com a ferramenta equipada; sem ela o personagem corta/minera parado (idle) e na velocidade básica. O machado vale para árvore, a picareta para pedra.
- Animação mais rápida: `ANIMS.machado/picareta` 14 fps, e `jogador.tempo` anda mais depressa conforme o bônus da ferramenta (ferramenta melhor = golpes mais rápidos).
- Mochila: o painel "Equipado" ficou com linhas menores para caber os 7 espaços.
- Save: saves antigos com ferramenta solta na mochila têm a ferramenta movida para o espaço de equipamento ao carregar.
- O lenhador NPC continua usando a animação de machado (a ferramenta é da profissão dele).

## Etapa 24 — Classes do jogador

- `CLASSES` (tabela): guerreiro, arqueiro, ladino, mago e invocador. Cada uma tem multiplicadores de `vida`, `dano`, `vel` (movimento) e `velAtq` (velocidade do golpe), uma `arma` inicial e uma descrição.
- `classeAtual` (id ou null). Sem classe (saves antigos, `#semcriacao`) todos os multiplicadores valem 1 (`mClasse(chave)`).
- `vidaMax()` substitui o antigo `VIDA_JOGADOR.max` em todo o jogo; `danoDoJogador()` multiplica o dano pela classe; a velocidade de andar usa `mClasse('vel')`; a animação do golpe usa `mClasse('velAtq')`.
- Itens novos: `adaga` (corpo a corpo, dano 3, não é desenhada na mão) e `cetro` (sem efeito até a Etapa 27, desenhado como o cajado), com ícones por código (`GLIFOS`).
- Tela de criação: linha "Classe" (←→), resumo da classe (descrição, vida, dano, velocidades, arma). Ao confirmar: `classeAtual` é definida, a arma inicial é equipada e a vida enche.
- Save: campo `classe` opcional; valor que não existe em `CLASSES` invalida o save. Mochila mostra "nome · classe · vida".
- Arqueiro, mago e invocador começam com arma que ainda não tem efeito (arco, cajado e cetro): até as Etapas 25, 26 e 27 eles atacam com o golpe básico, só com os multiplicadores da classe.

## Etapa 25 — Combate à distância (arco e flechas)

- Item com `proj: 'flecha'` (o `arco`) faz o ataque disparar uma flecha em vez de dar o golpe corpo a corpo (`atacaDeLonge`). Sem a onda branca do golpe: o personagem fica na pose parada e o arco aparece na mão.
- `FLECHA` (`vel` 230, `alcance` 150, `raio` 9, `mira` 140). `atacar` trava a pontaria no inimigo mais perto dentro de `mira` (a flecha vai direto nele, em qualquer ângulo); sem alvo a flecha segue reta para onde o personagem olha.
- `flechas[]`: cada flecha anda em linha reta, some ao passar do alcance, e **para em árvores, pedras, casas, bancada e núcleo** (sobre a água passa). Ao acertar um inimigo causa o dano (`danoDoJogador`, com o multiplicador da classe) e o empurra.
- A flecha é desenhada por código (`desenharFlecha`). Não gasta munição (por enquanto); a velocidade de disparo é a do golpe (`velAtq` da classe).

## Etapa 25b — Ilha maior com bordas do pacote

- Mapa maior: `MAPA_W × MAPA_H` passou de 48×32 para 64×44 tiles (árvores 45→80, pedras 24→42).
- Forma da ilha: o círculo com ondulações lentas passa por um filtro de maioria (3x3, 3 voltas), fica só a maior ilha (sem ilhotas soltas) e uma limpeza tira pontas e istmos de 1 tile. A costa fica suave e as bordas encaixam.
- Células de terra encostadas na água (inclusive na diagonal) são tipo 2 ("costa"): dá para andar, mas árvores, pedras, bancada e construções não nascem lá.
- `montarMapa` desenha em camadas: água em tudo; depois, em cada célula de terra, o tile de grama ou a borda/canto externo certo (bloco A da imagem `praia`, do pacote da vila `smallburg_beach_summer_terrain`, escolhido pelos 4 vizinhos); e por cima, os cantos internos (um quarto de tile do bloco C) onde dois lados são terra mas a diagonal é água.
- Saves antigos: o save guarda `dim` (tamanho do mapa). Ao carregar um save de mapa menor, todas as posições (jogador, árvores, pedras, brotos, construções, habitantes, guardas) são deslocadas pelo mesmo tanto, porque o mapa cresceu igual para todos os lados. As árvores e pedras novas das áreas novas não aparecem em saves antigos.

## Etapa 25d — Ilha no estilo da referência

- `montarMapa` passou a usar o tileset do terreno do pacote da vila (`imgs.terreno`): bloco A (16,16) com contorno escuro e **falésia de terra** no lado sul, bloco C (144,16) para os cantos internos. A imagem `praia` (borda de areia) ficou guardada no arquivo, sem uso por enquanto.
- Duas passadas: 1) água em todo o mapa; 2) em cada célula de terra, a borda/canto certo e, se não houver terra ao sul, a faixa de falésia de 5 px que desce sobre a água do tile de baixo.

## Etapa 25e — Sem xadrez e colisão da costa

- O xadrez da grama foi retirado (a grama voltou a ser lisa).
- `bloqueado` ficou mais exigente com a água: bloqueia se houver água a 6 px dos lados, a 1 px ao norte ou a 7 px ao sul (e nas diagonais ao sul). Assim os pés do personagem ficam sempre na grama: o contorno escuro e a falésia ao sul ficam de fora. Vale também para NPCs, inimigos e para a grade do achar caminho.

## Etapa 26 — Magia: cajado, mana e projéteis mágicos
- `MAGIA = { vel, alcance, raio, explosao, custo, mana, regen, danoExplosao }`: constantes da magia (custo 8 de mana por disparo, 50 de mana base).
- `CLASSES.*.mana`: multiplicador de mana por classe (Mago 1.6, Invocador 1.3, demais 0.8). `manaMax()` = 50 × multiplicador.
- `jogador.mana`: regenera sozinha (`3/s × multiplicador`) em `atualizarMagias(dt)`. Não é salva (volta cheia ao carregar).
- Item `cajado`: `proj: 'magia'`. O golpe chama `dispararMagia()`, que gasta a mana e cria uma bola em `magias[]`, usando a mesma mira automática da flecha.
- `atualizarMagias`: a bola para em árvore/pedra/casa/bancada/núcleo ou ao tocar um inimigo e chama `explodirMagia`, que causa dano total no alvo e 60% nos inimigos perto da explosão.
- Sem mana suficiente o ataque é bloqueado e aparece o aviso "Sem mana".
- HUD: barra azul "Mana x/y" abaixo da vida, só com arma de magia equipada.
- Desenho: `desenharMagia` (orbe com rastro) e `desenharExplosao` (círculo que expande).

## Etapa 27 — Invocador: aliados invocados
- `aprendidos[]`: tipos de monstro já derrotados. `ferirInimigo` chama `aprenderInvocacao(tipo)` na 1ª morte de cada tipo (aviso "Aprendeu a invocar: X!"). Vai no save (`aprendidos`, `invocarSel`, ambos opcionais, validados no carregamento).
- Cetro: `proj: 'invocar'`. Ao atacar, `podeInvocar()` devolve o motivo de não poder (nada aprendido, limite atingido ou sem mana). Se puder, `invocarAliado()` cria o aliado no quadro do golpe.
- `INVOCAR = { custo: 15, limiteBase: 2, ... }`. `limiteInvocacoes()` = 2 + (nível-1)/2; `nivelDoJogador()` vale 1 até a Etapa 29.
- Tecla Q (fora do modo construir) troca o monstro a invocar. O HUD mostra "Invocar: X (Q) n/limite".
- `aliados[]`: usam os sprites e a animação dos inimigos, com anel azul no chão e barra de vida azul. `atualizarAliados`: atacam o inimigo mais próximo (dano = dano do monstro / 3) e, sem inimigos, seguem o dono; teleportam para ele se ficarem longe. Vida = 20 + 4 × vida do monstro. Não são salvos.
- Os inimigos também atacam os aliados (`candidatosAlvo`, `alvoValido`, `ferirAlvo`).

### Etapa 27b — Invocar no limite
- No limite, `invocarAliado()` continua funcionando e custa mana: a nova invocação substitui uma antiga.
- Se já existe aliado do mesmo tipo, sai o mais ferido (isso funciona como cura). Se não, sai o mais antigo (isso funciona como troca de monstro).
- "Limite de invocações" deixou de ser motivo de bloqueio em `podeInvocar()`.

### Etapa 27b — Invocar no limite substitui um aliado
- `podeInvocar()` não bloqueia mais no limite. Com o limite cheio, `invocarAliado()` gasta a mana e remove um aliado para dar lugar ao novo.
- Se já existe aliado do mesmo tipo, sai o de menor vida percentual (serve para "curar"). Se não existe, sai o mais antigo (serve para trocar pelo monstro recém-aprendido).

### Etapa 27b — Invocar com o limite cheio
- `podeInvocar()` não bloqueia mais no limite. `invocarAliado()` gasta a mana e, se o limite estiver cheio, remove um aliado antes de criar o novo.
- Quem sai: o aliado mais antigo de outro tipo. Se todos forem do mesmo tipo, sai o mais ferido, e o novo nasce com a vida cheia.
- Exemplo: 2 slimes + 2 invocações de esqueleto = 2 esqueletos.

## Etapa 28 — Habilidades de classe (Guerreiro e Ladino)
- `HAB`: dados das 4 habilidades (recarga, duração, distância etc.). `HAB_CLASSE`: Guerreiro = [Escudo, Investida], Ladino = [Ataque rápido, Esquiva]. Arqueiro, Mago e Invocador ficam sem habilidades até a Etapa 29.
- Teclas: K = 1ª habilidade, L = 2ª. Só têm recarga, sem custo de mana. `usarHabilidade(n)`.
- `hab = { cd, ativo, dash }`: recargas, efeitos ativos e o movimento rápido atual. `atualizarHabilidades(dt)` roda todo quadro.
- Escudo: 3 s com 70% menos dano (em `ferirJogador`). Ataque rápido: 4 s com velocidade de golpe ×1,8 e de movimento ×1,2 (via `mClasse`).
- Investida: avança 70 px em 0,18 s ferindo e empurrando quem estiver no caminho (cada inimigo uma vez). Esquiva: pulo de 55 px na direção das teclas (ou para trás, se parado) com 0,45 s de invulnerabilidade.
- Durante o movimento rápido o jogador não anda nem ataca. Aura dourada (escudo) ou verde (ataque rápido) em volta do personagem.
- HUD: duas caixinhas no canto inferior esquerdo com tecla, nome e recarga.

### Correção (Etapa 27/28)
- `aprenderInvocacao` só funciona se `classeAtual === 'invocador'`; as outras classes não aprendem nem veem o aviso.

## Etapa 29a — XP, nível e pontos de atributo
- `TIPOS_INIMIGO.*.xp`: XP dado ao morrer (slime 3, esqueleto 6, morcego 4). `ferirInimigo` chama `ganharXp`, inclusive nas mortes causadas por aliados e guardas.
- `NIVEL = { max: 30, base: 10, expoente: 1.5, curaVida: 0.3 }`; `xpParaNivel(n)` = 10 × n^1,5 (10, 28, 52...).
- `jogador.nivel/xp/pontos`: cada nível dá 1 ponto, cura 30% da vida e enche a mana (aviso "Nível N!"). Entram no save como campos opcionais e são validados no carregamento.
- `nivelDoJogador()` agora é real e aumenta o limite de invocações (a cada 2 níveis, +1).
- HUD: faixa roxa de XP na base da tela e, no canto inferior esquerdo, "Nv N  xp/total XP · pontos".
- Falta (29b): tela da árvore de atributos de cada classe para gastar os pontos.

## Etapa 29b — Árvore de atributos por classe
- `ARVORE[classe]`: 5 nós por classe (`id, nome, desc, max, req, b`). `b` guarda o bônus por nível: vida, dano, vel, velAtq, mana (multiplicadores), recarga, escudo, alcance, regen, limite, aliadoVida, aliadoDano.
- `jogador.arvore = { idDoNo: nível }`. Salva em `jogador.arvore` (opcional, validada contra os ids existentes).
- `bonusArvore(k)` soma os bônus. `mClasse(k)` passa a multiplicar por `(1 + bonusArvore(k))`, então vida, dano, velocidade, velocidade de ataque e mana já refletem a árvore.
- Outros usos: recarga em `usarHabilidade`, alcance em flechas/magias/mira, regen em `atualizarMagias`, escudo em `ferirJogador`, `limiteInvocacoes`, vida e dano dos aliados.
- Tela (tecla P): `desenharPainelAtributos`, `tratarTeclaArvore`, `comprarNo`. W/S escolhe, Enter compra (1 ponto). Nós com `req` precisam do nó anterior. O jogo para de mover o personagem enquanto a tela está aberta.
- Falta (29c): habilidades novas para Arqueiro, Mago e Invocador.

## Etapa 29c — Habilidades de Arqueiro, Mago e Invocador
- Novas entradas em `HAB` (campo `mana` = custo) e em `HAB_CLASSE`. Teclas K e L, como as outras classes.
- Arqueiro: Chuva de flechas (`dispararLeque`, 5 flechas em leque) e Tiro poderoso (`hab.ativo.tiro`: a próxima flecha causa 3× de dano, consumido em `dispararFlecha`).
- Mago: Nova arcana (`novaArcana`, 20 de mana, dano e empurrão em volta, efeito com `explosoes.r`) e Barreira de mana (5 s em que o dano gasta mana em vez de vida, em `ferirJogador`).
- Invocador: Cura dos aliados (12 de mana, aliados com vida cheia; avisa "Sem aliados") e Fúria (5 s com aliados com 2× de dano e de velocidade de ataque, em `atualizarAliados`).

## Etapa 30 — Árvore de tecnologia (tela)
- `TECNOLOGIAS`: 12 nós (`id, nome, desc, col, lin, req[], custo`). Raiz "Ferramentas" já vem pesquisada. Os outros: Trabalho em pedra, Armaria, Moradia, Armaduras, Mineração, Lenhadores, Guarda, Agricultura, Forja, Torres e Navegação.
- `pesquisado` (Set) guarda os nós pesquisados. `temTecnologia(id)` é o que a Etapa 31 vai usar para liberar receitas, construções e ilhas.
- `motivoSemPesquisar(t)` / `pesquisar(t)`: exigem os nós anteriores (`req`) e gastam recursos (mochila + depósito, via `totalDe` e `gastar`).
- Tela (tecla H): `desenharPainelTecnologia`, `tratarTeclaTec`. Setas ou WASD movem para o nó mais próximo na direção, Enter pesquisa, H ou Esc fecha. Verde = pesquisado, amarelo = disponível (mostra o custo), cinza = travado. A tela bloqueia o movimento e os ataques.
- Save: campo opcional `tecnologias` (lista de ids, validada).
- Nesta etapa a árvore ainda NÃO bloqueia nada no jogo; isso é a Etapa 31.

## Etapa 31 — Tecnologia ligada ao jogo
- `RECEITAS_TODAS` guarda todas as receitas; `RECEITAS` e `ORDEM_ESTRUTURAS` agora são listas VISÍVEIS, refeitas por `atualizarListasTecnologia()` (chamada ao iniciar, ao pesquisar e ao carregar o save). O resto do código continua usando os mesmos nomes.
- `TEC_RECEITA` e `TEC_ESTRUTURA`: dizem qual tecnologia libera cada receita ou estrutura. Para ligar algo novo à tecnologia, basta incluir uma linha ali. O que não aparece nas tabelas fica sempre liberado.
  - Ferramentas → machado e picareta. Trabalho em pedra → ferramentas de pedra. Armaria → espada, arco e cajado. Armaduras → as 4 peças.
  - Moradia → Casa. Lenhadores → Cabana do Lenhador. Guarda → Base da Guarda.
- Construir (B) sem nenhuma estrutura liberada mostra "Pesquise Moradia (H)".
- Save antigo (sem o campo `tecnologias`): carrega com TUDO pesquisado, para ninguém perder o que já usa. Estruturas já construídas continuam existindo.
- Ainda sem efeito (esperam as próprias etapas): Mineração, Agricultura, Forja, Torres e Navegação.

## Etapa 32a — Nível individual dos habitantes
- `NPC_NIVEL = { max: 10, xpBase: 4, vida: 0.1, corte: 0.06, dano: 0.1, madeiraACada: 3, xpEntrega: 1, xpAbate: 2 }`. `xpNpcParaNivel(n)` = 4 × n.
- Todo habitante tem `nivelP` e `xpP` (em `baseHabitante`), diferentes do nível da estrutura (`nivelDoTrabalhador`). Os dois bônus se somam.
- `ganharXpNpc(w, qtd)` sobe o nível e chama `aplicarNivel` (a vida máxima cresce 10% por nível). O lenhador ganha 1 XP por entrega de madeira. O guarda ganha 2 XP por abate.
- Efeitos por nível: lenhador corta 6% mais rápido e traz +1 madeira a cada 3 níveis; guarda causa 10% mais dano.
- Save: campos opcionais `nv` e `xp` em lenhadores e guardas (`carregarNivelNpc`); saves antigos começam no nível 1.
- Tela: perto de um trabalhador (70 px) aparece "Nome · profissão Nv N".
- Falta (32b): novas profissões e suas estruturas (Mina, Fazenda, Canteiro de Obras, Armazém, Oficina, Quartel, Enfermaria).

## Etapa 32b — Mina e minerador
- `ESTRUTURAS.mina` (`prof: 'minerador'`, custo 15 madeira, 1 vaga), liberada pela tecnologia Mineração (`TEC_ESTRUTURA`). Visual provisório: a cabana pequena com tinta cinza e emblema de picareta (`EMBLEMAS.picareta`).
- O minerador usa o MESMO ciclo do lenhador (procurar → ir → minerar → voltar ao núcleo), dentro da lista `npcs`, diferenciado por `n.tipo`. Funções auxiliares: `recursosDe(n)` (árvores ou pedras) e `itemDe(n)` ('madeira' ou 'pedra').
- `MINERADOR = { tempoMinerar: 4, pedra: 2 }`. A estrutura e o nível pessoal melhoram a velocidade e a quantidade como no lenhador. Ele ganha 1 XP por entrega. Anima com a picareta ao minerar (`picareta`) e entrega pedra no depósito.
- `removerPedra(p)` foi separada de `quebrarPedra` (que também dá os itens ao jogador).
- `promover` usa `ESTRUTURAS[tipo].prof` para escolher a profissão. Para criar outra profissão de coleta, basta uma nova estrutura com `prof`, mais as tabelas de `recursosDe`/`itemDe`.
- Save: `prof` opcional em cada entrada de `lenhadores` (a lista dos trabalhadores de coleta); saves antigos valem como lenhador.
- HUD: "Lenhadores / Mineradores / Guardas".
- Falta (32c em diante): Fazenda, Canteiro de Obras, Armazém, Oficina, Quartel e Enfermaria. Falta também arte própria para a Mina (a do pack de mina ainda não foi usada).

### Ajustes (após 32b)
- `alojarSemTeto`: o habitante passa a morar na casa NA HORA (estado `passeio` de dia ou `casa` à noite), sem precisar andar até ela. Como o estado `indo-casa` deixou de ser usado, `atribuirProfissoes` promove sem esperar.
- Textos das habilidades e da árvore do Invocador: "invocações" no lugar de "aliados" (Cura das invocações, Fúria das invocações, "Sem invocações", "Invocações curadas!"). As caixas de habilidade da tela ficaram mais largas (100 px) para caber os nomes.

## Etapa 32c — Fazenda, canteiros de trigo e agricultor
- Arte do pack de fazenda embutida em `FONTES`: `celeiro` (a Fazenda, 81×103), `trigoCiclo` (6 quadros 16×32 do ciclo do trigo) e `trigoItem` (ícone 16×16).
- `ESTRUTURAS.fazenda` (`prof: 'agricultor'`, custo 20 de madeira, 1 vaga), liberada pela tecnologia Agricultura. Novo item `trigo` (guardado no depósito; ainda sem uso).
- `PLANTA = { cresce: 45, quadroPronto: 4 }` e `AGRICULTOR = { tempoColher: 2, trigo: 3 }`.
- Canteiros: `e.canteiros = [{ x, y, t }]`, criados por `atualizarFazendas` em lugares livres perto da fazenda (3 + nível da fazenda). Crescem sozinhos; `t >= PLANTA.cresce` = pronto (`canteiroPronto`). Desenho em `desenharCanteiro` (terra + quadro do trigo).
- O agricultor reaproveita o ciclo do lenhador e do minerador: `recursosDe(n)` devolve os canteiros prontos da SUA fazenda; ao colher, o canteiro volta a `t = 0`. A entrega vai para `deposito.trigo`. Ele usa a animação da picareta (enxada).
- Save: `prof: 'agricultor'` nos trabalhadores. Os canteiros NÃO são salvos: ao carregar, nascem de novo em crescimento.
- Falta: o jogador colher os canteiros, usos do trigo (comida) e plantas diferentes.

## Etapa 32d — Canteiro de Obras e construtor
- `ESTRUTURAS.canteiro` (`prof: 'construtor'`, custo 25 de madeira, 1 vaga; cabana pequena com tinta laranja e emblema de martelo). Nova tecnologia "Construção" (`construcao`, exige Moradia) libera o Canteiro.
- `CONSTRUTOR = { reparo: 1.5, xpACada: 10, raioPasseio: 40 }`. `atualizarConstrutor(n, dt)`: de dia, se o núcleo está com a vida baixa, o construtor vai até ele (estado `ir`) e o conserta (estado `reparar`): 1,5 de vida por segundo, mais 25% por nível do Canteiro e 6% por nível pessoal. Ganha 1 XP a cada 10 de vida consertada. Com o núcleo inteiro, passeia perto do Canteiro. À noite descansa em casa como os outros.
- Visual: animação da picareta (martelo) e faíscas amarelas no núcleo ao consertar.
- Save: `prof: 'construtor'` nos trabalhadores. A vida do núcleo salva agora é arredondada; o texto do núcleo mostra o número inteiro.
- Ideia futura (não feita): o construtor dar desconto nas construções e melhorias.

## Etapa 32d: Ferraria e ferreiro
- Removidos: CONSTRUTOR, canteiro, tecnologia construcao, atualizarConstrutor.
- Novos: ESTRUTURAS.ferraria (prof ferreiro, tec forja), FERREIRO, PROCESSAR, trabalharFerreiro, pertoDaFerraria/pertoDaEstacao, fabrica.estacao, campo estacao nas receitas, fila salva como 5o item de construcoes, itens minerio_cobre/barra_cobre/machado_cobre/picareta_cobre, criarIconeMetal.

## Ajustes da 32d
- Ferraria tem inventário próprio `saida` (G perto da ferraria retira; salvo como 6o item de construcoes).
- Depósito melhorável: DEPOSITO.niveis [999,2500,5000,10000,20000], melhorarDeposito (U perto do núcleo), depositoMax(), salvo em depositoNivel.
- Modo construção abre sem madeira (fantasma amarelo = lugar ok, falta madeira); confirmar continua exigindo.
- Chegada: viajantesPorDia() = 1 + floor(WAVE.concluidas / CHEGADA.wavesPorBonus) (10).

## Etapa 32e: fome da vila e cura do jogador
- Só a VILA tem fome: alimentarVila() todo amanhecer gasta 1 trigo do depósito por habitante; sem trigo `h.faminto` = trabalha a 60% (FOME.penalidade) e mostra 'Com fome'.
- O jogador NÃO tem fome: V come 1 trigo (mochila, ou depósito se perto) e cura 25% da vida máxima (COMIDA.cura). Removidos a barra de fome, o dano por fome e o campo fome do save (saves antigos continuam válidos).

## Etapa 32f: caverna de cobre
- CAVERNA {x,y,ok} escolhida por colocarCaverna() (grama livre a 150+ px do núcleo; limpa árvores e pedras em volta); VEIOS = 5 posições; garantirVeios() recoloca veios em saves antigos.
- Veio de cobre = pedra com tipo 4 (ehMinerio). Jogador: precisa de picareta de pedra (nivelPicareta() >= 2), rende minerio_cobre, 1,5x mais lento. Renasce em 240 s (pedra: 150 s).
- Minerador alterna viagens de pedra e de minério (queroMinerio); minério rende metade da pedra; carga guarda itemCarga (salvo como `ic`).
- desenharCaverna: arte provisória por código; colisão batendoNaCaverna; lugarValido não deixa construir em cima.

## Ajuste da 32f: Mina no lugar da caverna fixa
- A ilha inicial não tem mais caverna (CAVERNA.ok fica false; colocarCaverna/desenharCaverna ficam para as próximas ilhas).
- Construir uma Mina chama garantirVeiosDaMina (3 veios de cobre ao redor; saves antigos recebem na hora de carregar).
- Minerador: procura veio/pedra a até MINERADOR.raio (110 px) da sua Mina; se não houver, entra na mina (estados irMina/mina, trabalharNaMina, some por MINERADOR.tempoMina s) e sai com pedra ou cobre, alternando. Barra de progresso sobre a Mina enquanto ele está dentro.

## Ajuste: Mina sem profissão + Cabana do Minerador
- Nova estrutura `cabanaMin` (prof minerador, 1 vaga, tec Mineração). `mina` agora tem vagas 0 e sem prof: só gera minério.
- minaDe(n): Mina mais perto da cabana do minerador; minaCapacidade(m) = 1 + floor((nivel-1)/2) mineradores dentro ao mesmo tempo (mina cheia: espera na porta). Sem nenhuma Mina, o minerador pega pedras à superfície perto da cabana.
- Save antigo: Mina que empregava minerador vira Cabana do Minerador ao carregar.

## Etapa 32h: Quartel e arqueiro
- ESTRUTURAS.quartel (prof arqueiro, 2 vagas, tec 'quartel' que exige Guarda); emblema 'arco'.
- Arqueiro vive na lista `guardas` com tipo 'arqueiro' (novoArqueiro): mesmo posto/defesa do guarda, mas ARQUEIRO.alcance 105 px, dano 2, intervalo 1,2 s. Flecha só visual (`setas`, atualizarSetas/desenharSeta); o dano é aplicado no quadro do golpe. Sprite = guarda com tom verde (criarVariantesArqueiro).
- Save: campo `t:'arqueiro'` nas entradas de guardas; posto validado como 'quartel'.

## Etapa 32i: Enfermaria e curandeiro
- ESTRUTURAS.enfermaria (prof curandeiro, 1 vaga, tec 'enfermaria' que exige Moradia); emblema 'cruz'.
- Curandeiro vive em `guardas` com tipo 'curandeiro' (novoCurandeiro); atualizarCurandeiro: escolhe o mais ferido (habitantes fora de casa e jogador) a até CURANDEIRO.raio do posto, anda até 26 px e cura a cada 2,5 s (4 de vida, x1,5 no jogador; cresce com nível da estrutura e do habitante). Efeito visual `curas`. Sprite = guarda rosado. Save: t:'curandeiro', posto 'enfermaria'.

## Etapa 32g-1: interface com o pack de UI (painéis e barras)
- FONTES.uiHud: folha pequena recortada do pack (painel cinza 48x48 de windows.png, trilho e 5 cores de barra de bars.png).
- criarPainelUI(): escurece o painel (multiply) -> painelImg. painel(x,y,w,h): moldura de 9 partes (cantos de 8 px). Usada em mochila, fabricação/ferraria, tecnologias e atributos.
- barra(x,y,largura,fracao,cor): barra do pack com tampas de 2 px; cor opcional ('verde','azul','vermelho','amarelo','rosa'). Mana = azul; XP = rosa; vida muda de cor com o valor.

## Etapa 32g-2: quadros, seletor e botão
- FONTES.uiExtra: quadro de espaço 26x26 (grids.png), 4 cantinhos de seleção (grid_selectors.png) e painel verde 48x48 (windows.png).
- fatia9(img,sx,sy,sw,B,x,y,w,h): moldura de 9 partes genérica. slotUI (quadros das receitas, slots da mochila/equipamentos, nós de tecnologia, caixas de descrição), seletorUI (cantinhos brancos do item selecionado), botaoUI (botão Fabricar/Encomendar, verde ou apagado).


## Etapa 32g-3 — HUD
- `desenharInterface` guarda as linhas do canto esquerdo numa fila (`filaHud`/`tHud`), mede a maior e desenha um `painel()` de fundo com largura dinâmica antes de escrever os textos.
- Títulos usam `placaTitulo` (atributos, tecnologia, criação, mochila, fábrica).

## Etapa 32g-4 — Derrota
- Telas "O núcleo foi destruído" e "Você caiu!" usam `painel()`, `placaTitulo()` e `botaoUI()`.

## Etapa 33 — Central de tarefas
- `CENTRAL`, `reservarRecurso(n, rec)`: um recurso (árvore, pedra, veio, canteiro) tem no máximo um dono (`rec.reservada`).
- `atualizarCentral(dt)` (chamada em `atualizarNpcs`): a cada 1 s solta reservas cujo dono morreu, mudou de alvo ou foi para casa.
- `soltarArvore(n)` continua liberando o alvo do NPC.
- Minerador: se não há recurso do tipo da vez (pedra/minério), pega o outro.

## Etapa 34 — Aparência por profissão
- `ROUPA_PROFISSAO` (camisa e calça por profissão); `aparenciaDoLenhador(id, tipo)` e `spriteDoLenhador` (cache por id|tipo|anim).
- `guardaBlindado(g)` (base nível >= 2) e `spriteDoGuardaBlindado`: camadas de armadura completas (idle, walk, ataque). Usado em `desenharGuarda`.

## Etapa 40 — Esquadrões
- `ESQUADRAO` (ordens defender/seguir/patrulhar, ordem atual), `trocarOrdemEsquadrao()` (tecla M), `posicaoDeEspera(g)` (substitui `posicaoDoPosto` quando não há inimigo), `seguindoJogador()`.
- Em `atualizarGuardas`, o centro de busca de inimigos é o jogador (seguir, raio 150) ou o núcleo; curandeiro cura em volta do jogador quando seguindo.
- Save: campo opcional `esq`.

## Etapa 32g-5 — Revisão das interfaces
- Biblioteca de ícones por código: `ICONES_UI` (coracao, escudo, casa, pessoa, lua, sol, caveira, check, cadeado, gota, nucleo, estrela, martelo, cruz, torre, barco, bandeira, bau), `iconeUI`, `ico`.
- `keycap(t, x, y)` (tecla desenhada), `chip(item, valor, x, y)` (ícone + número), `linhaAcoes(cx, y, [{k, r, custo}])` (ações no mundo com painel).
- `desenharHudEsquerdo()` (núcleo, wave, habitantes, profissões, depósito), `desenharModoConstrucao()`, `desenharAjuda()` (F1 ou /), `painelAberto()` esconde o HUD quando um painel está aberto.
- `TEC_ICONE`: ícone de cada tecnologia. `texto()` usa lineJoin round.
- Invocações: `INVOCAR.orbita/giro/espaco`; sem inimigo, cada aliado vai para um ponto do círculo em volta do jogador (que gira) e há separação entre eles.

## Etapa 32g-6 — Resolução
- `ajustarResolucao()` (chamada no início de `desenhar`): canvas = LARGURA*K x ALTURA*K, K inteiro de 2 a 4 conforme `clientWidth * devicePixelRatio`; `ctx.setTransform(K,...)` mantém as coordenadas lógicas 640x360. CSS `image-rendering:auto`; largura máxima 1600 px (e limitada pela altura da janela).


## Etapa 41 (arte das muralhas)
- `FONTES.muralhaArte`: folha 64x32 montada com recortes dos seus packs (poste, trave horizontal e vertical da cerca de toras do Village; bloco de tijolo cinza e as portas de madeira e de ferro do Dungeon).
- `desenharMuro(m, camX, camY, alfa)`: nível 1 = poste + traves que ligam aos vizinhos (leste e sul); nível 2+ = bloco de pedra com faixa colorida nos níveis 3, 4 e 5; portão fechado mostra a porta, aberto mostra só os pilares.


## Etapa 32g-7 (interface do pack)
- `FONTES.uiNovo`: folha 128x254 (painel cinza, célula, painel vermelho, espaços, faixa laranja, ícones 16x16).
- `claro` (variável): enquanto verdadeira, `painel`, `slotUI`, `botaoUI`, `placaTitulo` e `texto` desenham no estilo claro. `desenharInterface` liga `claro` só ao desenhar as janelas.
- `fatiaR`: moldura de 9 partes para imagens retangulares. `PACK_ICONE`: ícones recortados da folha do pack.


## Etapa 32g-8 (ícones de itens)
- `FONTES.itensArte`: folha 128x16 com 7 ícones. `ARTE_ITEM` liga o item à posição; `iconeDeArte(id)` recorta e pinta a cabeça por material (`MATERIAL`).
- `ARMADURA_GLIFO` + `iconeDeArmadura(id)`: armaduras desenhadas por código. `criarIcones` escolhe a fonte de cada item.


## Etapa 44: novos inimigos
- `TIPOS_INIMIGO` ganhou campos: `escala`, `danoMuro`, `cerco`, `distancia`, `semInvocar`, `tinta` (cor por cima do sprite, criada em `criarVariantesInimigos`).
- Novos tipos: `slimeVermelho`, `slimeAmarelo`, `esqueletoCerco`, `esqueletoArqueiro` (desbloqueios nas waves 16, 21, 26 e 31 em `WAVES.desbloqueios`).
- `muroMaisPerto` + ramo `t.cerco` em `atualizarInimigos`: o inimigo de cerco vai direto ao muro mais perto.
- `flechasInimigas`, `atirarFlecha`, `atualizarFlechasInimigas`: flecha que voa até o alvo e só então causa dano; `ferirNucleo` concentra o dano ao núcleo.
- Torre de vigia removida (estrutura, tecnologia, tecla R, save).
- `#wave=N` na URL começa um jogo novo na wave N (teste).

## Etapa 45: chefes
- `TIPOS_INIMIGO`: `reiSlime`, `reiEsqueleto`, `morcegoCaveira`, `reiSombrio` (`chefe: true`, `invoca: { tipo, qtd, cada }`).
- `CHEFES` e `chefeDaWave(n)`: wave múltipla de 5 acrescenta o chefe no fim da fila; a cada 20 waves ele ganha 60% de vida.
- `desenharBarraChefe()`: barra grande no topo. Ajudantes ficam com `ajudante = true` (máx. 10 vivos).
- Retirados a pedido do usuário: muralhas/portões (menu, tecnologia, save) e o inimigo de cerco. O código interno de muros ficou inativo (lista `muralhas` sempre vazia).

## Etapa 46: balanceamento
- `BALANCEAMENTO` (limites e pesos), `forcaDaVila()` (defensores, equipamento, níveis), `multVidaWave(n)` e `multDanoWave(n)`.
- `dadosDaWave` multiplica a quantidade por (1 + ajuste), com ajuste entre -10% e +25%. Inimigos têm `multDano`.
- `criarIconeArco()` / `ARCO_GLIFO`: ícone do arco por código.

## Etapa 47: ilhas
- Mundo `MAPA_W` x `MAPA_H` = 128 x 88 tiles; a ilha inicial ocupa `HOME_W` x `HOME_H` (64 x 44) no canto, com centro `CENTRO_X/CENTRO_Y`. `naInicial(x, y)` diz se um ponto está nela.
- `ISLAS`: { id, nome, cx, cy, rx, ry, fase, lado, custo, recursos }. A costa de cada ilha é uma elipse ondulada; ficam só as terras que contêm o centro de uma ilha.
- `CAIS[k]`: cais de cada ilha (achado por `acharCais`, desenhado em `montarMapa`). `plantarIlhasExtras` põe árvores, pedras e veios nas ilhas novas; `limparAoRedorDosCais` tira recursos de cima do cais.
- Viagem: `viagem`, `abrirCais`, `irParaIlha`, `desenharViagem`, `ilhasDesbloqueadas` (salvo em `ilhas`). Precisa da tecnologia `barcos`; a primeira vez paga o `custo` da ilha.
- Inimigos, grade de caminhos (`GW`/`GH`) e recursos dos trabalhadores só valem na ilha inicial. Saves antigos: o mapa antigo vira o canto do mundo novo; tecnologias que saíram do jogo são ignoradas.

## Etapa 48: bioma deserto
- `ISLAS[i].bioma`: 'deserto' usa `imgs.terrenoAreia` em `montarMapa` (`terDe`) e palmeiras (`PALMEIRA`, imagem `imgs.palmeira`). `N_COMUNS` = árvores comuns sorteadas nas ilhas de grama.
- Pedra tipo 5 = cristal de sol (`ehCristal`, `plantarCristais`); `infoRecurso` pede `nivelMin: 3` (picareta de cobre). Itens: `cristal_sol`, `machado_cristal`, `picareta_cristal` (nível 4).
- `ISLAS[i].selvagens` + `gerarSelvagens(k)`: inimigos com `selvagem = true` e `casa`; vagam perto da casa e só atacam quem entra no `agro`. Não contam em `vivos()` nem morrem ao amanhecer. Tipos: `slimeAreia`, `esqueletoAreia`.
- O id da ilha continua 'pedras' (só o nome mudou) para não quebrar saves.

## Etapa 49: bioma neve
- `ISLAS` ganhou 'neve' (índice 3, cx 96, cy 66, cais a oeste). Custo da rota: 100 madeira + 5 cristal de sol. `bioma: 'neve'` usa `imgs.terrenoNeve` (`smallburg_winter_terrain.png`) em `terDe`.
- Árvores nevadas: mesma folha `imgs.arvores`, 128 px abaixo (`NEVE_DY`); `arvoreNeve(o)` guarda o resultado em `o.neve`.
- Pedra tipo 6 = cristal de gelo (`ehGelo`, item `cristal_gelo`, exige picareta de cristal, nível 4). Ferramentas `machado_gelo` e `picareta_gelo` (nível 5) na ferraria.
- Selvagens: `slimeGelo` (sprites do slime azul) e `esqueletoGelo` (esqueleto com tinta azul).
- `plantarIlhasExtras(true)` no load: ilhas sem recursos no save (ex.: a da neve em saves antigos) são plantadas.
- Tempo: `DURACAO_CICLO` 180 s, `TEMPO_RENASCER` 135 s, `TEMPO_PEDRA_VOLTA` 225 s.

## Etapa 50: bioma pântano
- `MAPA_W` passou de 128 para 192 (uma terceira coluna de ilhas). No load, o deslocamento de saves muito antigos agora compara com `HOME_W`/`HOME_H` (antes comparava com o mapa inteiro).
- `ISLAS` ganhou 'pantano' (índice 4, cx 160, cy 22). Custo: 120 madeira + 5 cristal de gelo. `TIPO_MINERIO_BIOMA` = { deserto: 5, neve: 6, pantano: 7 }.
- Terreno e árvores do pântano são feitos no load por `criarVariantesBioma()` (multiply verde-musgo sobre `terreno` e `arvores`): `imgs.terrenoPantano`, `imgs.arvoresPantano`. `arvoreBioma(o)` / `arvoreImg(o)` escolhem a imagem.
- Pedra tipo 7 = âmbar (`ehAmbar`, item `ambar`, exige picareta de gelo, nível 5). Ferramentas `machado_ambar` e `picareta_ambar` (nível 6).
- Selvagens: `slimePantano` e `esqueletoPantano` (sprites normais com tinta verde).

## Etapa 51: bioma vulcânico
- `ISLAS` ganhou 'vulcao' (índice 5, cx 160, cy 66). Custo: 150 madeira + 5 âmbar. `TIPO_MINERIO_BIOMA.vulcao` = 8.
- `criarVariantesBioma()` aceita um 4º valor `cinza`: tira a cor (saturation) antes do tom. Gera `imgs.terrenoVulcao` e `imgs.arvoresVulcao`.
- Pedra tipo 8 = obsidiana (`ehObsidiana`, exige picareta de âmbar, nível 6). Ferramentas `machado_obsidiana` e `picareta_obsidiana` (nível 7).
- Selvagens: `slimeLava` (sprites do slime vermelho) e `esqueletoLava` (tinta laranja).

## Etapa 52: região sombria
- `MAPA_W` = 256. `ISLAS` ganhou 'sombra' (índice 6, cx 224, cy 44, rx 24, ry 17, maior que as outras). Custo: 200 madeira + 5 obsidiana. `TIPO_MINERIO_BIOMA.sombra` = 9.
- `imgs.terrenoSombra` e `imgs.arvoresSombra` (cinza + tom roxo, em `criarVariantesBioma`).
- Pedra tipo 9 = essência sombria (`ehEssencia`, exige picareta de obsidiana, nível 7). Ferramentas `machado_sombrio` e `picareta_sombria` (nível 8).
- Selvagens: `slimeSombra` e `esqueletoSombra` (os mais fortes).
- Progressão das ferramentas: pedra → cobre → cristal (deserto) → gelo (neve) → âmbar (pântano) → obsidiana (vulcão) → sombrio.

## Etapa 53: expedições
- `EXPED`: `perigo` (força necessária por ilha), `butim` (item trazido por ilha), `peso` por tipo de guarda, `minimo` de 2 guardas, duração = 60 s + 1,5 s por tile de distância.
- `expedicao = { ativa, ilha, resta, total, tropa }`. `iniciarExpedicao(k)` tira TODOS os guardas de `guardas` e põe em `expedicao.tropa` (assim defesa, IA e desenho os ignoram). `concluirExpedicao()` calcula a razão força/perigo (r): r ≥ 1 sucesso (voltam com 85% de vida), 0,5 ≤ r < 1 arriscado (50% de vida, butim menor), r < 0,5 fracasso (sem butim, cada um tem 35% de chance de não voltar).
- Butim vai direto para o depósito (respeita o limite do nível dele).
- Cais: tecla X inicia a expedição para a ilha selecionada (só ilhas com rota aberta). O painel mostra previsão (Seguro, Arriscado, Perigoso) e a força do esquadrão. O HUD mostra o tempo restante.
- Save: campo `exp` (ilha, resta, total, tropa) via `serGuarda`; o load recoloca a tropa fora da vila. Saves antigos não têm `exp`.

## Etapa 53b: tamanho do esquadrão e evolução dos NPCs
- Cais: setas ◄ ► (ou A/D) escolhem quantos guardas vão (`viagem.qtd`, padrão: metade). Sempre fica pelo menos 1 guarda na vila (`qtdMaxExped`); vão os mais fortes (`tropaEscolhida`, ordenado por nível x peso). A previsão (Seguro/Arriscado/Perigoso) usa o esquadrão escolhido.
- `NPC_NIVEL`: `corte` subiu de 0,06 para 0,08 por nível (ritmo de trabalho); novos `vel` = 0,03 (velocidade de movimento, `velNivel`) e `atq` = 0,04 (ritmo de ataque e cura, `atqNivel`). No nível 10: +27% de velocidade, +72% de ritmo de trabalho, +36% de ritmo de ataque/cura (além da vida e dano que já cresciam).

## Etapa 53c: confirmação da expedição e diagnóstico de NPC parado
- No cais, X abre a tela de confirmação (`viagem.exp` = ilha; `pedirExpedicao`, `desenharConfirmaExpedicao`). Nela: ◄ ► escolhem a quantidade, Enter envia, Esc volta. A expedição só parte ao confirmar.
- `n.motivoParado`: quando um trabalhador não acha recurso livre, o texto (ex.: "Sem pedras livres por perto") aparece sobre ele quando o jogador está perto. É zerado em `mudarEstadoNpc`.
- `TEMPO_RENASCER` (90 s) e `TEMPO_PEDRA_VOLTA` (150 s) voltaram aos valores antigos, para os trabalhadores não ficarem sem recurso com o dia mais longo.

## Etapa 53d: minerador procura na ilha inteira
- Causa do minerador parado: `recursosDe` só aceitava pedras a menos de `MINERADOR.raio` (110 px) da Mina/cabana; acabando as pedras nesse círculo, ele esperava sem fazer nada. Agora `recursosDe` devolve todas as pedras e `escolherArvore` (que já limita à ilha inicial) escolhe a mais perto dele, como o lenhador faz com as árvores. A Mina continua sendo o plano B quando não resta nenhuma pedra na ilha.

## Etapa 54: automação de produção
- Tecnologia `producao` (Produção; exige forja e agricultura) libera as estruturas `serraria` (profissão carpinteiro) e `padaria` (padeiro). A Forja/ferreiro já fazia barras de minério sozinho.
- `PRODUCAO` (tabela): serraria = 2 madeira → 1 tábua em 6 s; padaria = 1 trigo → 1 pão em 8 s; meta padrão 30. `trabalharProcessador(n, dt)` faz o ciclo: confere meta e matéria-prima NO DEPÓSITO, desconta ao começar, entrega 1 produto no depósito ao terminar (e dá XP ao trabalhador). `n.motivoParado` mostra "Meta de estoque atingida", "Falta X no depósito" ou "Produção desligada".
- Meta: perto da serraria/padaria, teclas `-` e `+` (ou `=`) mudam a meta de 10 em 10 (0 desliga). Guardada em `c.meta` (save: 7º item de cada construção, `c[6]`).
- `ehProcessador(prof)`: ferreiro, carpinteiro e padeiro ficam no posto com estado 'forjar'.
- Itens `tabua` e `pao` (o pão deixou de ser "futuro"). Tábua: `custoMelhoria` troca metade da madeira por 1/4 de tábuas quando há tábuas suficientes (senão cobra madeira normal). Pão: tecla V cura 50% (trigo cura 25%, pão é usado primeiro); `alimentarVila` dá pão primeiro e marca `bemAlimentado` (ritmo +15%, `ritmoFome`).

## Etapa 55: som e música
- Os packs não trazem áudio, então tudo é gerado com a Web Audio API (`AUDIO`, `tom`, `ruido`, `som(nome)`). O som só liga depois do primeiro toque ou tecla (regra dos navegadores): `audioIniciar()` roda no primeiro `keydown`/`pointerdown`.
- Efeitos (`som`): golpe, acerto, morte, dano, flecha, coletar, construir, nivel, pesquisa, wave, noite, dia, aviso, viagem, expedicao, volta, comer. `SOM_MIN` limita repetição rápida. `somPerto(x, y, nome)` só toca se estiver a menos de 220 px do jogador (sons de NPCs).
- Música: `TEMAS` (dia, noite, combate) sorteia notas de uma escala pentatônica sobre acordes que se repetem; `audioTema()` escolhe o tema (combate durante a wave, noite no entardecer e à noite, senão dia); `audioMusica()` agenda as notas com 0,6 s de antecedência a cada 200 ms.
- Tecla `O` liga e desliga (guardado em `localStorage` na chave `meujogo.audio`, dentro de try/catch). Aparece na ajuda (F1).

## Etapa 53e: vagas durante a expedição
- Bug: `todosHabitantes()` não incluía `expedicao.tropa`, então a Base da Guarda parecia ter vagas livres enquanto o esquadrão estava fora; um civil era promovido e, na volta, a base ficava com mais moradores que vagas (ex.: 6/4). Agora `todosHabitantes()` inclui a tropa em expedição (ela continua ocupando a vaga, recebendo comida e melhoria de nível).
- `corrigirExcesso()`: se alguma estrutura tiver mais moradores que vagas, o mais fraco (menor nível) vira civil sem teto e aparece o aviso "ficou sem vaga". Roda ao fim de cada expedição e ao carregar um save, o que também conserta saves já lotados.

## Etapa 55b: som de cortar e minerar
- Sons `corte` (madeira) e `minerar` (pedra) tocam a cada ~0,4 s enquanto o jogador segura E num recurso (`CORTE.somT`); o som `coletar` continua ao terminar. Lenhadores e mineradores também fazem os golpes (`n.somT`, ~0,6 a 0,9 s), mas só se estiverem a menos de 220 px do jogador.

## Etapa 56 — Menu inicial e slots de save
- 3 slots: `chaveSlot(n)` (slot 1 = 'meujogo.save', antigo; 2 e 3 = 'meujogo.save2/3'); `infoSlot(n)` resume o save (nome, classe, nível, dia, wave, ilhas).
- `menu` (tela inicial) e `pausa` (Esc: continuar, som, ajuda, salvar e voltar ao menu); `iniciarJogo(slot)` carrega ou cria jogo novo.
- Delete duas vezes (em 3 s) apaga um slot. Mana agora também é salva.
- Hash `#teste`/`#semcriacao` pula o menu (usado nos testes).

## Etapa 58 — Multiplayer cooperativo (protótipo)
- Objeto `REDE` (antes do menu): modos 'off' | 'anfitriao' | 'entrando' | 'convidado'. Usa o recurso `room` do Claude (só `emit`, 4 KB por mensagem). Tópicos: `mpj` (entrar), `mpm` (mundo em pedaços), `mpe` (estado do anfitrião ~8x/s), `mpa` (ações do convidado).
- Anfitrião: roda o jogo normal; ao receber `oi`, tira uma "foto" do mundo (o mesmo JSON do save, via `REDE.captura` dentro de `salvarJogo`), comprime (gzip), divide em pedaços de ~2,8 KB e envia.
- Convidado: carrega a foto (slot temporário, nunca salva), não simula o mundo (`atualizar` pula a simulação e chama `REDE.animar`), anda e ataca; golpes viram pedidos `hit` ao anfitrião (`ferirInimigo`). Corte, construção, depósito e mochila ficam bloqueados (`REDE.proibidas`).
- Estado enviado: tempo, wave, núcleo, jogadores, inimigos/guardas/NPCs perto dos jogadores (cortado para caber em 3,7 KB). Se o número de construções/guardas/NPCs muda, o convidado pede a foto de novo (no máximo a cada 40 s).
- Limites: convidados aparecem com o sprite de civil; inimigos só miram o anfitrião/guardas; árvores cortadas só aparecem para o convidado na próxima atualização da foto.

## Etapa 59 — Mouse e controle
- `ENTRADA`: o mouse só ataca na direção do cursor (clique esquerdo/direito) e clica nas interfaces (painéis de árvore, tecnologia, viagem, expedição e barra de botões I B C H P Esc). Não anda, não corta e não posiciona construção. Listener `pointerdown` em fase de captura; `CAM` guarda a câmera.
- `PAD`/`lerGamepad(dt)`: analógico/direcional viram setas (com repetição nos menus); A=Espaço/Enter, B=Esc (modal) ou K, X=E, Y=I, LB=Q, RB=B, RT=Shift, Back=F1, Start=Esc, L3=L. Segurando LT (camada 2): A=F, B=G, X=C, Y=U, LB=P, RB=H, cima=V, baixo=M, esquerda=Z, direita=X.

## Etapa 60 — Servidor LAN
- `servidor.js` (Node, sem dependências): HTTP serve `jogo.html` com `window.MODO_LAN = true` injetado; WebSocket escrito à mão (handshake sha1, máscara, fragmentos, ping/close) que repassa cada mensagem para todos os outros clientes. Porta `PORT` (padrão 3000). Mostra endereços localhost e IPv4 da rede.
- No jogo: `LAN()` e `salaLAN()` imitam a interface do `room` (`emit/on`), então `REDE` não muda. Limites LAN: pedaço do mundo 30000 caracteres (atraso 4 ms), envio a 20 Hz, raio 700, sem corte de 3700 caracteres, log de eventos 40.


## Etapa 61 — Ajuda e tutorial
- `ajuda.aba` (0 Teclas, 1 Mouse e controle, 2 Como jogar); dados em `TECLAS_AJUDA`, `MOUSE_AJUDA`, `TUTORIAL`; `quebrarTexto` quebra linhas pela largura. Teclas ← → A D Tab e cliques em `retAbaAjuda(i)` trocam a página. `confirmarCriacao` abre a aba 2 uma vez por navegador.
- Ícones da ajuda: `FONTES.ajudaTeclas` (recorte do teclado escuro do pack, tabela `RECT_TECLAS` por tecla) e `FONTES.ajudaPack` (mouse esquerdo/direito, A B X Y, LT LB RT RB e analógico, tabela `RECT_PACK`). `teclaPack` e `spritePack` desenham em 2x; sem sprite, `teclaPack` cai na `keycap` desenhada por código.

## Etapa 62 — Tutorial em pop-ups
- `TUT` (estado) e `PASSOS_TUT` (cada passo: título, texto, teclas, `ini()` guarda o valor inicial e `feito()` diz se foi cumprido). `desenharTutorial()` roda todo quadro (chama `tutAtualizar`), `tutIniciar()` em `confirmarCriacao` (jogo novo), `tutCarregar()` em `iniciarJogo`, `tutPular()` (tecla Y ou botão `retPularTut`). Progresso em localStorage na chave `CHAVE_SAVE + '.tut'` (número do passo ou 'fim'); apagar o slot apaga também essa chave. Convidado de sala não vê o tutorial.
- Construção sem pesquisa: `alternarConstrucao` entra no modo mesmo com `ORDEM_ESTRUTURAS` vazia (mostra `casa`); `confirmarConstrucao`/`confirmarMuro` recusam e avisam; o painel mostra "Bloqueada: pesquise Moradia (H)". Tecla H fecha o modo construção. O pop-up do tutorial desce (`yTut`) quando o painel de construção está aberto.

## Etapa 63 – Minérios
- `MINERIOS` (tabela, tier) · `minDoTipo/tipoDoMin/itemMinerio` · pedra com `tipo >= 4` = veio (tipo = 4 + posição).
- `ISLAS[].recursos.minerios` + `plantarMinerios()` · `minerioDaIlha/minerioDaMina` (Mina e mineradores).
- Gerador de itens/receitas por material (`RECEITAS_METAL`, `exige` pode ser lista) · `PROCESSAR` + carvão na forja.
- `iconeMinerioItem`, `tingirArmadura`, `MATERIAL` (cores) · `migrarSave` (flag `min:1`) · `reducaoDefesa`.

## Etapa 64 – Núcleo
- `NUCLEO_VIDAS`, `nucleoMax()`, `NUCLEO_REGEN`; `nucleo.ultimoDano` em `ferirNucleo`; regen em `atualizar`; `dn` no snapshot online.

## Etapa 65 – Mina
- `FONTES.mina` (64x56, montado de walls_floors + mine_entrances) · `criarVariantes` usa `imgs.mina` para o tipo `mina` · geo da Mina: sw 64, sh 56.

## Etapa 66 – Rotas
- `bloqueadoGordo` (9 pontos) usado nas grades · NPCs: `gradeBloqueio`, `linhaLivre` (3 px, 3 linhas), `andarNpc` com detecção de travamento.
- Monstros: `memoriaMonstros/celulaBloqueadaM/linhaCelulas`, `acharCaminhoMonstro` (A* com heap, busca limitada, devolve o ponto mais próximo se fechado), `rumoInimigo` (usado em `atualizarInimigos` e nas invocações), orçamento `planoMs`.

## Etapa 67 – Estilos e mouse
- `ESTILOS_CASA`, `PAL_TELHADO`, `estiloDeCasa` (recolore a casa e põe porta/janela), `criarEstilos` → `variantes['tipo#v']`; `NUM_VAR`, `varSel`, `trocarEstilo`.
- Construção: `c.v` (estilo) salvo em `c[7]`; `ENTRADA.fantasmaAtivo/posFantasma/celulaMuro`, roda do mouse, clique/arrasto.
- Novos: `venda`, `cais` (campo `enfeite`), sprites `FONTES.portas/janelas/banca_min/banca_feira/peixaria`.

## Etapa 68 — Fazenda, Cozinha e fome
- `CULTURAS` (id, nivel, cresce, sac, sp): ordem = ordem das linhas. `FONTES.culturas` (atlas 144x672: 5 estágios + ícone por cultura) e `FONTES.soloFazenda` (terra 48x48).
- `atualizarFazendas`/`campoValido`/`limparTerreno`/`desenharSolo`/`desenharCanteiro`: campo em `e.campo` (não salvo; recriado ao carregar), plantas em `e.canteiros` {r,k,cult,t}.
- `ITENS[...].sac` = saciedade; `prato:true` = comida cozida. `comidasIds`, `curaDe`, `comer`, `fomeDe`, `fomeVila`, `alimentarVila`.
- `PRODUCAO.<tipo>.receitas[]` (entrada, saida, dur, nivel); `receitasLiberadas`; `trabalharProcessador` cozinha a receita mais escassa. Ids internos continuam `padaria`/`padeiro`.

- (68b) `planejarCampo(e)` devolve `e.campo.blocos` [{x,y,w,h,r0,n}] (linhas r0..r0+n-1 de cada bloco); `blocoValido` exige grama com `CAMPO.margem` (16 px) de folga; `blocosVisiveis` desenha só as linhas/colunas já liberadas.

## Etapa 68b — campo por células
- `planejarCampo(e)` escolhe células `{x,y,cult}` (`e.campo.cels`, `e.campo.set`); `limparTerreno` remove obstáculos; `desenharSolo` desenha terra por célula; `atualizarFazendas` cria plantas só das culturas liberadas (`CAMPO_POR_CULTURA` = máx. de células por cultura). `lugarValido('fazenda')` exige que o campo caiba.

## Etapa 69 — janela da Vila
- `vila {aberta, aba, rolar}`, `tratarTeclaVila`, `desenharVila` (3 abas), `statusDe`, `infoEstrutura`, `PROF_NOME`/`PROF_ICONE`. Tecla Tab abre/fecha; entra em `painelAberto`, `modal()` e `desenharHudEsquerdo` ficou com núcleo + wave + atalho.

## Etapa 70 — cliques e roda
- `ENTRADA.iniciar`: handler `wheel` (modal rola listas; construindo troca estilo); `pointerdown` trata Vila, atalho do HUD e `ACOES_MUNDO` (preenchida por `linhaAcoes` via `registrarAcao`). Mochila usa `mochilaToque` para o duplo clique.

## Etapa 71
- `usarHabilidade(0)` no clique direito (ENTRADA), `usarHabilidade(1)` no Espaço; `atacar()` só em J/clique esquerdo. `c.semTetoDesde` (dia + t) em `atualizarCivis`: com 1 ciclo sem casa o civil sai da lista. `desenharHabilidades` e `retBotao` reposicionados.

## Etapa 72
- `ehRemoto(n)`, `ilhaDoPosto`, `trabalharRemoto` (`REMOTO.ciclo`, `chanceMinerio`): usa `ISLAS[k].recursos` (pedras, minerios, arvores). `migrarSerraria(d)` roda antes da validação do save e refaz os índices de `construcoes`.

## Etapa 73 — Colônias (código)
- `ESTRUTURAS.nucleoAv`; `motivoColonia(tipo,f)` valida onde construir; `nucleoDaIlha(k)` devolve o núcleo ligado da ilha k.
- `guardaRemoto(g)` / `guardasVila()`: guardas de postos em outras ilhas ficam fora de combate, esquadrão e expedição.
- `atualizarColonias(dt)`: nível/vida do núcleo, cura da guarnição e `incursao(k,nuc,gente)` (ataques abstratos aos trabalhadores).
- `trabalharRemoto` exige a conexão.

## Etapa 77 — Árvore de tecnologia
- `TECNOLOGIAS[]`: cada nó tem `cat` (grupo), `col`/`lin` (posição), `req`, `custo` e, opcional, `breve:true` (não pesquisável).
- `TEC_CAT` = cor e nome de cada grupo; `TEC_LINHAS` = rótulos na coluna 0; `posTec` usa `TEC_W`/`TEC_H`.
- `TEC_ESTRUTURA`: `venda` → `comercio`, `cais` → `pesca`.

## Etapa 78 — Feira
- `loja {aberta, aba, sel}`, `COMPRAS` (id, preço), `precoVenda(id)`, `itensVenda()`, `negociar(todos)`, `tratarTeclaLoja`, `desenharLoja`, `cliqueLoja`, `pertoDaVenda`, `moedaChip`.
- Save: campo `moedas`. Venda continua `enfeite:true` na tabela de estruturas só para não ter trabalhador.

## Etapa 79
- `ITENS.cetro_<metal>` com `invoc {aliadoDano, aliadoVida, aliadoVelAtq, aliadoVel, limite}`; `bonusCetro(k)` e `bAliado(k)` somam árvore + cetro.
- Atributos: `arvPos(i)`, `efeitoNo(n, r)`, `ARV_POR_COL`; nós sem `req`.

## Etapa 80
- `ITENS.peixe`, `criarIconePeixe`, `PESCA`, `atualizarPesca(dt)` (chamada junto de `atualizarColonias`). `precoVenda` agora cobre `tipo` ferramenta/arma/armadura pelo `nivel`.

## Etapa 81
- `margemValida(f, g, x0, x1, y0, y1)`: regra de posição do Cais, usada em `lugarValido` no lugar do teste de "tudo grama".

## Etapa 82
- Só mudou o campo `custo` dos nós em `TECNOLOGIAS` (e as descrições). Ordem das ilhas e seus minérios: ver `ISLAS[].recursos.minerios`.

## Etapa 83
- Save extra `<chave>.dia` (cópia do save do início do dia). `diaPonto`, `pontoDeRetorno()`, `derrotaPonto`, `carregarUltimoDia()` (usa `sessionStorage 'meujogo.auto'` para pular o menu), `novoJogoDepoisDaDerrota()`.

## Etapa 84
- `MERCADO {fator, alta, dia}`, `fatorMercado`, `precoAtual`, `atualizarMercado(dt)` (junto de `atualizarPesca`), `chamarViajante`, `precoViajante`. A entrada especial `'@viajante'` na lista `COMPRAS`. O estado do mercado não é salvo (recomeça normal).

## Etapa 85
- `comporWave` filtra monstros fracos nas waves altas e reduz a estreia de monstros fortes. `chefeDaWave` usa só os 6 chefes finais depois da 1ª volta. Novos desbloqueios em `WAVES.desbloqueios` (waves 43 a 64).

## Etapa 86 — funções novas
- `estruturaSobFantasma()` escolhe a estrutura (mouse: sob o cursor; teclado: a mais perto do jogador).
- `reembolsoDe(c)`, `demolirEstrutura(c)`, `pedirDemolir()` (confirmação com Del duplo em 3 s), `virarCivil(h)`.
- `iniciarMover()`, `confirmarMover()`; variáveis `movendoEst` e `demolirPedido` (declaradas no topo do script; não usar o nome `movendo`, que já existe localmente em `atualizar`). A estrutura movida recebe `c.movendo = true` e é ignorada por colisão, validação e desenho.
- `CAIS_DECK`, `naPlataforma(x,y)`, `aguaLivre(x,y)`: deque andável do Cais; `geo.ox` desloca o desenho para a esquerda; `margemValida` exige loja em terra e píer sobre a água.

## Etapa 87 — funções novas
- Paleta: `retPaleta(i)`, `desenharPaleta()`, `escolherConstrucao(i)`, `trocarConstrucao(dir)`.
- Ferraria/bancada: `RECEITAS_ESTACAO` (tudo da estação), `RECEITAS` (já filtrada), `aplicarFiltroFabrica()`, `mudarFiltroFabrica(qual, dir)`, `FAB_CATS`, `matDe`, `nomeMat`; estado em `fabrica.cat/mat/soFaltam/soProntas`. `aplicarFiltroFabrica` roda na carga do script (antes de existir o jogo), por isso a ordenação usa try/catch.
- Remoto: `ehRemoto` inclui `agricultor`; `trabalharRemoto` produz trigo; `motivoColonia` barra ferraria e padaria fora da ilha principal.
- Bestiário: `bestiario {aberta, sel, topo, abates}`, `registrarAbate(tipo)` (chamado na morte de qualquer inimigo), `listaBestiario()`, `figuraMonstro(tipo)` (recorta o quadro de frente e gera a silhueta), `desenharBestiario()`, `tratarTeclaBestiario(e)`. Persistência em `localStorage['meujogo.bestiario']`.

## Etapa 88 — funções novas
- Chat: `chat {msgs, digitando, texto, rolar, hist, rect}`, `logar(texto, cor, global)`, `chatMsg`, `abrirChat/fecharChat/enviarChat`, `campoChat()` (um `<input>` escondido recebe o texto, por causa de acentos), `desenharChat()`. Rede: mensagens `chat`, `log` e `reviver` em `mpj`/`mpa`.
- Reviver: `reviverJogador()`, `atualizarReviver(dt)`; o estado "caído" viaja em `pos` (`m`) e na lista de jogadores do anfitrião (8º campo).
- Melhorias: `MELHORIA_MULT`, `MELHORIA_MINERIO`, `custoMelhoria`; `NIVEL_MULT` e `multNivel(w)` (substitui o `1 + 0.25 * (nível - 1)`).
- Invocações: `forcaInvocacao(tipo)`, `ordenarInvocacoes()`, `trocarInvocacao(dir)`, `invocarMostrar`.
- Roda do mouse: no modal, ela vira setas (`tecla('ArrowDown')`) para os painéis que usam lista.

## Etapa 89 — Dicas e tela inicial
- `NOME_JOGO`, `VERSAO_JOGO`: constantes logo após `CHAVE_BESTIARIO`; usadas em `desenharMenu`.
- Módulo de dicas (antes de `ciclo`): `DICAS` (id → texto), `DICAS_ESTADO {ligadas, vistas}`, `atualizarDicas()` detecta a primeira abertura de cada painel, `desenharDicas()` mostra o cartão (embaixo se há painel aberto, no topo caso contrário). `ciclo` chama `desenharDicas()` após `desenharTutorial()`.
- `ITENS_PAUSA`: item "Dicas" (índice 2) alterna `DICAS_ESTADO.ligadas`.

## Etapa 90 — Aptidões e troca de função
- `APTIDOES` (id → nome, prof, desc), `sortearApt()`, e os auxiliares `aptCombina/aptRitmo/aptQtd/aptVida/aptDano/aptCura/aptXp`, definidos junto de `velNivel`. O campo `apt` nasce em `baseHabitante`, passa por `virarCivil`/`promover`/`corrigirExcesso` e é salvo como `ap` (civis, lenhadores, guardas); `carregarNivelNpc` o lê.
- Onde as aptidões entram: ritmo (`aptRitmo`) em mina, coleta, ferreiro, processador e trabalho remoto; quantidade (`aptQtd`) nas cargas; vida (`aptVida`) em `aplicarNivel`; dano e cura nos guardas, arqueiros e curandeiros; XP em `ganharXpNpc`; velocidade em `velNivel`.
- Troca de função: `opcoesTroca(h)`, `reatribuir(h, op)`, `abrirTroca/aplicarTroca/moverSelVila`, tela `desenharTroca`, retângulos `RETS_VILA/RETS_TROCA`. `civil.semProf` (salvo como `sp`) impede `atribuirProfissoes` de escalar o habitante.
- Criação: `sortearPersonagem()` e a linha `sorteio` em `CAMPOS_CRIACAO`.
- Equilíbrio: ver `comporWave` (limite 14/vida na estreia) e os dados de `ogro` e `cavaleiroChefe`. Scripts de teste usados: `bal2.js` (simulação de waves com repetições), `bal5.js` (vida total por wave).

## Etapa 91 — Catálogo de aptidões
- `APTIDOES[id] = { nome, profs, desc, ef }`; `profs` é a lista de profissões onde vale (`null` = geral). Campos de `ef`: `ritmo, qtd, vida, dano, cura, xp, vel, atq, alc, crit, fome, raio`. Para criar uma aptidão nova basta acrescentar uma linha (e, se usar um campo novo, ler com `aptE(n, 'campo', neutro)` onde o efeito acontece).
- `aptDe/aptE/aptServe/aptCombina/aptProfsTxt`: leitura dos efeitos e dos textos das telas. Ganchos: `atqNivel` (atq), `velNivel` (vel), `ritmoFome` (fome), `golpeDoGuarda` (crit) e as checagens de alcance do arqueiro (`alc`), mais o raio do curandeiro (`raio`).

## Etapa 92
- `candidatosAlvo/alvoValido/ferirAlvo`: incluem `REDE.outros()` quando anfitrião; `ferirAlvo` envia `mpj {k:'dano', to, d}`; `rx_mpj` aplica via `ferirJogador` (só do anfitrião).
- `REDE.ordem()` + `ct[4..5]` e `cv` no snapshot `mpe` para civis; `atualizar` do convidado chama `atualizarVidaJogador`.
- `retPaleta` adaptativo; de-sobreposição de `avisos` em `desenharInterface`.

## Etapa 93
- `desenharAjuda` aba 1 reescrita (texto em x=222, largura 318); `miniMouse(tipo,x,y)` novo; `teclaPack` reconhece os nomes de mouse.

## Etapa 94
- Constantes `T_DIA` (05:50) e `T_NOITE` (19:00); `faseDoDia`, `avancarTempo`, `dormir`, `desenharIluminacao` e o aviso do relógio usam elas.

## Etapa 95
- `APT_ICONE`/`aptIcone(id)`; novos ícones em `ICONES_UI`. `efeitosNivel`, `ganhoProximoNivel`, `desenharCartaoEstrutura` (aba Estruturas, cartões de 43 px).

## Etapa 96
- `posicaoMinaFixa(k)`, `garantirMinasDasIlhas()` (chamada em `iniciarJogo`), flag `c.pre`; `minerioPorQualidade`, `melhorTierDaIlha`, `minerioDaMina` com pesos; `minaDe` por ilha; preferência em `escolherArvore` e no estado `procurar`.

## Etapa 97
- `statsInvocacao(tipo)` devolve valores base e finais (vida0/vida, dano0/dano, vel0/vel, dps0/dps, cad0/cad); `desenharInvoc` mostra base → total.

## Etapa 98
- `LINHAS_ACAO` (de-sobreposição em `linhaAcoes`); `desenharDicas` com faixa no topo quando há painel modal.

## Etapa 99
- `salaLAN()`: função `conectar()` com reconexão (backoff até 5 s) e `setInterval` de `png`; `REDE.reconectou()`; avisos de espera em `REDE.entrar`.
- `servidor.js`: `c.ip`, `c.msgs`, log de `mpj oi`, descarte de `png`, `setKeepAlive`.

## Etapa 100
- `REDE.aliadosOutros()`, `animarAli`, `salvarConvidado`, `chaveOrig`, `jaEntrou`; campo `uid` em cada invocação; `candidatosAlvo/alvoValido/ferirAlvo` aceitam invocações-proxy (`prox`).

## Etapa 102
- Ramo do convidado em `atualizar`: + `atualizarPortoes`, `audioTema`, crescimento de `canteiros`; `rx_mpe` compara fase/wave anterior (`ultimoAviso`) para mostrar avisos.

## Etapa 103
- `custoMelhoria` usa `'barra_' + id`; `promover` e `atualizarCivis` corrigem posição entre ilhas; snapshot `il`.

## Etapa 104 — Itens no chão e encomendas no coop
- Seção nova logo depois de `adicionarItem`: `CHAO` (máx. 200, raio de pegar 14 px, `longe` 26 px), lista `itensChao` (`u`, `id`, `q`, `x`, `y`, `t`, `b` = quem soltou, `local` = convidado ainda sem confirmação), `criarItemChao()`, `porNoChao()` (no convidado vira o pedido `soltar`), `soltarDaMochila(tudo)` (tecla `X`/`Shift+X` em `tratarTeclaMochila` e retângulos `soltar` em `RETS_MOCHILA`), `chaoLiberado`, `atualizarChao(dt)` (chamada em `atualizar`; no convidado vira o pedido `pegarChao`; parada enquanto `REDE.modo === 'entrando'`), `receberItens(d)` (convidado: põe na mochila e o que sobra cai no chão), `desenharItemChao()` (na lista ordenada por y de `desenhar`).
- `retirarEncomendas(f)`: no convidado envia `retirar` com o que cabe na mochila.
- REDE: pedidos novos no anfitrião `retirar`, `soltar`, `pegarChao`; resposta `mpj` `itens` (`d` = { id: qtd }); no estado transmitido entram `fe` ([índice, fila, saída] de cada ferraria) e `ch` ([u, id, q, x, y, b] dos itens perto dos jogadores; entra no corte de 4 KB).
- Save: campo `chao` ([id, q, x, y, u]).

## Etapa 105 — Aba Habitantes
- `vila.filtro` ('todos', profissão ou 'sobra') e `vila.ordem` (índice em `ORDENS_VILA`: profissão, nível, aptidão, local). `PROF_ORDEM`, `aptSobra(h)` (aptidão de profissão sem uso), `curtoIlha(i)`, `localDe(h)` (estrutura · nível · ilha), `filtrosVila()` (chips com contagem), `listaVila()` (lista filtrada e ordenada da aba), `mudarFiltroVila(d)`.
- Teclas na aba Habitantes: `Q`/`Shift+Q` filtro, `O` ordem. `RETS_VILA` ganhou retângulos `filtro` e `ordem` (clique). `abrirTroca`/`aplicarTroca`/`desenharTroca` procuram o habitante em `todosHabitantes()`; `moverSelVila` usa `listaVila()`.

## Etapa 106 — Menu inicial
- `menu` ganhou `tela` ('principal', 'criar', 'slots', 'codigo', 'opcoes'), `modo` ('novo', 'carregar', 'hospedar', 'entrar'), `depois` (o que fazer após criar: 'jogar', 'hospedar', 'entrar'), `pend` (personagem criado: nome, classe, aparência), `slot`, `aviso`.
- `BOTOES_MENU`, `ITENS_OPCOES`, `TITULO_SLOTS`, `MENU_RETS` (áreas clicáveis), `slotLivre()`, `menuAvisar()`, `menuCriar(depois)` (avisa se não há slot livre), `menuPersonagemCriado()` (chamada por `confirmarCriacao` quando o menu está ativo), `aplicarPersonagem(p)`, `iniciarJogo(slot, pend)` (jogo novo com o personagem do menu já salva o slot e começa o tutorial, menos para quem vai entrar numa sala), `itensSlots()`, `escolherSlot()`, `menuVoltar()`, `acaoPrincipal()`, `acaoOpcao()`, `rotuloOpcao()`, `apagarSlot()`, `botaoMenu()`, `desenharFundoMenu()`. A Ajuda (F1) também abre por cima do menu.
- Áudio: `AUDIO.musica` e `AUDIO.efeitos` (ganhos `mus` e `fx`), `audioGravar()`, `audioAplicar()`, `musicaTocando()`, `sonsTocando()`, `alternarMusica()`, `alternarSons()`; salvo em `meujogo.audio`. `ITENS_PAUSA` com Música e Sons.

## Etapa 107 — Variedade de habitantes
- `NOMES`: 144 nomes. `OPCOES_VISUAL` ampliado (cabelo +4, corCabelo +ruivo/grisalho, camisa +11 incluindo `jacket_*`, calca +vermelha e `skirt_*`); `NOME_OPCAO` com os rótulos. As 252 camadas novas estão numa segunda linha `Object.assign(FONTES, {...})` logo depois da primeira (mesmo padrão `c_<anim>_<tipo>_<variação>`).
- `ROUPA_PROFISSAO` virou paleta (listas `camisa`/`calca` por profissão + `civil` com tudo). `sorteioId(id, k)` / `doId(id, k, lista)` escolhem a aparência de forma fixa por id. `CABELOS_NPC`, `CORES_CABELO_NPC`. `aparenciaDoLenhador(id, tipo)` usa isso; `desenharLenhador` monta também os civis em camadas (os sprites `civilAndar`/`civilIdle` ficaram sem uso).

## Etapa 108 — Soldados em camadas
- `spriteDoGuardaBlindado` foi trocado por `spriteDoSoldado(g, anim)`: `ROUPA_SOLDADO` (paleta de camisa/calça por profissão), `PECAS_SOLDADO` (peças de armadura: guarda peitoral+ombreiras, arqueiro luvas, curandeiro nenhuma; `guardaBlindado(g)` = armadura completa), `aparenciaSoldado(g)` (usa `doId`). `desenharGuarda` usa só `spriteDoSoldado` (as imagens `guardaIdle/Andar/Ataque`, `arq*` e `cur*` ficaram sem uso nos NPCs).

## Etapa 109 — Estágios visuais dos soldados
- `ESTAGIOS_SOLDADO` (por profissão, 5 estágios de [peças, material]), `CORPO_TODO`, `COR_ESTAGIO` (`{ peca: [r,g,b] }` ou `true` = armadura original do pack), `estagioSoldado(g)` (lê o nível de `g.posto || g.casa`). `spriteDoSoldado` usa o estágio (a chave do cache inclui o nível, então a melhoria aparece na hora). `PECAS_SOLDADO` e `guardaBlindado` saíram.
- `tingirPeca(img, rgb, pele)`: pinta a peça inteira pela luminosidade (o `tingirArmadura` antigo só pinta os pixels cinza e continua sendo usado na armadura do jogador). `montarCamadas` aceita `{ peca: [r,g,b] }` como valor de `arm(parte)`.

## Etapa 110 — Requisitos
- `TECNOLOGIAS`: forja (col 2, req pedra), mineracao (col 3, req forja), armaduras (req mineracao), quartel e treino1 (req guarda + forja + barcos), comercio (req producao + barcos), barcos (col 2, lin 5, req casas), pesca (col 3, lin 6), colonias (col 5, lin 5). Regra checada: nenhum nó na mesma casa; todo requisito numa coluna à esquerda; toda pesquisa que pede barras tem Navegação e Forja antes.
- `motivoSemPesquisar` lista todas as pesquisas que faltam. `ISLAS` floresta: custo com `barra_cobre: 4`.
- `ESTAGIOS_SOLDADO` usa 'cobre', 'ferro', 'ouro'; `COR_ESTAGIO.cobre` mais escuro; os outros metais vêm de `MATERIAL`.

## Etapa 111 — Permissões no coop
- Antes do `REDE`: `PERMISSOES` (chave, nome), `PERM` (valores do anfitrião, salvos em `meujogo.permissoes`; `dormir` começa desligado), `salvarPerm`, `nomePerm`, `PERM_DO_PEDIDO` (pedido do convidado → permissão), `semPermissao(k)` (convidado: avisa e bloqueia), `oferecer(custo)` (convidado: tira da própria mochila o que falta no depósito e manda no campo `of` do pedido).
- `REDE.perms` (lista recebida no estado, campo `pm`), `REDE.comOferta(o, of, fn, deuCerto)` e `REDE.devolver(o, of)`; `REDE.exec` fica ligado durante `executar` e faz `totalDe`/`gastar` usarem só o depósito. `REDE.estoque()` passou a ser só o depósito. `rx_mpa` recusa pedidos sem permissão (e devolve a oferta). Pedidos novos: `demolir`, `mover`, `funcao` (`id2`, `cx`, `cy`), `viajante`. `soma()` inclui a posição das construções.
- `atualizar`: com `DORMIR.oferta` (ou derrota) o anfitrião continua chamando `REDE.transmitir`. `dormir`/`continuarNoite`/esquadrão checam `semPermissao('dormir')`.
- Pausa: item "Permissões dos convidados" (`pausa.perm`, `pausa.psel`, `desenharPermissoes`, `RETS_PERM`). Moedas do convidado entram em `montarMundo`/`salvarConvidado`.

## Etapa 112
- `carregarUltimoDia()` carrega `derrotaPonto` sem `location.reload` (limpa inimigos, flechas, setas, magias, explosões, curas e aliados; monta o mapa de novo) e manda `mpj recarregar` aos convidados (eles chamam `resync(0)`). `novoJogoDepoisDaDerrota` manda `mpj fechou` (convidado salva e volta ao menu). Estado transmitido: `dr` (derrota). `montarMundo` zera `derrota` e `DORMIR.oferta`.
- Eventos de recurso novos: `a0` (árvore tirada sem muda) e `b-` (muda tirada), usados por `limparTerreno`. `REDE.fazendasConvidado` também limpa mudas/árvores dentro das células do campo a cada 2 s.

## Etapa 113
- Aba Estruturas da `desenharVila`: lista só as construções com `!c.pre` ou cuja ilha (`ilhaDe(c)`) está em `ilhasDesbloqueadas`.

## Etapa 114
- `progressoNpc(n)` (0 a 1 ou null: `job.t/job.dur` de quem trabalha na oficina; `progresso` em `cortar`/`mina`) e `cargaVisivel(n)` (item carregado só em `voltar`/`casa`). No convidado usam `n.mostraProg` / `n.mostraCarga`, que chegam no estado (`s.n`: 7º campo = item carregado, 8º = progresso × 20 ou -1).
- `desenharLenhador` desenha uma barra só (azul) e o ícone do item; a Mina desenha as barras de quem está dentro (`minaDe(n) === c`). `case 'procurar'`: com carga sobrando vai para `voltar`.

## Etapa 115
- Estado transmitido `tm[0]` com 5 casas decimais; `REDE.animar` avança `TEMPO.t` em `dt / DURACAO_CICLO` no convidado.

## Etapa 116
- `REDE.resync` não muda mais `modo` para 'entrando': usa `REDE.baixando` (some depois do download ou em 15 s). `rx_mpm` só mostra o progresso na primeira entrada. `montarMundo` guarda e devolve o estado da tela do convidado (`construindo`, `tipoConstrucao`, `mochila`, `mochilaSel`, `fabrica`, `vila`, `tec`, `arvore`, `loja`, caído/invulnerável) e, depois da primeira vez, não limpa `inimigos` nem mostra "Conectado!". Fila `REDE.ev` até 160; estado manda `ev.slice(L ? -120 : -25)`.

## Etapa 117 — Online
- `aplicarVila(d)`: trecho do `carregarJogo` que monta construções, civis, trabalhadores, guardas e expedição (usado também na atualização parcial).
- Atualização parcial: o convidado que já entrou manda `oi` com `p: 1`; `enviarMundo(peer, parcial)` manda só as chaves da vila + `arvores`, `pedras`, `pedrasQuebradas`, `brotos` e `evSeq` (cada pedaço com `pv: 1`); `rx_mpm` junta e chama `montarParcial()` (aplica recursos, `reconstruirRecursos`, `aplicarVila`, depósito, núcleo, pesquisas, esquadrão; `evVisto = evSeq`).
- Jogadores remotos: `codEquip()` (ids de capacete, peitoral, perneiras e luvas); `pos` do convidado leva `at` (atacando) e `eq`; a lista `j` do estado leva os dois para todos. `desenharOutro` usa a animação `ataque` (`o.tAtk`) e pinta a armadura pela cor do metal (`MATERIAL`).

## Etapa 118
- `codEquip()` inclui a arma (5º item). `desenharOutro`: com arma de longe (`proj`) usa a pose `idle` e `desenharArmaDoJogador(x, y, dir, quadro, idArma)` (parâmetro novo `idArma`).
- Saída: `REDE.sair()` (no `pagehide`) manda `mpj saiu` (`quem` = id do jogador); `servidor.js` lembra `sala` e `peer` de cada conexão e, ao fechar, repassa `{ k: 'saiu', c, p }`. Anfitrião: `tirarJogador(id, motivo)` (também chamado em `transmitir` depois de 12 s sem `pos`; `o.sala` guarda o peer de cada convidado). Convidado: se quem saiu é o anfitrião, salva e volta ao menu.

## Etapa 119
- `ITENS_OPCOES` ganhou 'creditos' (mostra os créditos com `menuAvisar`). Botões de Opções com 34 px de espaço. Rodapés de crédito do menu e da Pausa removidos.

## Etapa 120
- `carregarJogo`: a migração producao→comercio e barcos→pesca só roda com `d.moedas === undefined`. `REDE.montarParcial` refaz `pesquisado` a partir de `d.tecnologias`.

## Etapa 121
- `REDE.soma()` ignora o `meta` do Núcleo Avançado. `montarParcial`/`montarMundo`: se `movendoEst` sumiu, acha a mesma construção (tipo + posição) e continua movendo; se não achar, sai do modo construção.
- servidor.js: `paginaPronta()` lê o jogo.html uma vez (refaz se o arquivo mudar), guarda a versão gzip e um ETag; responde 304 com `If-None-Match` igual, gzip com `Accept-Encoding: gzip`, `Cache-Control: no-cache`.

## Etapa 122
- `ferrAtual()` (1 machado, 2 picareta, 0 nada) e `progCorte()` (0 a 20 ou -1) vão no `pos` do convidado (`fe`, `pg`) e na lista `j` do estado (11º e 12º itens). `desenharOutro` usa a animação `machado`/`picareta` e desenha a barra azul.

## Etapa 123
- `erroCarga` (motivo da última falha de `carregarJogo`). `iniciarJogo`: se havia save e não carregou → `semSalvar`, guarda `CHAVE_SAVE + '.falhou'` e `meujogo.erroCarga`, `sessionStorage meujogo.falhou` e recarrega; `menuAbrir` mostra o aviso. Save que carrega bem → cópia `CHAVE_SAVE + '.bak'`. `infoCopia(n)`/`recuperarCopia(n)` (tecla R em Carregar jogo). `apagarSlot` remove '', .tut, .dia, .bak, .falhou.

## Etapa 124
- Estado: `w` = [número, ativa, total, restantes, abates, concluídas]; `bo` = [tipo, vida, vidaMax] do chefe vivo (ou 0). Convidado: `REDE.restam` (usado por `restantes()`), `REDE.chefe` (usado por `desenharBarraChefe`).
- `marcarMinasDasIlhas()` (só marca `pre` nas Minas das posições fixas; não cria) roda depois de `aplicarVila` no `carregarJogo` e no `montarParcial`.

## Etapa 125
- `ciclo`: com `REDE.modo` anfitrião/convidado, `atualizar` roda mesmo com a Pausa aberta; `abrirPausa` limpa `teclas` e `ENTRADA.cancelar()` no coop. `rx_mpa` de um id desconhecido manda `mpj reentrar` (o convidado responde com `oi p:1`).
- Civis: `fica` (primeiro morador; salvo como `fi`) não vai embora; sem casa, à noite/entardecer andam até o núcleo e ficam `dentro` (`tAbrigo`, teleporta depois de 25 s); de manhã saem.
- Estado: `mk` (MERCADO.alta e fator), `sv` (setas dos arqueiros), `fi` (projéteis dos monstros, `visual`), `cu` (curas). Pedido `mercado` (convidado vendeu). `REDE.tiro()` + `tiroVisual()` (flecha/magia com `visual: true`: não fere, a magia só explode). Convidado roda `atualizarSetas` e o tempo das curas.
- `CHAO.dura` (900 s): `it.idade` (salva como 6º campo do `chao` e enviada no `ch`).
- `menuVoltar`: Esc em slots (modo novo) volta à criação com `menu.pend`.

## Etapa 126
- `case 'procurar'` do minerador: Mina com vaga (conta quem está em `mina` ou `irMina`) → `escolherArvore(n, true, true)` (novo parâmetro `raro`: maior tier, depois o mais perto) → pedra; na ilha só com carvão mantém a alternância por `queroMinerio`. `trabalharNaMina`: minério sempre nas ilhas com minério. `minerioDaMina`: pesos 3^i.
- `BARRAS_MELHORIA` (por índice de ilha) e `butimExpedicao(k, sorteios)` (pesos por entrada; `@moedas`; equipamento raro com `mat` da ilha). `concluirExpedicao` usa os sorteios (`EXPED.butim` ficou sem uso).

## Etapa 127
- `CURANDEIRO`: vel 50, alcance 34, raio 320, novos `raioSoldado` 460, `raioRemoto` 220, `prioSoldado` 0.3.
- `atualizarCurandeiro`: centros = [posto, núcleo] (seguir: [jogador]; remoto: [posto]). Soldados (`ehSoldado`) usam `raioSoldado` e só contam se forem do mesmo lugar (remoto/vila e mesma ilha); a escolha é pelo menor `fração de vida − prioSoldado` (soldados na frente). Tudo multiplicado por `aptE(g, 'raio')`.

## Etapa 128
- `FONTES.uiPack` (288x56): peças do SmallBurg UI pack — x 0 janela creme com moldura (B 7), x 48 campo creme (B 5), x 96/144/192/240 botões creme/laranja/cinza/verde (B 4); em y 48 a tecla (46x8, B 3).
- `painel` (claro) e `slotUI` (claro) usam o uiPack; `botaoPack(cor, x, y, w, h)` + `BOTAO_PACK`; `botaoUI` (claro) = verde/cinza; `keycap` = tecla do pack; `placaTitulo` fora das janelas = botão laranja.
- `emClaro(fn)`: desenha em estilo claro (texto escuro). `desenhar()` zera `claro` a cada quadro. `linhaAcoes` não desenha fundo dentro de janela clara.
- Convertidos para claro: `desenharPausa`, `desenharPermissoes`, `desenharDicas` (não modal), `desenharTutorial`, morte/oferta/derrota em `desenharInterface`, painel de `desenharModoConstrucao`, `desenharHudEsquerdo` (campo creme), botões do `desenharMenu`/`botaoMenu`, `ENTRADA.desenhar` (atalhos) e `desenharPaleta`.

## Etapa 129
- `menuClique`: age no 1º clique em tudo, exceto slots em `menu.modo === 'carregar'` (1º escolhe, 2º carrega; toque age direto). Novo `pointermove` no menu: o botão sob o mouse vira `menu.sel` (não em Carregar, criação, código, aviso ou toque).

## Etapa 130
- Removidos `gradeBloqueio`, `linhaLivre` e o `acharCaminho` antigo (grade só da ilha inicial, refeita inteira). `bloqueadoGordo` continua.
- `acharCaminhoMonstro(x0, y0, x1, y1, tol, iterMax)` agora usa `memoUso` (memória de células): `memoM` (monstros) ou `memoN` (habitantes, `memoriaNpcs`, com `portaLivre` = portões contam como abertos). `acharCaminhoNpc` = tol 9, 6000 iterações.
- `andarNpc`: orçamento `planoNpcMs` (4 ms/quadro, zerado em `atualizarInimigos`), replanejamento em 2–4 s ou ao bater (`rotaAte`), corte de caminho com `linhaCelulas` a cada 150 ms, afastamento de `npcs/guardas/civis` a menos de 10 px (só longe do destino), rumo suavizado `n.hx/n.hy` (~0,1 s), direção do desenho com folga de 30%, saída de lugar bloqueado com `livrePerto`.

## Etapa 131
- Removidos os atalhos Q/Tab (`trocarConstrucao`) e Digit/Numpad (`escolherConstrucao`) do teclado no modo construção; Tab só faz `preventDefault`. `desenharPaleta` sem número. `trocarConstrucao` fica só para o LB do controle (`lerGamepad`).

## Etapa 132
- CSS: `body.toque` = tela cheia (100dvh, canvas 16:9 centralizado, fundo #0e1220); `#girar` em retrato; `.bt` no estilo do pack; `#joy` flutuante (`.on`).
- `JOY {ativo, x, y, usos}`: o movimento do jogador usa `JOY.x/y` quando não há tecla (analógico, `correndo` se |v| > 0,85); a esquiva também.
- `prepararBotoes`: joystick em `pointerdown` de captura na janela (metade esquerda, fora de hotbar/painel de status/paleta/tutorial/dica/atalhos e sem painel aberto); botões `bHab1/bHab2` (K/L) com nome de `HAB_CLASSE`; atualização de rótulos/visibilidade a cada 150 ms; tela cheia + `screen.orientation.lock('landscape')` no 1º toque.
- `ENTRADA.botoes()` (BOTOES ou BOTOES_TOQUE) e `retBotao` no alto à direita no toque. O `pointerdown` do ENTRADA aceita toque para a interface (`toqueDedo`) e para antes das ações no mundo.

## Etapa 133
- Detecção de celular em `ligarControlesDeToque`: user agent móvel, iPad (Macintosh + toque) ou `(hover: none) and (pointer: coarse)`; o `touchstart` que ligava os controles saiu.
- `FONTES.uiPack` ganhou em y 56 quatro ícones 16x16 (golpe, magia azul, magia vermelha, mochila). `estilizarBotoesToque()` cria as variáveis CSS `--bt-creme/laranja/verde/cinza` (border-image de 9 partes) e põe ícone (`<canvas>`) + rótulo (`<span>`) em cada `.bt`.
- CSS do canvas do jogo agora é `#jogo` (antes `canvas`, que pegava os ícones). `desenharHabilidades` não roda no toque.

## Etapa 134
- `JANELA_X {gravar, r, botao}`: `painel` (claro) grava a 1ª janela grande (≥ 300x100) desenhada no bloco das janelas de `desenharInterface` (e na Ajuda do menu); `desenharX()` desenha o X (botão laranja do pack) e um `pointerdown` de captura na janela chama `fecharJanelas()`.
- `postoMilitarPerto()` (guarda/quartel/enfermaria da ilha inicial, via `construcaoPerto`), `NOME_ORDEM`. Tecla M exige o posto perto; `rotuloConstrucao` mostra a ação M; botão de toque `bEsquadrao`.

## Etapa 135
- `LARGURA/ALTURA` agora são `let` e mudam em `ajustarResolucao()` (usa `innerWidth/innerHeight`, aspecto entre 4:3 e 21:9; define o tamanho CSS e o do canvas). `BASE_L/BASE_A` = 640x360, `TELA` = tamanho lógico real, `UI {ox, oy}` = deslocamento da camada central.
- `camadaUI(fn)`: desenha o que foi feito para 640x360 no meio da tela (translada e troca LARGURA/ALTURA por 640x360 durante o desenho). Usada em: janelas (bloco claro + X), menu (`desenharMenuCentro`), criação, pausa/permissões, morte, oferta de dormir, derrota e painel do modo construção. `veu(cor)` escurece a tela inteira mesmo dentro da camada.
- Entradas da camada central usam `pontoUI(x, y)`: X das janelas, `menuClique` e o destaque do menu, criação, painéis do `ENTRADA` (bloco com `x,y` sombreados) e Mochila/Fabricação/oferta no tratador da barra de itens (a barra usa `xt,yt` da tela).
- CSS: `body` em tela cheia escura, `h1`/`p` escondidos, `#jogo` sem tamanho fixo. No toque, a Pausa é um item de `BOTOES_TOQUE`.

## Etapa 136
- `lerGamepad` roda antes do `return` do menu em `ciclo`. `PAD.ax/ay`: analógico no jogo (sem setas); o movimento do jogador e a esquiva usam `PAD` depois do teclado e do joystick de toque (`doControle` não corre sozinho). Novos mapeamentos: B construindo = KeyB, Back = Tab (LT+Back = F1), R3 = KeyY (construindo = KeyT).

## Etapa 138
- `jogadoresNaPartida()` (1 + `REDE.outros().length` no coop) e `multJogadores()` = 1 + `BALANCEAMENTO.porJogadorExtra` x (jogadores − 1). `dadosDaWave` multiplica o total (e o teto `maxInimigos`) por `multJogadores()` depois do piso/teto da força da vila.
- O item do chefe na fila da wave ganha `jog` = 1 + `BALANCEAMENTO.vidaChefePorJogador` x (jogadores − 1); `atualizarWave` usa `mult * jog` só na vida (o dano continua pelo `mult`).

## Etapa 139
- keydown: `construiaAgora` guarda se estava construindo antes de `confirmarConstrucao`, e a habilidade 2 do Espaço só sai se não estava.
- Botão `bInvoc` (abre `abrirInvoc`), visível com `classeAtual === 'invocador'`, arma de invocação e `aprendidos` não vazio.
- Arrastar para rolar (em `prepararBotoes`): `pointerdown` de captura no toque com janela aberta (ou no chat) segura o evento; `pointermove` converte cada ~1/22 da altura da tela em um `WheelEvent` sintético (reaproveita a roda do mouse; zera `ENTRADA.tRoda`) ou `rolarChat`; `pointerup` sem arrasto redespacha um `pointerdown` sintético (`vilaSint`) no mesmo ponto. O joystick ignora a área do chat.

## Etapa 140
- `FX {p, an, ra, fa}` (partículas, anéis, raios, fantasmas) com `fxParticula/fxExplosao/fxAnel/fxRaio/fxFantasma`; `fxAtivar(id)` na ativação (`usarHabilidade`); `atualizarFx(dt)` (junto de `atualizarHabilidades`) também emite os efeitos contínuos das habilidades ativas; `desenharFx` (depois de `desenharIluminacao`) desenha `desenharAuras` + raios + anéis + partículas; os fantasmas entram na lista ordenada por y do mundo.
- Ganchos: `novaArcana` (onda), investida (faíscas no acerto), flechas com `rastro`/`poder` (rastro e impacto), `ferirJogador` (escudo/barreira reagem ao dano). A aura antiga do escudo/ataque rápido saiu (substituída). Botões `bHab1/2` com classe `ativo`.

## Etapa 141
- `#ctx` (flex, wrap-reverse) agrupa os botões de contexto do toque: bDormir, bEstoque, bPegar (vira "Retirar N" na ferraria), bFabricar (vira "Encomendar"), bMelhorar, bEsquadrao, bCais (`abrirCais`), bFeira (`abrirLoja`), bMetaMenos/bMetaMais (Minus/Equal), bComer (`comer`), bMover (KeyM), bDemolir (Delete), bEstilo (KeyT).
- `ENTRADA.botoes()` acrescenta "Chat" (Enter) no coop; o toque nos atalhos e no chat faz `preventDefault` para o campo do chat manter o foco. O joystick ignora toques sobre `ACOES_MUNDO` recentes. A linha de teclas do modo construção não é desenhada no toque.

## Etapa 142
- `chat.painel` (aberto/fechado), `chat.novos` (contador; zera ao abrir), `chat.conversa` (chegou mensagem de jogador), `chat.icone` (área do ícone). `alternarPainelChat()`; `abrirChat()` abre o painel junto. `logar`/`chatMsg` contam novidades com o painel fechado. `desenharChat` desenha só o ícone (botão do pack + balão) e, aberto, o painel acima dele.
- Toque/clique no ícone alterna (ENTRADA); no painel, abre a escrita só no coop. Esc fecha o painel antes de abrir a pausa.

## Etapa 143
- `UI_TECLAS {gravar, l}`: `keycap` grava a área de cada tecla desenhada dentro de `camadaUI` (`codigosDaTecla`: Enter, Esc, Tab, Espaço, Del, F1, letras, números, "A D", "W S"); a lista é zerada em `desenhar()`. No bloco das janelas do `ENTRADA`, com janela aberta, um toque/clique na área aperta a tecla (`tecla`).
- O bloco das janelas do `ENTRADA` e o `menuClique` (agora `menuCliqueUI`) rodam com `LARGURA/ALTURA` = 640x360, como o desenho.
- `opcoesTroca`: estrutura cheia gera uma opção por ocupante (`fraco` = com quem trocar, `outroCombina`). O pedido do convidado manda `com` (id do escolhido) e o anfitrião procura essa opção.
- `servidor.js`: `repassar(origem, msg, sala)` só para `c.sala === sala` (a sala vem de `d.c` de cada mensagem); `LIMITE_FILA` 2 MB por jogador; `process.on('uncaughtException'/'unhandledRejection')`; log de estado a cada 10 min.

## Etapa 144
- `trabalharFerreiro`: candidatos = minérios com estoque e barra abaixo de `depositoMax()`; ordena pela quantidade da barra (menor primeiro) e, no empate, pela posição em `PROCESSAR` (mais valioso primeiro). Sem carvão: `n.motivoParado = 'Sem carvão para fundir'` e `logar` global com intervalo de 2 min (`FERREIRO.avisoT`).

## Etapa 145
- `FEIRA` (bônus/desconto por nível, margens, estoques), `BASICOS_FEIRA`, `feiraNivel()` (Feira perto ou a primeira), `nivelFeiraDaIlha(k)`, `catalogoCompra()` → `{id, preco, estoque, req}` (substitui `COMPRAS`). Preço de compra com piso `pisoRevenda` (> venda em alta). `precoAtual` aplica o bônus de nível. `MERCADO.comprado` = compras do dia (zera ao virar o dia). `negociar(true)` na aba Comprar compra até 10.

## Etapa 146
- Carvão: `trabalharNaMina` põe `n.cargaExtra = { carvao: 1 + floor(nível/2) }` (entregue junto na volta); `trabalharRemoto` usa a Mina da ilha (`minerioDaMina`, chance 0,55 + 0,05·nível) e dá carvão extra; `trabalharFerreiro` só gasta carvão se `random >= 0,12·(nível-1)`.
- `FONTES.estruturasNovas` (folha montada fora do jogo a partir dos packs) + `ESTRUTURA_NOVA` (recorte de cada id: lenhador, cabanaMin, enfermaria, padaria, ferraria, guarda, quartel) e `EMBLEMA_POS` (onde fica a placa do emblema em cada desenho). `criarVariantesBase` usa o recorte quando existe e não aplica `tinta` nesses ids. Ferraria: `emblema: 'martelo'`, geo 74×77; `FONTES.banca_min` saiu.
- Bancada removida: sem `BANCADA`, `batendoNaBancada`, `colocarBancada`, `desenharBancada`, `pertoDaBancada` nem `FONTES.bancada`. `alternarFabrica` abre `'ferraria'` perto da Ferraria e `'bancada'` (fabricação básica, receitas sem `estacao`) em qualquer outro lugar; `pertoDaEstacao` só exige estar vivo para a fabricação básica. O botão `bFabricar` aparece sempre (rótulo "Encomendar" perto da Ferraria).

## Etapa 147
- `FONTES.icMetais`: 11 colunas (ordem de `MINERIOS`), linha 0 = minério, linha 1 = barra; `iconeMinerioItem` usa essa folha (o atlas antigo fica de reserva).
- `FONTES.fornalha`: 6 quadros 29×24 (0 apagada, 1-5 acesa). `variantes['ferraria#0']` = banca (`banca_min`) + forja apagada em `FORJA.fx/fy`; geo 101×60, meiaLargura 48.
- `FORJA` (posições relativas à base): `frente` (na frente do balcão) e `forja`. `trabalharFerreiro`: sem trabalho espera em `frente` virado para baixo; com trabalho vai até a forja. `desenharFogoForja` (y = base + 0,6) acende a forja quando há alguém nela.
- Lenhador e Cabana do Minerador voltam a 40×77 (só telhado recolorido + emblema, `EMBLEMA_POS`).

## Etapa 148
- `FONTES.icComida`: 7 ícones 16×16 (pao, sopa, torta, ensopado, banquete, peixe, milho), aplicados no fim de `criarIcones` por cima dos antigos (`criarIconePao`/`criarIconePrato`/`criarIconePeixe` ficam de reserva). Linha 6 de `FONTES.culturas` (milho) trocada pelas fases do milho do pack.

## Etapa 149
- `icones.pedra` = 1ª coluna de `FONTES.icMetais`; `iconeMinerioItem('carvao')` ignora `icMetais` e usa o atlas `FONTES.minerios` como antes.

## Etapa 150
- `FONTES.icMadeira` (16×16) substitui `icones.madeira` no fim de `criarIcones` (`criarIconeMadeira` fica de reserva).

## Etapa 151
- `carregarJogo`: a conferência virou a lista `conferencias` ([nome, teste]); `erroCarga` diz o nome da que falhou. Vida de habitantes/jogador até 1e5, xp do jogador até 1e9. `salvarJogo` grava o depósito já limitado a [0, máximo].
- Save novo leva `fe147: 1`; sem ele, `ajustarFerrariaAntiga(c)` reposiciona cada Ferraria (+16 px ou o deslocamento livre mais perto, checando terra e outras construções).
- Botões de contexto: `rotulo()` reduz a fonte quando o texto passa de 8 letras. Dica da Ferraria (`linhaAcoes`) sobe 14 px (28 se a linha de melhorar estiver aparecendo).

## Etapa 152
- `iconeMinerioItem`: `icMetais` só para barras (`bar && m > 0`).
- `opcoesTroca(h)`: para trabalhador, opções `{ c: h.posto, civil: true, fraco: civil }` ("Dar o lugar a"). `reatribuir`: com `op.civil` o civil é promovido ao posto e `h` vira civil `semProf` com a casa do outro; numa troca de civil com trabalhador, o deslocado vira `semProf` e recebe a casa antiga de quem entrou. `abrirTroca` não exige mais casa.
- `virarCivil` e `promover` copiam `nivelP`/`xpP`.

## Etapa 153
- `LOTACAO` ({ maxSemTeto: 3, avisoDia }), `vilaLotada()` (nenhuma casa com vaga e ≥ 3 civis sem casa) e `avisarLotacao()` (mensagem + log, 1x por dia). `chegarViajante` sai cedo quando lotada (substitui o antigo limite de 2 sem casa por viajante do dia).
- `mensagem` longa (mais larga que a tela) é desenhada em duas linhas.

## Etapa 154
- Mina: `n.cargaExtra` inclui `pedra: 2 + nível`; `trabalharRemoto` soma `extraPedra` (com Mina na ilha, quando o item não é pedra).
- Construção: `lugarValido(f)` grava `lugarValido.motivo`; os avisos mostram o motivo. `celulaLivre(px, py)` e `desenharMalhaConstrucao(f, valido, camX, camY)` (cache `MALHA`, 400 ms) desenham a grade. `alcanceMouse(dx, dy, max)`: 420 px para construções; o anfitrião aceita o fantasma do convidado até 450 px. Sobreposição de imagens com folga de 10 px.
- `margemValida` devolve o motivo (''): loja ≥ 70% em terra, deques (`CAIS_DECK`) ≥ 45% sobre a água.
- `geo`: Enfermaria `meiaLargura` 54, Cozinha 52, Venda 37.
- Feira: `CONTRATO_FEIRA` ([prof, nível]), `aptsDaProf(prof)`; `catalogoCompra` gera `@viajante:<prof>` (1 por dia, em `MERCADO.comprado`). `chamarViajante(prof)` sorteia a aptidão e marca `c.querProf` (salvo como `qp`); `atribuirProfissoes` dá preferência a quem quer aquela profissão e não usa quem quer outra. Pedido `viajante` do convidado leva `p`.
- Curandeiro: `CURANDEIRO.raio/raioSoldado/raioRemoto` maiores, `raioMorrendo` e `prioMorrendo` (vida < 40%); `defenderCurandeiro(g, dt, alvoCura)` (dano 1 × nível, alcance 70, a cada 1,6 s; com alguém para curar só se o inimigo estiver colado).
- `FORCA_ILHA_NPC` / `fatorIlhaNpc(x, y)`: `ferirNpc` multiplica o dano (× 0,85 para soldados); `golpeDoGuarda` e o curandeiro dividem; `incursao` também usa o fator.
- `ISLAS`: inicial `rx` 0,46·HOME_W, `ry` 0,41·HOME_H; Floresta `lado: 'oeste'`.
- Atributos: chaves `vidaBase`, `danoBase`, `manaBase` em `ARVORE`. `vidaMax` = (100 + 3·(nível−1) + vidaBase + set) × classe; `manaMax` e `danoDoJogador` somam na base. `jogador.vida` começa com `VIDA_JOGADOR.max`.
- Conjuntos: `bonusDoSet(t)`, `setAtivo()`, `bonusSet(k)` (vida, dano, defesa); `defesaTotal` soma a defesa do conjunto; a descrição das peças cita o bônus.

## Etapa 155
- `desenhar`: depois de `CAM.x/CAM.y`, `ENTRADA.mx/my = ENTRADA.x/y + câmera` a cada quadro (antes só em `mousemove`/`mousedown`).
- `MALHA.motivo` (gravado ao validar o fantasma) é mostrado em `desenharModoConstrucao` ("Aqui não: ..."); o texto embaixo do fantasma saiu. Cores da malha: livre `rgba(40,200,70,0.22)`, linhas `rgba(20,40,30,0.2)`.

## Etapa 156
- `ilhasDesbloqueadas`/`ilhaAberta(k)` declarados antes do mapa. `plantarIlhasExtras`, `plantarMinerios` e `garantirMinasDasIlhas` pulam ilhas fechadas.
- `abrirIlha(k)` (chamada em `irParaIlha` ao liberar a rota): planta recursos, minérios, limpa os cais, cria a Mina pronta (só no anfitrião/solo) e `reconstruirRecursos()`. O convidado pede a rota e faz `REDE.resync(0)`; no `s.il`, ilha nova → `resync(0)`.
- `carregarJogo`: poda `arvores`, `pedras`, `pedrasQuebradas`, brotos e `construcoes[].pre` de ilhas fechadas.
- Mapa: `MAPA_IMG = { agua: pattern, ilhas: [] }`; `montarMapa()` cria a textura do mar; `caixaDaIlha(k)` (caixa em tiles, margem 6); `pintarIlha(k)` (canvas transparente só com as células da ilha k + cais); `desenharMapa(camX, camY)` pinta o mar e as ilhas abertas visíveis (pintura preguiçosa).
- Feira: linha de contrato usa `PROF_ICONE[o.prof]` (ícone do pack ou `iconeUI`).

## Etapa 157
- `gerarSelvagens(k, parcial)`: com `parcial` repõe no máximo `ceil(n/3)` de cada grupo; a volta periódica (`atualizarColonias`) usa `COLONIA.voltaSelv` = 420 s e `parcial = true`.
- Guarnição remota: raio de caça 420 px, ou 120 px em volta do Núcleo Avançado quando `vida < 40%`.
- `BALANCEAMENTO.vidaPorWave` 0.05 e `danoPorWave` 0.025 (antes 0.03 / 0.015).
- `ferirNpc`: curandeiro ×0.6 de dano (soldados ×0.85).

## Etapa 158
- Mapa: `HOME_W/HOME_H` 72×48; `MAPA_SUP_H` 88 (superfície); cavernas a partir de `CAV_Y0` 92 (`CAV_W` 48, `CAV_H` 30, 4 por linha); `MAPA_H` cresce. `CENTRO_X/Y` continuam no centro antigo (64×44). `ISLAS[0]` cx 34, cy 24, rx 31.5, ry 20. Save antigo: deslocamento só se o mapa salvo for menor que 64×44.
- `CAVERNAS[k]` (uma por ilha, tema por bioma); `cavarCaverna(cv)` (grade 24×15 ×2, autômato celular com semente, sala de entrada, só o chão ligado à entrada; chão = 2, parede = 0; saída `cv.sx/sy`). `cavernaDoPonto`, `emCaverna`; `ilhaDoPonto` devolve a ilha dona da caverna. `caixaDaIlha` limitada à superfície.
- Desenho: `FONTES.caverna` (folha 320×88: 4 temas de chão, rachaduras, topo, frente e bordas de parede, entrada 32×24). `MAPA_IMG.cavernas[k]` via `pintarCaverna(cv)`. `regiaoDe(x, y)`, `camNaRegiao`, `desenharMapa(camX, camY, reg)` só a região atual, `cobrirForaDaRegiao`, `desenharEscuridaoCaverna`.
- Passagem do jogador: `PASSAGEM` (espera, dica, soltar a tecla antes de passar de novo), `passagemCaverna`, `colocarJogador`, `entrarNaCavernaJogador(m)` (guarda `jogador.minaVolta`), `sairDaCavernaJogador(cv)`.
- Minerador: `trabalharNaMina` com estados `NA_CAVERNA` = `irMina` → `caverna` (reserva o veio, `n.minerando`) → `sairMina` → `voltar`; o antigo `mina` vira `irMina`. `npcSaiDaCaverna(n)` (noite ou outra tarefa), `veioDaCaverna(n, cv)`. Código de rede 3 = minerando.
- `plantarCaverna(cv)`: 20 pedras, 10 carvões e (n + 3) do minério da ilha, longe da saída; chamado por `garantirMinasDasIlhas` nas ilhas abertas. Árvores, alvos dos monstros e `escolherArvore` ignoram a área das cavernas; brotos de pedra podem renascer nela.

## Etapa 159
- `NOME_JOGO` = 'Hearthisle', `VERSAO_JOGO` = 'v1.0 · Etapa 159'; `<title>` e `<h1>` também. `package.json` `name` = `hearthisle-online`.
- `ferramentas/gerar-vitrine.js <destino>`: lê o `jogo.html`, troca cada `data:image/png;base64,...` por um PNG RGBA transparente do mesmo tamanho (lido do IHDR; codificador PNG próprio com `zlib`, sem dependências), falha se sobrar outro arquivo embutido, põe um comentário de aviso no topo e copia `servidor.js`, `package.json`, `.gitignore`, `docs/`. O README da vitrine troca a seção "Como rodar" por um aviso sobre a arte. Não apaga a pasta de destino (mantém o `.git` dela).

## Etapa 160
- `servidor.js`: `LIMITES` (conexoes 300, porIp 16, frame 1 MB, msgsPorSeg 400, bytesPorSeg 4 MB, trocaSalaMs 3000); `porIp` e `donosDoId` (Maps). `SEGURANCA` = cabeçalhos (CSP com `connect-src 'self'`, `worker-src blob:`, `img-src data: blob:`; `nosniff`, `no-referrer`, `Permissions-Policy`). Só GET/HEAD.
- `upgrade`: exige `Upgrade: websocket`, Origin com o mesmo host, respeita os limites de conexão (503).
- `lerFrames`: frame > 1 MB ou sem máscara → desconecta; opcodes desconhecidos → desconecta; janela de 1 s com contagem de mensagens/bytes; `c.tamPartes` soma os fragmentos. Cada mensagem precisa ser JSON com `t`, `d.c` (sala `[A-Z0-9]{3,12}`) e `p` (`[a-z0-9]{4,20}`). `c.peer` fica preso ao primeiro id (outro IP não pode usar um id com dono; o mesmo IP retoma e a conexão antiga sai sem "saiu"). `repassar` ignora mensagens sem sala.
- `ferramentas/teste-seguranca.js <porta>`: testes de ataque com sockets crus (Origin, X-Forwarded-For).
