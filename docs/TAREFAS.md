# Tarefas (marque com [x] quando funcionar e testado)

- [x] Etapa 0: analisar os assets
- [x] Etapa 1: personagem andando em uma ilha, com colisão na água e câmera
- [x] Etapa 2: árvores no mapa (desenhar e bloquear a passagem)
- [x] Etapa 3: cortar a árvore (tecla E, barra de progresso) e ganhar madeira
- [x] Etapa 4: inventário simples na tela
- [x] Etapa 5: construir uma casa gastando madeira
- [x] Etapa 6: ciclo de dia e noite visual
- [x] Etapa 7: primeiro inimigo (slime) que ataca o núcleo da vila (inclui o núcleo e a derrota)
- [x] Etapa 8: ataque do jogador (Espaço ou J, golpe com a animação do cavaleiro e recuo do slime)
- [x] Etapa 9: sistema de waves (uma por noite; slime, esqueleto na wave 6, morcego na wave 11)
- [x] Etapa 10: NPC lenhador automático (um por casa)
- [x] Etapa 11: guarda defendendo a vila (tecla G, 1 por casa)
- [x] Etapa 12: salvar e carregar (localStorage, automático)
- [x] Etapa 13: controles para celular (joystick e botões)

# Fase 2: o jogo completo do prompt inicial
Inspirações principais: **Forager** (classes, árvore de habilidades, ilhas) e **Nova Lands** (árvore de tecnologia, automação), além de Kingdom Builders, Necesse, The Survivalists, Core Keeper e Kingdom: Two Crowns.
Cada etapa é pequena, testada e só avança depois do seu "tudo certo". A ordem segue as dependências: vida e combate, itens, personagem e classes, tecnologia, NPCs, defesa, mundo e, por último, o multiplayer.

## A. Base de sobrevivência
- [x] Etapa 14: árvores que renascem (brotos que crescem)
- [x] Etapa 15: vida do jogador (inimigos o atacam; morrer e voltar ao núcleo)
- [x] Etapa 16: vida dos NPCs (lenhador e guarda) e inimigos que escolhem alvos (núcleo, NPC ou jogador)
- [x] Etapa 16b: habitantes, casas com 2 vagas e estruturas de profissão (Cabana do Lenhador e Base da Guarda)
- [x] Etapa 16c: vagas por estrutura (Base da Guarda 3, Cabana 1, Casa 2); a estrutura vira a casa de quem recebe a profissão
- [x] Etapa 17: pedras coletáveis no mapa (segundo recurso)

## B. Itens, estoque e crafting (dados em tabelas, como os Resources da Godot)
- [x] Etapa 18: tabela de itens `ITENS` (madeira, pedra, ferramentas, armas, armaduras, comida) e inventário orientado a dados
- [x] Etapa 19: depósito da vila (estoque compartilhado); o lenhador entrega lá
- [x] Etapa 20: bancada de fabricação e receitas (machado, picareta, espada, arco, cajado)
- [x] Etapa 21: equipamentos com atributos (arma, capacete, peitoral, pernas, mãos) e espaços de equipamento
- [x] Etapa 21b: estruturas melhoráveis (nível 1 a 5; +1 vaga a cada 2 níveis; trabalhador mais rápido, mais forte e mais produtivo)

## C. Personagem e classes
O personagem do jogador mostra o que está equipado (armadura, arma). Os NPCs não: eles vestem roupas conforme a profissão, e a armadura aparece só no guarda e nos militares.
- [x] Etapa 22: personagem em camadas (corpo, cabelo, roupa, armadura) montado por código; o equipamento aparece no personagem
- [x] Etapa 23: criação de personagem (nome, corpo, cabelo, roupa) numa tela inicial
- [x] Etapa 24: escolha de classe no início, como no Forager: Guerreiro, Arqueiro, Ladino, Mago e Invocador, cada uma com atributos base e arma inicial
- [x] Etapa 25: combate à distância: arco e flechas (projéteis desenhados por código)
- [x] Etapa 26: magia: cajado, mana e projéteis mágicos
- [x] Etapa 27: Invocador: ao derrotar um tipo de monstro, o Invocador passa a poder invocar aquele tipo (começa sem nenhuma invocação). Invocações seguem e lutam, respeitam um limite de invocações ao mesmo tempo (cresce com o nível) e têm cor e marca diferentes dos inimigos para não confundir
- [x] Etapa 28: habilidades de classe do Guerreiro (escudo, investida) e do Ladino (ataque rápido, esquiva)
- [x] Etapa 29 (29a XP/nível e 29b árvore de atributos feitos; 29c habilidades de Arqueiro/Mago/Invocador feitos): XP, nível e árvore de upgrades de atributos própria de cada classe

## D. Árvore de tecnologia (Forager e Nova Lands)
- [x] Etapa 30: tela da árvore de tecnologia (nós travados e liberados, custo em recursos ou pontos de pesquisa)
- [x] Etapa 31: ligar a tecnologia ao jogo: receitas, construções, ilhas e profissões só aparecem depois de pesquisadas

## E. NPCs com profissões
- [x] Etapa 32: habitantes com classe e profissões, cada uma com a sua estrutura (revisada). Feitas: 32a nível individual; 32b Mina/minerador; 32c Fazenda/agricultor; 32d Ferraria/ferreiro; 32e fome da vila e cura do jogador; 32f Mina sem profissão + Cabana do Minerador; 32g interfaces com o pack de UI (g-1 a g-4); 32h Quartel/arqueiro; 32i Enfermaria/curandeiro. Descartados: Oficina (artesão); Armazém (transportador) não pedido
- [x] Etapa 32f (ajustada): sem caverna na ilha inicial; Cabana do Minerador dá a profissão; a Mina (sem profissão) é a entrada: o minerador entra e traz pedra e cobre, e ela cria veios de cobre ao redor. Falta: interior da caverna (arte do pack mine) e minérios melhores nas próximas ilhas/cavernas
- [x] Etapa 32e: FOME só da vila (1 trigo por habitante por dia) e CURA do jogador com trigo (V); falta o jogador colher canteiros
- [x] Etapa 33: central de tarefas (`reservarRecurso`, `atualizarCentral`: um dono por recurso, varredura de reservas órfãs a cada 1 s). Minerador agora pega pedra se não há minério (e vice-versa)
- [x] Etapa 34: roupa por profissão (lenhador vermelho/marrom, minerador branco/preto, agricultor verde/azul, ferreiro azul/preto); guarda de base nível 2+ veste armadura completa. Limites: a armadura do guarda é só visual (não muda a defesa) e as peças de armadura não aparecem nas animações de machado/picareta
- [x] Etapa 35: minerador (feito na 32b/32f)
- [x] Etapa 36: agricultor e fazenda (feito na 32c/32e)
- [x] Etapa 37: construtor — DESCARTADA (profissão desnecessária)
- [x] Etapa 38: transportador e artesão — DESCARTADA (profissões desnecessárias)
- [x] Etapa 39: quartel, arqueiro e curandeiro (feito na 32h/32i; soldado de corpo a corpo não pedido)
- [x] Etapa 40: esquadrões: tecla M alterna a ordem de todos os guardas/arqueiros/curandeiros: defender (postos), seguir o jogador (formação em anel) e patrulhar (círculo em volta do núcleo). A ordem é salva. Limite: um só esquadrão (sem grupos separados) e em 'seguir' a base fica sem defesa

## F. Defesa e waves avançadas
- [x] Etapa 41: muralhas e portões (modo construção B, Q troca; nível 1 cerca de toras do pack Village, nível 2+ tijolo de pedra do pack Dungeon; portão com porta de madeira/grade de ferro do pack Dungeon, abre para aliados; melhorar com U, apagar com Del; inimigos quebram o muro que bloqueia; muros consertados ao amanhecer; salvo no save). Falta: inimigos de cerco (virão com a Etapa 44)  [RETIRADA a pedido do usuário: muralhas e portões saíram do jogo (menu, tecnologia, save)]
- [x] Etapa 42: CANCELADA a pedido do usuário (sem torres; o silo do pack é apenas um silo, não uma torre)
- [x] Etapa 43: CANCELADA a pedido do usuário (sem armadilhas por enquanto)
- [x] Etapa 44: novos inimigos por dados (TIPOS_INIMIGO + WAVES.desbloqueios): wave 16 Slime Vermelho (rápido), 21 Slime Amarelo (resistente, grande), 26 Esqueleto de Cerco (vai direto aos muros, dano alto neles), 31 Esqueleto Arqueiro (atira de longe). O arqueiro não pode ser invocado. Teste rápido: abrir o jogo com #wave=26 (jogo novo). Falta: suporte, explosivo e invocador (sem sprite no pack ainda)
- [x] Etapa 45: chefes nas waves 5 (Rei Slime), 10 (Rei Esqueleto), 15 (Morcego Caveira) e 20 (Rei Sombrio); o ciclo repete 60% mais forte. Barra de vida grande no topo, sem empurrão, chamam ajudantes. Teste: abrir com #wave=5 (jogo novo)
- [x] Etapa 46: balanceamento dinâmico controlado (`BALANCEAMENTO`, `forcaDaVila`): defensores, equipamento e níveis das estruturas mudam só a quantidade de inimigos, entre -10% e +25%; a partir da wave 5 os inimigos comuns ganham +3% de vida e +1,5% de dano por wave. Ícone do arco redesenhado (o do pack era uma vara de pescar)

## G. Mundo, automação e polimento
- [x] Etapa 47: sistema de ilhas (lista `ISLAS`) num mundo 128x88 tiles: Ilha Inicial (canto), Ilha das Pedras (leste: muita pedra e cobre) e Ilha da Floresta (sul: muita árvore). Cada ilha tem um cais fixo; E no cais abre a viagem direta. Precisa da tecnologia Navegação; a primeira viagem a cada ilha custa madeira e pedra (80/60 na Floresta). Waves, NPCs e inimigos só existem na ilha inicial. Falta: pesca/barco de verdade, postos avançados (Etapa 53)
- [x] Etapa 48: bioma deserto
- [x] Etapa 49: bioma neve (Ilha da Neve, cristal de gelo, ferramentas de gelo, criaturas geladas). Dia/noite aumentou de 120 s para 180 s
- [x] Etapa 50: bioma pântano (Ilha do Pântano, âmbar, ferramentas de âmbar, criaturas do brejo). Mapa ampliado para 192x88
- [x] Etapa 51: bioma vulcânico (Ilha Vulcânica, obsidiana, ferramentas de obsidiana, criaturas de lava)
- [x] Etapa 52: região sombria (Região Sombria, essência sombria, ferramentas sombrias, criaturas das sombras). Mapa ampliado para 256x88. Fim dos biomas
- [x] Etapa 53: expedições com esquadrões (tecla X no cais; escolhe quantos vão e sempre fica 1 na vila). NPCs ficam mais rápidos e eficientes a cada nível
- [x] Etapa 54: automação de produção (Serraria: madeira em tábuas; Padaria: trigo em pão; metas de estoque; a Forja já processava minério em barras)
- [x] Etapa 55: som e música (gerados por código; tecla O liga/desliga)
- [x] Etapa 56: salvamento completo (ilhas, estoque, tarefas, classe, tecnologia) e menu inicial

## H. Multiplayer
- [x] Etapa 57: estudo do multiplayer. WebRTC (PeerJS) NÃO funciona dentro do artefato; presença (presence) não sincronizou entre abas; mensagens `emit` do recurso `room` FUNCIONAM (máx. 4 KiB cada, ~40/s, tópicos declarados com "interact" para convidados Contribuidores). Rota escolhida: host decide tudo e transmite o estado por emit; clientes enviam ações por emit.
- [x] Etapa 58 (protótipo): anfitrião (tecla H no menu) e convidado (tecla J + código). Testado localmente com duas abas e uma sala simulada; falta testar na sala real do Claude.
- [x] Etapa 58b: convidado com acesso total (construir, melhorar, pesquisar, depositar, expedições, dormir), personagem próprio e aparência vista pelos outros.
- [x] Etapa 59: mouse e controle. O mouse só ataca (clique esquerdo ou direito, virado para o cursor; segurar repete) e clica nas interfaces (painéis, botões da tela); andar, cortar e construir continuam só no teclado. Controle (gamepad) com analógico/direcional, A/B/X/Y, gatilhos e camada 2 segurando LT.
- [x] Etapa 60: servidor LAN para Windows (servidor-lan.zip: servidor.js + jogo.html + Iniciar-Servidor.bat + LEIA-ME.txt). Mesmo multiplayer via WebSocket, 20 atualizações/s e sem limite de 4 KB. Testado com servidor real e dois navegadores no mesmo PC; falta testar em PC Windows e outros aparelhos.
- [x] Etapa 61: ajuda (F1) com 3 páginas (Teclas, Mouse e controle, Como jogar), trocadas com ← → / Tab ou clique; o tutorial básico abre sozinho na primeira vez que se cria um personagem (flag 'meujogo.tutorial'). Usa os ícones do pack de UI: teclas do teclado (`keyboards_buttons.png`), botões do controle Xbox e analógico (`controller_buttons_xbox.png`, `..._analog_stick.png`), mouse (`mouse_buttons.png`) e os ícones pequenos do jogo no tutorial.
- [x] Etapa 62: tutorial em pop-ups (7 passos: andar, coletar madeira, ver as construções (B), pesquisar Moradia (H), construir, mochila, atacar + tela final). Avança sozinho ao cumprir o passo, mostra "Muito bem!", começa em todo jogo novo (progresso guardado por slot) e pode ser pulado com a tecla Y ou pelo botão "Pular" (mouse/toque). A página "Como jogar" do F1 continua disponível.
- [x] Etapa 62b: B abre o modo construção mesmo sem pesquisa (mostra a casa bloqueada; ao tentar construir avisa "Pesquise Moradia (H)"). H sai do modo construção e abre as pesquisas.
- [~] Melhorias futuras do online: ~~eventos incrementais em vez de resync~~ (Etapa 117: atualização parcial da vila), interesse por jogador, codificação compacta, ~~armadura nos jogadores remotos~~ (Etapa 117).

## Ideias novas a decidir (a partir do jogo de referência Island Times)
- Pesca e barco (o pacote de pesca já tem as animações do personagem e o tileset de praia): pode virar etapa junto com as ilhas (47).
- Criação de animais (galinha, ovelha, slime) e pets que acompanham o jogador: não estão no roteiro; decidir se entram.
- Cavernas de mineração com minérios e gemas (o pacote da mina tem os minérios e a animação de picareta/broca): ligada à Etapa 35.

- [x] Etapa 32g: interfaces com o pack de UI: painéis, barras, quadros, seletor, botão, placas de título, painel do HUD, telas de derrota
- [x] Etapa 32g-5 (revisão de interfaces pedida pelo usuário): HUD com ícones e números no lugar de frases; teclas desenhadas (keycap); painéis de fábrica, mochila, tecnologia e atributos com ícones, textos alinhados dentro das caixas; painel de ajuda (F1); HUD escondido atrás de painéis abertos; contorno do texto sem 'espinhos'. Invocações: cada uma patrulha num ponto próprio em volta do invocador e se afastam umas das outras
- [x] Etapa 32g-6: nitidez e resolução: canvas com resolução real 2x–4x (conforme o tamanho na tela e a densidade do monitor) e tela maior (até 1600 px, limitada pela altura da janela)

- [x] Etapa 32h: Quartel e arqueiros
- [x] Etapa 32i: Enfermaria e curandeiros (Etapa 32 completa)

- [x] Etapa 32g-7: interface no estilo do pack de UI: barra de itens vermelha (espaços escuros, o item escolhido em laranja); janelas (mochila, fábrica, tecnologia, atributos, teclas) em painel cinza com faixa laranja no título e texto escuro; ícones de coração, caveira e escudo vindos do pack
- [x] Etapa 32g-8: ícones de equipamento dos packs: espada, adaga, cetro e cajado (pack Dungeon), machado, picareta e arco (pack de UI), com a cabeça pintada por material (madeira, pedra, cobre). Armaduras: os packs não têm ícones de armadura; foram redesenhadas por código na paleta do pack

## Etapa 63 – Minérios e equipamentos novos (pack de Mine)
- [x] Sprites do pack de Mine embutidos: veios no mapa, barra (2ª linha de itens) e minério (3ª linha) no inventário.
- [x] 11 minérios: Carvão, Cobre, Alumínio, Prata, Ferro, Ouro, Mithril, Thorium, Platina, Orichalcum, Uranium.
- [x] Ilhas em pares de mesma força; cada minério exige a picareta do nível anterior.
- [x] Carvão em todas as ilhas (e na inicial, minerado como pedra); a forja gasta carvão em barras e equipamentos.
- [x] Ferramentas, espadas, arcos, cajados e armaduras de cada metal (cores próprias, inclusive no personagem).
- [x] Saves antigos migram (cristal/âmbar/obsidiana viram equivalentes novos ou somem).
- [x] Defesa agora com retorno decrescente (cada ponto tira 5% do restante).

## Etapa 64 – Vida do núcleo cresce com o depósito
- [x] Vida máxima do núcleo por nível do depósito: 200 / 350 / 550 / 800 / 1200 (o ganho entra como vida ao melhorar).
- [x] Cura lenta: 0,15% da vida máxima por segundo, depois de 12 s sem apanhar.
- [x] Nível do depósito sincronizado para convidados online.

## Etapa 65 – Nova cara da Mina
- [x] Mina agora é uma plataforma de rocha com entrada de madeira e tochas (sprites dos packs de Mine), no lugar da casinha escurecida.

## Etapa 66 – Inteligência de NPCs e monstros (rotas sem colisão)
- [x] Monstros e invocações agora planejam rota (A*) pelo mundo todo: contornam árvores, pedras, casas, muros, água e o núcleo; só atacam muro quando não existe caminho livre.
- [x] NPCs: grade de caminhos considera o corpo inteiro (não só o centro), checagem de linha mais fina e anti-travamento (refaz a rota e troca o lado do desvio).
- [x] Teste em simulação: monstros que chegavam ao núcleo em 90 s subiram de 10/60 para 60/60; NPCs de 45/50 para 49/50.
- [x] Limite de ~6 ms de busca por quadro para não travar com ondas grandes.

## Etapa 67 – Estilos de construção e construção pelo mouse
- [x] Casa com 12 estilos (telhado nas cores do kit, parede de tronco/tábua vertical/lisa, portas e janelas dos packs).
- [x] Ferraria agora usa a banca de minérios (1 estilo só); nova Venda (banca de feira, 2 quadros) e novo Cais de Pesca (píer com loja, 2 quadros) — as duas últimas são enfeite por enquanto (economia futura).
- [x] Construção segue o cursor; clique esquerdo constrói (muros: arrastar), direito cancela, roda do mouse (ou T) troca o estilo; sem estilos, a roda troca o tipo.
- [x] O estilo escolhido fica salvo com a construção (saves antigos continuam funcionando) e vale no modo online.
- [ ] Pendente: paredes/telhados/janelas como peças montáveis separadas (o kit completo), venda funcionando.

## Etapa 68 — Fazenda em linhas, Cozinha e fome da vila
- [x] Plantações usam o asset enviado (7 culturas com 5 estágios + ícones) e o campo usa a terra do farm_terrain (9 fatias)
- [x] Campo da Fazenda: uma LINHA por plantação (5 plantas por linha); cada nível da Fazenda libera uma cultura nova (Trigo/Cenoura/Batata → Repolho → Abóbora → Beterraba → Milho)
- [x] O campo limpa árvores/pedras do terreno e bloqueia construções em cima
- [x] Padaria virou Cozinha (cozinheiro): cada nível libera uma receita (Pão, Sopa, Torta, Ensopado, Banquete); a meta (- / +) vale por prato
- [x] Comida com saciedade: trigo sacia pouco, pratos saciam muito (pratos deixam a vila bem alimentada)
- [x] Cada habitante come conforme o nível (2 pontos/dia, +1 a cada 2 níveis); V come a comida mais adequada
- [x] Indicador de fome da vila no HUD (comida/necessidade, verde/amarelo/vermelho) + aviso ao entardecer
- [x] (68b) Campo sempre é construído: ignora colisão/terreno, limpa árvores e pedras; 8 plantas por linha, todas as 7 culturas no nível 5
- [x] Etapa 68b: o campo ignora árvores, pedras e brotos (remove tudo), só respeita borda da ilha e construções; reserva o tamanho máximo (7 linhas) ao nascer; 8 a 10 plantas por linha conforme o nível

### Etapa 68b — Campo da Fazenda sempre construído
- [x] O campo ignora árvores e pedras (são removidas) e só respeita a borda da ilha (1 bloco de margem), construções e o núcleo
- [x] Reserva espaço para TODAS as plantações do nível máximo (7 linhas, até 10 plantas por linha = 70 canteiros)
- [x] Se não cabe na frente, o campo se adapta: divide em blocos menores e procura outros lugares ao redor, ou um campo mais estreito

## Etapa 68b — Campo da Fazenda ao redor (correção)
- [x] O campo agora é feito de células de 16 px em volta da fazenda (frente e lados, no máximo 3 blocos de distância), ignorando árvores/pedras (elas são removidas)
- [x] Respeita a borda da ilha (1 bloco de folga), outras construções, núcleo e bancada; perto da borda usa só o espaço que cabe
- [x] Todas as 7 culturas têm células; as ainda bloqueadas aparecem como terra vazia e começam a crescer ao melhorar a fazenda
- [x] Ao construir, a fazenda só é aceita onde cabe o campo (mínimo 1 célula por cultura)

## Etapa 69 — HUD limpo e janela da Vila (Tab)
- [x] HUD do canto: só vida do núcleo, wave/inimigos e o atalho Tab (alerta "sem comida!" só quando falta)
- [x] Janela da Vila (Tab) com 3 abas (A/D troca, W/S rola): Depósito e fome, Habitantes (profissão, nível, XP, fome, status), Estruturas (nível e vagas)
- [x] Nome/profissão/nível dos habitantes só aparecem quando o jogador chega bem perto (40 px); "Sem casa"/"Sem profissão" continuam sempre visíveis
- [x] Removidos avisos flutuantes de "se mudou para a casa"

## Etapa 70 — Mouse em todas as janelas
- [x] Roda do mouse rola as listas: janela da Vila, receitas da bancada/ferraria e nós da árvore de habilidades
- [x] Mochila: 1 clique seleciona, 2 cliques (ou Enter) equipam/usam; a barra de itens também seleciona/equipa por clique
- [x] Janela da Vila clicável (abas, fechar fora); "Tab Vila" do HUD abre com clique
- [x] As teclas das linhas de ação no mundo (U melhorar, F guardar, G pegar, - + meta, E...) agora são clicáveis

## Etapa 71 — Controles de combate, HUD sem sobreposição e moradores que vão embora
- [x] Clique direito do mouse = habilidade 1 (K); Espaço = habilidade 2 (L); ataque fica no clique esquerdo e na tecla J (K e L continuam funcionando)
- [x] Caixas de habilidade mostram o ícone do mouse e a tecla Espaço, e não passam mais da barra de itens
- [x] Botões I B C H P Esc subiram para não encostar nas linhas de expedição, esquadrão, "Jogo salvo" e ajuda
- [x] "Sem casa"/"Sem profissão": ícone de longe, texto só de perto
- [x] Morador que não ganha casa em 1 dia (um ciclo completo) vai embora

## Etapa 72 — Postos avançados (mineração e madeira em outras ilhas) e fim da Serraria
- [x] Cabana do Minerador/Lenhador construída em outra ilha: o habitante trabalha à distância e envia pedra, minérios da ilha ou madeira direto para o depósito (1 entrega a cada ~20 s, só fora da noite, sem expedição)
- [x] Status na janela da Vila ("Trabalhando em Ilha da Floresta") e nome da ilha na lista de estruturas
- [x] Serraria e tábuas removidas; saves antigos são migrados (estruturas refeitas, carpinteiros viram habitantes sem profissão, tábuas viram 2 madeira)

## Etapa 73 — Colônias: Núcleo Avançado em outras ilhas
- [x] Nova construção **Núcleo Avançado** (só em outra ilha, 1 por ilha, 40 madeira, pesquisa "Barcos"): liga a ilha à base e divide depósito e níveis com o Núcleo principal.
- [x] Sem Núcleo Avançado ligado, nada pode ser construído na ilha e os trabalhadores de lá ficam parados ("Sem conexão").
- [x] Base da Guarda, Quartel e Enfermaria na ilha dão guardas de **guarnição** (não andam; defendem os trabalhadores de lá).
- [x] A cada ~70–110 s (de dia) criaturas atacam os trabalhadores da ilha: se a força da guarnição bastar, ela repele e ganha XP; senão trabalhadores se ferem (podem morrer) e o núcleo leva dano.
- [x] Núcleo com vida (60% do Núcleo principal), regenera devagar; se cair a conexão se perde (o jogo continua) e dá para reconstruir.
- [x] Salvamento: a vida do núcleo vai no campo `meta` da estrutura.
- [x] Etapa 73b: habitantes de outras ilhas agora aparecem (boneco visual `h.vis` passeia/trabalha perto do posto; somem à noite ou sem conexão). A lógica continua à distância.
- [x] Etapa 73c: o boneco do lenhador/minerador de outra ilha anda até uma árvore/pedra real da ilha, trabalha e troca de alvo a cada entrega.
- [x] Etapa 73d: lenhador/minerador de outra ilha usam o ciclo REAL (procurar, ir, cortar — o recurso some e renasce —, voltar e entregar no Núcleo Avançado); à noite entram no posto. Sem núcleo ligado ficam parados.
- [x] Etapa 73e: guardas/arqueiros/curandeiros de outra ilha são REAIS (aparecem, andam e lutam contra as criaturas perto do núcleo/posto); trabalhadores FOGEM para o posto quando há criatura por perto e voltam quando passa; criaturas da ilha reaparecem a cada ~90 s; os ataques abstratos foram removidos; fix do minerador travado (teleporte só se estiver longe do posto).
- [x] Etapa 73f: guarnição CAÇA as criaturas da ilha inteira (os trabalhadores evitam recursos perto de criaturas); nova pesquisa **Colônias** (libera o Núcleo Avançado; precisa de Navegação + Quartel); cadeia **Treino I–IV** (soldados +20%/+40%/+70%/+110% em vida, dano e cura) paga com barras: cobre+prata, ferro+ouro, mithril+thorium, platina+orichalcum; criaturas da ilha reaparecem a cada ~5 min.

## Etapa 74 — Monstros e chefes do pack Franuka
- [x] 23 atlas (um por monstro) gerados do pack "Fantasy RPG - Ultimate Monster pack" (andar, atacar, morrer; 4 direções), embutidos em `FONTES` como `mn_*`. Quadros com `fw/fh` próprios; a direção vem do movimento (`s.face`).
- [x] 10 monstros novos nas waves (goblin w3, cavaleiro de lobo w8, orc w13, cão infernal w18, mosca-serpente w23, homem-lagarto w28, medusa w31, vampiro w34, guerreiro de Anúbis w37, ogro w40).
- [x] 9 chefes novos (ondas 25 a 65, a cada 5): Ciclope, Dragão Verde, Lich, Cavaleiro da Morte Supremo, Gigante de Gelo, Beholder, Demônio, Dragão Vermelho, Dragão Ancestral; depois o ciclo repete mais forte.
- [x] Chefes **enfurecem** abaixo de 50% de vida (+30% velocidade e ataque); atiradores lançam bolas de magia coloridas (`orb`).
- [x] Criaturas selvagens novas nas ilhas (floresta: goblin/lobo/orc; deserto: múmia; neve: duende/golem; pântano: lagarto/medusa; vulcão: cão/diabrete; sombra: vampiro/cavaleiro).
- [x] Crédito CC BY 4.0 (Franuka) no menu e na pausa. Pack de Natal (battlers) anexado, ainda não usado.
- [x] Etapa 74b: o Invocador começa sabendo invocar o Slime (e saves antigos sem invocação ganham o Slime); aliados invocados com sprites do pack Franuka (goblin, orc, ogro, etc.) são desenhados corretamente. Chefes e a medusa (ataque à distância) não são invocáveis.

## Etapa 75 — Desempenho (menos travamentos)
- [x] Medido com o profiler do Chrome: o maior gasto era a colisão (`bloqueado`) varrendo TODAS as árvores/pedras a cada teste, chamada milhares de vezes por quadro pelos caminhos dos NPCs.
- [x] Grade espacial (células de 32 px, `GR`/`achouNaGrade`) para árvores e pedras: a colisão olha só as células vizinhas. `batendoNaCasa` virou um laço simples (sem criar funções).
- [x] A grade de caminhos (A*) agora é refeita no máximo a cada 1,5 s e `linhaLivre` testa a cada 4 px.
- [x] Resultado no cenário pesado (60 inimigos, 20 habitantes, 13 construções): atualização de ~267 ms para ~6 ms por passo; quadros travados de mais de 1 s deixaram de ocorrer.

## Etapa 76 — Dia e noite para jogo real
- [x] `DURACAO_CICLO` de 180 s para 480 s (8 min por dia): dia 4 min, entardecer 48 s, noite 2 min 24 s, amanhecer 48 s. (Segurar T ainda acelera 20x para testar.)
- [x] Os inimigos de cada wave agora nascem ao longo de até 45 s (antes 20 s), para a noite longa ter ritmo.

## Etapa 77 — Árvore de tecnologia redesenhada + base da economia
- [x] Novo layout em 7 colunas x 7 linhas: Recursos, Vila/Economia, Defesa, Treino e Mar, cada grupo com uma cor e rótulo de linha.
- [x] Linhas de ligação em cotovelo; as da tecnologia selecionada ficam brancas e por cima.
- [x] Nós mostram só o estado (✓ feita, "pesquisar" dourado, "faltam itens" laranja, cadeado). Custo e descrição ficam na barra de baixo.
- [x] Regra: todo filho fica numa coluna à direita dos pais; Lenhadores foi para a linha 4 para a linha de Agricultura não passar por baixo dele.
- [x] Novas tecnologias: **Comércio** (libera a Barraca de Venda), **Pesca** (libera o Cais de Pesca) e **Economia** ("em breve", exige Comércio + Pesca).
- [x] Ajustes de requisitos: Treino I só exige Guarda; Enfermaria exige Guarda.
- [x] Saves antigos que já tinham Produção/Navegação ganham Comércio/Pesca automaticamente.
- [ ] Próximo: economia de verdade (moedas, preços, comprar e vender).

## Etapa 78 — Feira, moedas, vender e comprar
- [x] Moedas (`jogador.moedas`), salvas no save; contador no canto direito da tela.
- [x] Barraca de Venda agora funciona: chegue perto e aperte **E** para abrir a Feira.
- [x] Aba Vender: mostra o que você tem (mochila + depósito). Enter vende 1, X vende tudo. Preços: madeira/pedra 1, carvão 2, minério 2+2×nível, barra 6+4×nível, colheita 2×saciedade, prato 3×saciedade.
- [x] Aba Comprar: madeira 4, pedra 4, carvão 6, pão 16. A/D troca de aba; o mouse também funciona.
- [x] Só o anfitrião usa a Feira no modo online. A Feira fecha se você se afastar.
- [ ] Próximo: tecnologia Economia (preços que variam), venda de peixe (Pesca) e de equipamentos.

## Etapa 79 — Economia unificada, cetros melhoráveis e atributos livres
- [x] Árvore de tecnologia: Comércio e Economia viraram uma tecnologia só, **Economia** (Feira, moedas, vender e comprar).
- [x] Cetro do Invocador agora é da família "cetro" e é melhorado na ferraria como as outras armas (Cetro de Cobre, Prata, Ferro… até Uranium). A versão de pedra é feita na bancada (tecnologia Armaria).
- [x] Cada nível de metal dá às invocações: +12% dano, +15% vida, +5% velocidade de ataque, +3% movimento. A cada 4 níveis, +1 invocação ao mesmo tempo (máximo +2). O bônus vale só com o cetro equipado.
- [x] Atributos de todas as classes: sem pré-requisitos e com o dobro de níveis. Comando (+invocações) continua em 3 níveis. O Invocador ganhou Ritmo de caça (velocidade de ataque) e Marcha (movimento).
- [x] Tela de atributos redesenhada: dois cartões por coluna, botão "+1" clicável, barra de níveis, efeito atual e do próximo nível, navegação com W A S D.

## Etapa 80 — Pesca e venda de equipamentos
- [x] Novo item **Peixe** (sacia 5 pontos de fome; vale 10 moedas na Feira).
- [x] O **Cais de Pesca** pesca sozinho e guarda o peixe no depósito: 1 a cada 30 s no nível 1, mais rápido a cada nível (mínimo 12 s). No nível 3 ou mais vêm 2 peixes por vez. Precisa de tecnologia Pesca.
- [x] A Feira agora compra **equipamentos** (ferramentas, armas e armaduras do inventário/depósito), com preço crescente por metal: de 3 moedas (madeira) a 274 (espada de Uranium). Armaduras valem 70%.
- [ ] Próximo: preços que variam, moedas com mais usos (contratar moradores, melhorar o depósito).

## Etapa 81 — Cais na margem
- [x] O Cais de Pesca só pode ser construído na margem: o píer (parte de baixo) precisa estar pelo menos 50% sobre a água, e a loja (parte de cima) em terra firme. Em terra seca ou em mar aberto o local fica vermelho.
- Cais já construídos em saves antigos continuam onde estão.

## Etapa 82 — Custos das tecnologias e progressão por ilhas
- [x] Início mais leve: Pedra 8 madeira, Moradia 10, Lenhadores 15, Agricultura 20, Mineração 10+15 pedra, Guarda e Enfermaria 15+10, Navegação 30+15.
- [x] Forja pede carvão (10), que existe na ilha inicial.
- [x] Minérios das outras ilhas entram a partir do meio da árvore (funda-se a barra na Forja):
  - Ilha do Deserto (cobre, alumínio): Quartel (3 cobre), Economia (5 cobre), Colônias (4 cobre + 4 alumínio) e Treino I (5 cobre + 3 alumínio).
  - Ilha da Floresta (prata, ferro): Treino II (6 prata + 4 ferro).
  - Neve e Pântano (ouro, mithril): Treino III (6 ouro + 4 mithril).
  - Ilha Vulcânica (thorium, platina): Treino IV (5 thorium + 5 platina).
- [ ] Rever depois do teste jogando: se alguma ilha ficar cedo/tarde demais, ajustar `custo` em `TECNOLOGIAS`.

## Etapa 83 — Voltar ao último dia vivo
- [x] A derrota não apaga mais o save.
- [x] Ponto de retorno: o primeiro salvamento calmo de cada dia (de dia ou amanhecer, sem inimigos, sem wave ativa, núcleo com mais de 50% de vida) é guardado à parte.
- [x] Ao perder o núcleo, o save principal volta a ser esse ponto. A tela de derrota oferece **Carregar dia N** (R ou Enter) e **Novo jogo** (N); o mouse também funciona. O carregamento é direto, sem passar pelo menu.
- [x] Se não houver ponto de retorno (jogo muito no começo), só aparece Novo jogo. Apagar o slot no menu também apaga o ponto de retorno.
- Só vale para quem hospeda ou joga sozinho; o convidado online não grava nada.

## Etapa 84 — Preços de mercado e novo uso das moedas
- [x] Vender muito do mesmo item derruba o preço (3% por unidade, até 50% do valor) e ele se recupera sozinho (cerca de 2 minutos para voltar ao normal).
- [x] A cada dia, 2 itens ficam "em alta" (+40% no preço de venda); o painel marca "em alta" / "em baixa".
- [x] Aba Comprar: **Chamar um viajante** (40 moedas + 20 por morador). Ele chega na hora, se houver casa com vaga.
- [ ] Ideias futuras: preços de compra variáveis, contratar profissões, comprar melhorias do depósito.

## Etapa 85 — Equilíbrio de combate
Achados da análise (tabela de vida/dano por wave e simulação com guardas + um "jogador" simples):
- Waves 43 a 70 quase não cresciam: ficavam com 40 inimigos, muitos deles fracos (3 a 7 de vida), e a vida total era menor que na wave 40.
- Alguns monstros liberados no meio do jogo eram fracos demais (Morcego 2 de vida, Slime Vermelho 2).
- Depois da 1ª volta, os chefes reiniciavam pelo Rei Slime (30 de vida na wave 70).
Mudanças:
- [x] Monstros reforçados: Esqueleto 7, Morcego 5, Slime Vermelho 8, Arqueiro 12, Cavaleiro de Lobo 9, Mosca-Serpente 9.
- [x] Waves altas: a partir da wave 30 os monstros fracos saem da mistura (limite de vida cresce 0,25 por wave). Novos monstros entram das waves 43 a 64: Esqueleto do Deserto, do Gelo, do Pântano, da Lava e Sombrio, Golem de Gelo, Diabrete e Cavaleiro da Morte.
- [x] Estreia de monstro forte vem em número menor (ogro e cavaleiro eram 40% da wave). Ogro 45 de vida; Cavaleiro Supremo 340.
- [x] 2ª volta dos chefes: só voltam os 6 mais fortes, com reforço crescente.
Resultado na simulação: a wave 40 ainda é a primeira parede (com 12 guardas e 1 treino). Waves 61 a 70 passam quase sempre e às vezes quase caem, que é o que se quer. Antes elas eram triviais.
- [ ] Ajustar depois de jogar de verdade: a simulação não tem muralhas nem o jogador real.

## Etapa 86 — Demolir, mover e Cais com plataforma
- [x] **Demolir** (modo construção `B`, aponte para a estrutura, `Del` duas vezes): devolve 50% da madeira e das melhorias, mais tudo que estava pronto na estrutura. Trabalhadores ficam **sem emprego** (viram civis) e moradores ficam sem casa e procuram outra.
- [x] **Mover** (`M` no modo construção): a estrutura some do lugar antigo, segue o cursor e é recolocada de graça com `Espaço` (`B` cancela e ela volta).
- [x] Realce amarelo na estrutura apontada (vermelho quando aguardando a confirmação de demolir) e legenda nova (M mover / Del demolir).
- [x] **Cais**: só a loja tem colisão; o deque de madeira sobre a água é andável (o jogador aparece por cima). A âncora agora é a base da loja, então o píer fica quase todo na água (≥85% embaixo, loja ≥95% em terra).
- [x] Saves antigos migram o Cais sozinhos (flag `cais2`).

## Etapa 87 — Paleta de construção, trabalhadores remotos, filtros da ferraria e Bestiário
- [x] **Paleta de construção**: no modo construção (`B`) aparece uma lista com todas as estruturas liberadas. Escolha com o clique, com as teclas `1`–`9` e `0`, ou com `Q` (próxima) e `Shift+Q` (anterior). A lista dá a volta nos dois sentidos.
- [x] **Outras ilhas**: o Agricultor agora trabalha de verdade numa Fazenda de outra ilha (como lenhador e minerador): colhe trigo e entrega no Núcleo Avançado. Ferraria e Cozinha só podem ser construídas na ilha principal (usam o depósito e as encomendas). Guardas, arqueiros e curandeiros continuam de guarnição.
- [x] **Ferraria/Bancada com filtros**: abas de tipo (Tudo, Ferramentas, Armas, Armaduras: `A`/`D`), material (`Q` / `Shift+Q` ou clique), `R` "só o que falta" (esconde o que você já tem) e `F` "só o que dá para fazer agora". A lista fica ordenada: primeiro o que dá para fazer, depois o que falta material, por último o que precisa de uma melhoria anterior.
- [x] **Bestiário** (tecla `Y` ou botão Y): grade de monstros. Os já derrotados mostram a figura, o nome e os dados (vida base, dano, velocidade, XP, tipo); os outros aparecem como silhueta com "???". Fica salvo no navegador, separado dos saves (sobrevive a derrota e a jogo novo).

## Etapa 88 — Chat e registro, reviver no coop, fazenda e melhorias, ferreiro, invocações por força
- [x] **Roda do mouse em todas as listas**: loja, viagem (e a tela de expedição), pesquisas, mochila, pausa, menu inicial, criação, ajuda (troca de aba), bestiário, ferraria, vila, atributos e a lista de construção (roda sobre a paleta troca a construção). Com o Invocador, a roda troca a invocação.
- [x] **Chat** (`Enter` abre, `Enter` envia, `Esc` cancela; clique no chat também abre; roda do mouse sobre o chat rola o histórico). No coop as mensagens vão para todos. O mesmo painel mostra o **registro**: nova invocação, novo habitante, nível do personagem e dos NPCs, morte de NPC, construção construída / melhorada / demolida, herói caiu / renasceu. Os eventos do mundo também chegam aos convidados.
- [x] **Fazenda mais lenta**: as plantações demoram 2,5x mais para crescer; cada colheita rende 2 trigo (era 3) e leva 3 s (era 2 s).
- [x] **Melhorias mais caras e mais fortes**: o custo cresce a cada nível (×1, ×1,3, ×1,7, ×2,2) e, a partir do nível 3, pede minério bruto: cobre ×5 (2→3), ferro ×6 (3→4), ouro ×8 (4→5). O bônus de nível dos trabalhadores agora é 1, 1,2, 1,5, 1,9 e 2,5 (era +25% por nível), então o nível final é bem melhor.
- [x] **Ferraria**: cabe 1 ferreiro e só 1 (antes as vagas cresciam com o nível e vários ferreiros faziam a mesma encomenda, por isso vinham 3 picaretas). Cada encomenda entrega 1 item.
- [x] **Herói caído**: renasce no núcleo em 5 s. No coop, um amigo perto pode reviver segurando `E` por ~1,2 s (volta no lugar com metade da vida). A derrota só acontece quando a base cai.
- [x] **Invocações em ordem de força** (vida x dano por segundo, da mais forte para a mais fraca). `Q` / `Shift+Q` / roda do mouse trocam, e uma lista com o poder de cada uma aparece por alguns segundos.

## Etapa 89 — Dicas de primeiro uso + polimento de portfólio
- [x] Dicas contextuais (construir, melhorar, fabricar, pesquisa, atributos, vila, mochila, loja, viagem, bestiário, invocações, chat, coop, cair): aparecem uma vez na primeira vez que o sistema é usado; clique fecha.
- [x] Opção "Dicas" no menu de Pausa (liga/desliga e reinicia as já vistas). Estado em localStorage `meujogo.dicas`.
- [x] Tela inicial com nome do jogo (`NOME_JOGO`, hoje "Hearthisle"; era "Vila das Ilhas", nome de trabalho), fundo animado, versão e contagem do bestiário.
- [x] Legenda da construção movida para não cobrir a mira.
- [x] Pasta `portfolio/`: README.md (decisões técnicas), demo.gif e capturas de tela.

## Etapa 90 — Pesquisa no chat, sorteio de personagem, aptidões e troca de função, equilíbrio
- [x] **Chat**: ao concluir uma pesquisa aparece "Pesquisa concluída: <nome>" no registro (também para os convidados no coop).
- [x] **Criação de personagem**: linha "Sortear personagem" (ou tecla `R`, fora da linha do nome) sorteia nome, classe e aparência. Nada começa sozinho: o jogador ainda confirma em "Começar a jogar".
- [x] **Aptidões**: todo habitante nasce com uma. As "natas" só valem na profissão certa: Lenhador nato (corta 30% mais rápido e traz +1 madeira), Minerador nato (+30% e +1 pedra/minério), Agricultor nato (+30% e +1 trigo), Ferreiro nato e Cozinheiro nato (+30% de velocidade), Guarda nato e Arqueiro nato (+25% dano e vida), Curandeiro nato (+30% de cura). As gerais valem em qualquer função: Robusto (+25% vida), Veloz (+15% velocidade), Estudioso (+40% XP). Ficam salvas e acompanham o habitante quando ele muda de função.
- [x] **Trocar função**: na janela da Vila (`Tab`), aba Habitantes, escolha alguém (`W S`, clique ou roda) e aperte `Enter` (ou clique de novo). A lista mostra as estruturas, com ★ onde a aptidão combina. Estrutura com vaga: ele muda para lá. Estrutura cheia: ele troca de lugar com o de menor nível. "Sem profissão" o deixa livre (não é escalado sozinho até você escolher outra função). Só o anfitrião troca no coop; quem está em expedição não troca.
- [x] **Equilíbrio (sem mexer na economia)**: a simulação mostrou a wave 40 como parede (todas as tentativas caíam), com o dobro da vida total das vizinhas por causa da estreia de 8 Ogros. Mudanças: a estreia de monstro forte vem em menor número (limite 14/vida em vez de 22/vida), Ogro com 20 de dano (era 26) e o Cavaleiro da Morte Supremo invoca 2 esqueletos a cada 10 s (eram 3 a cada 9 s). Resultado: wave 40 cai em cerca de 1 de 6 tentativas, as waves 45 a 70 seguem difíceis e a 65 (Dragão Ancestral) continua sendo a mais perigosa.
- [ ] A simulação não tem muralhas nem o herói real, nem curandeiros. Vale ajustar jogando de verdade.

## Etapa 91 — Aptidões personalizadas
- [x] De 11 para **29 aptidões**, cada uma com um efeito diferente. Quase todas valem só em certas profissões (aparecem com ★ quando o habitante está na função certa).
  - Braçais (lenhador, minerador, agricultor): Lenhador/Minerador/Agricultor nato, **Braço de aço** (+50% de ritmo), **Costas largas** (+2 de carga), **Dedo verde** (colhe 60% mais rápido).
  - Produção: Ferreiro/Cozinheiro nato, **Mestre da forja** e **Mão leve** (+60%), **Perfeccionista** (+25% de ritmo e de XP).
  - Guarda: Guarda nato, **Brutamontes** (+50% dano, bate mais devagar), **Muralha viva** (+70% vida), **Golpe de mestre** (25% de dano dobrado), **Reflexos de gato** (ataca 35% mais depressa; vale também para arqueiro).
  - Arqueiro: Arqueiro nato, **Mira certeira** (+35% de alcance e 30% de acerto crítico), **Chuva de flechas** (+55% de cadência, −10% de dano), **Atirador de elite** (+60% de dano, mais lento).
  - Curandeiro: Curandeiro nato, **Mãos santas** (+70% de cura, mais lento), **Aura calma** (+50% de alcance da cura e 20% mais rápido).
  - Gerais (qualquer função): Robusto, Veloz, Estudioso, **Valente** (+15% de dano e +10% de ritmo em quem luta ou cura), **Incansável** (quase não perde ritmo com fome).
- [x] 70% dos habitantes nascem com aptidão de profissão e 30% com uma geral. Saves da Etapa 90 continuam válidos.
- [x] Acertos críticos aparecem com "!" no número de dano.

## Etapa 92 — Revisão geral (coop, interfaces, desempenho)
- Coop: o convidado agora renasce, regenera vida e pode ser revivido pelo anfitrião.
- Coop: civis (moradores sem função) aparecem e se mexem para o convidado; trocas de função ressincronizam (hash `ordem()`).
- Coop: monstros agora atacam os convidados (o anfitrião manda a mensagem `dano`; o convidado aplica com defesa e escudo).
- Interface: lista de construção com altura de linha adaptável (não cobre mais Nv/XP); avisos "X agora é Y!" não se sobrepõem; página 1 da Ajuda reespaçada; cartão de dica mais alto; dica da aba Vila encurtada.
- Limitações conhecidas: o cartão de dica cobre por até 9 s a linha de teclas dos painéis; prédios muito juntos podem empilhar rótulos de ação.

## Etapa 93 — Correção da tela de Ajuda (controles)
- Página "Mouse e controle": colunas realinhadas (ícones à esquerda, texto numa coluna fixa), textos encurtados, ícones do gamepad em tamanhos coerentes; nada passa da caixa nem do rodapé.
- Palavras soltas ("Clique", "Botões", "Construir", "Start") viraram ícone de mouse ou tecla.
- Página "Teclas": "clique esquerdo", "Clique direito" e "Roda do mouse" agora são ícones de mouse desenhados por código (`miniMouse`), não texto.

## Etapa 94 — Novo ritmo do dia: dormir vai às 05:50 e a wave começa às 19:00
- O dia de trabalho agora começa às 05:50 (antes, 06:00); dormir leva direto para esse horário (antes ia às 03:36, no "amanhecer").
- A noite e a wave começam às 19:00 (antes 20:24), dando mais tempo de combate (19:00 → 03:36).
- Novas fases: dia 05:50–18:00 · entardecer 18:00–19:00 · noite 19:00–03:36 · amanhecer 03:36–05:50.
- O contador de dias passa a subir às 05:50. O escurecer e o aviso "A noite chega em X s" seguem os novos horários.
- Ao dormir, o fim da noite (monstros somem, muros consertados) ainda roda antes do novo dia.

## Etapa 95 — Aptidões com ícones e aba Estruturas mais informativa
- Cada aptidão ganhou um ícone (machado, picareta, trigo, punho, mochila, folha, fogo, raio, alvo, livro, escudo, coração, espada, arco, cruz, gota, sol...), mostrado na lista de Habitantes, na linha de detalhe e na tela de troca de função. 7 ícones novos desenhados por código.
- Aba Estruturas da Vila: cada estrutura virou um cartão com ícone, nível em 5 quadradinhos, vagas ocupadas, quem trabalha nela (profissão, aptidão, ★ se combina, nome e nível), "Agora:" (o que o nível atual dá: ritmo/dano/cura ×, vagas, plantações, pratos) e "Nv seguinte:" (o que o próximo nível acrescenta). O Núcleo mostra a capacidade do depósito atual e a do próximo nível.

## Etapa 96 — Uma Mina pré-construída em cada ilha + prioridade ao melhor minério
- Cada uma das 7 ilhas (inclusive a inicial) já nasce com a sua Mina, sempre no mesmo lugar (escolhido pelo terreno, longe do cais) e com os veios do minério da ilha ao redor (melhor minério primeiro). Aparece como "Mina da ilha" na aba Estruturas. Não pode ser demolida nem movida; pode ser melhorada (mais mineradores dentro ao mesmo tempo). Saves antigos ganham as minas ao carregar.
- Mineradores de outras ilhas agora também usam a Mina da ilha (antes só os da ilha principal); cada minerador usa a Mina da ilha do seu posto. Em outra ilha ainda precisa do Núcleo Avançado para entregar.
- Prioridade leve: (1) ao escolher veio, o minério de maior qualidade da ilha parece até 35% mais perto; (2) a Mina "puxa" o minerador se estiver a até 25% mais longe que o veio (quando não está cheia); (3) o que sai da Mina é sorteado com peso 1, 1,6, 2,2... do mais fraco ao melhor minério da ilha.
- Economia não foi mexida (tempos de volta dos veios e quantidades iguais).

## Etapa 97 — Painel de invocações com preview e DPS
- Q abre uma lista de invocações (W S, setas ou roda para ver; Enter escolhe; Q/Esc fecha; também por mouse). À direita, preview grande com **Vida, Dano, Velocidade e DPS**.
- Cada valor mostra **base → total** (já com árvore de atributos e cetro equipado). A barra mostra a base (cor mais escura) e o ganho dos bônus (cor viva), comparando com as suas outras invocações.
- Na lista, cada linha traz ♥ vida, ⚔ dano, » velocidade e dps. O DPS usa o dano com bônus dividido pelo intervalo de ataque com o bônus de "Ritmo de caça" e do cetro.

## Etapa 98 — Rodada de equilíbrio e acabamentos
- Equilíbrio: simulação das waves 5 a 50 com a noite nova (19:00–03:36 = ~172 s). Todas terminam bem antes do amanhecer (a mais longa, ~114 s); a wave 40 (chefe) segue a mais dura, as demais passam com o núcleo quase intacto. Nada foi alterado (economia e combate mantidos).
- Dicas: com um painel aberto, a dica vira uma faixa fina no alto da tela e não cobre mais as teclas do rodapé.
- Rótulos de ação no mundo (tecla + ação) não se empilham mais quando há construções muito juntas: sobem até achar lugar livre.
- Portfólio: README atualizado e 4 prints novos (estruturas, habitantes/aptidões, invocações, ajuda).
- Coop conferido (chat, construção, troca de função, dano em convidado, reviver, renascer, minas iguais nos dois lados).

## Etapa 99 — Coop pela VPN (diagnóstico e robustez)
- Jogo (modo LAN): reconexão automática se o WebSocket cair (VPN/Wi-Fi), refaz a entrada na sala sozinho; sinal de vida (`png`) a cada 10 s para a VPN não derrubar a conexão parada.
- Quem está "entrando" agora vê na tela: "Sem resposta da sala XXXXX. Confira o código e se o anfitrião já criou a sala" e "Baixando o mundo...".
- Servidor LAN: mostra o IP de cada jogador, pedidos de entrada com o código da sala, quantas mensagens cada um enviou; ignora o `png`; keep-alive TCP.
- Testes coop4/6/7 e regressões OK.

## Etapa 100 — Coop: convidado igual ao anfitrião
- Convidado agora roda flechas, magias, invocações e o relógio dos avisos (antes ficavam congelados: invocações paradas, mana que não voltava, "Jogo carregado" fixo na tela).
- Invocações aparecem para todos: o convidado envia as dele (`mpa ali`), o anfitrião repassa tudo no snapshot (`al`). Monstros do anfitrião atacam as invocações do convidado (`mpj dano-al`).
- Árvores: o "broto" (sprite pequeno) some quando a árvore volta e quando o convidado vê alguém cortar o broto aparece; árvore não renasce em cima de outra árvore ou de um jogador.
- Ao sair e voltar: itens, equipamentos, mana, nível e XP do convidado são gravados no save dele a cada 4 s e ao fechar a aba; reentrar não teleporta mais o convidado para a posição do anfitrião a cada atualização da vila.

## Etapa 102 — Revisão geral do convidado no coop
- Verificado: convidado aprende invocações, ganha XP e bestiário quando o anfitrião ou ele mesmo derrota um monstro (testado).
- Portões agora abrem para o convidado (e o portão do anfitrião abre para o convidado e suas invocações).
- Música muda (dia/noite/combate), avisos de fase ("Anoiteceu!") e "Wave N" aparecem no convidado; plantações crescem na tela dele.

## Etapa 103
- Convidado agora vê (e cresce) a plantação da fazenda (`REDE.fazendasConvidado`).
- Ilhas compradas valem para todos: o anfitrião manda a lista de rotas no snapshot (`il`).
- Trocar habitante de outra ilha para uma estrutura da ilha principal: ele aparece no posto novo (antes tentava andar sobre a água); moradores com casa em outra ilha também vão direto para a casa.
- Melhorias de estrutura (níveis 2→3, 3→4, 4→5) pedem BARRAS (cobre, ferro, ouro), não minério bruto.

## Etapa 104 — Coop: encomendas da ferraria para o convidado + soltar itens no chão
- [x] **Correção**: o convidado não conseguia retirar as encomendas prontas da ferraria. A cópia do mundo dele não recebia o que o ferreiro terminava, e o `G` só mexia na cópia local. Agora o anfitrião manda a fila e as encomendas prontas da ferraria em toda atualização (`fe`). O `G` do convidado vira um pedido (`retirar`): o anfitrião tira da ferraria e entrega os itens (`mpj itens`). O que não couber na mochila cai no chão.
- [x] **Soltar itens**: na mochila (`I`), `X` solta 1 do espaço escolhido e `Shift+X` solta a pilha inteira. Os dois também funcionam por clique ou toque. Itens equipados precisam voltar para a mochila antes.
- [x] **Pegar do chão**: basta passar por cima, se couber na mochila. Quem soltou só pega de volta depois de se afastar um pouco. Os itens têm um brilho amarelo para não se confundir com pedras do mapa.
- [x] **Coop**: os itens no chão aparecem para todos (`ch` no estado do anfitrião). O convidado avisa o anfitrião ao soltar (`soltar`) e ao pegar (`pegarChao`). Serve para trocar itens entre jogadores.
- [x] Itens no chão entram no save (`chao`, até 200). Ajuda (F1): "mochila (X solta item)".
- Testado com servidor real e dois navegadores (anfitrião + convidado): retirar encomendas, soltar e pegar nos dois sentidos, save.

## Etapa 105 — Aba Habitantes: onde trabalha, filtro por profissão, ordem e aptidões
- [x] Cada linha mostra **onde o habitante está alocado**: estrutura, nível e ilha (ex.: "Cabana do Lenhador Nv 2 · Floresta"). Para os outros casos aparece "Mora numa casa · sem função", "Sem casa" ou "Em expedição".
- [x] **Filtro por profissão** (`Q` / `Shift+Q` ou clique): chips com ícone e quantidade. O chip escolhido mostra o nome da profissão. O chip "Fora da aptidão N" mostra quem renderia mais em outra função.
- [x] **Ordem** (`O` ou clique): profissão (agrupa por função e local), nível, aptidão (primeiro os que estão fora da aptidão) ou local.
- [x] **Aptidão visível**: nome, "(em uso)" quando combina, e "Boa como:" / "Melhor como:" com os ícones das profissões em que ela vale. Para as gerais aparece "Vale em qualquer função". Linha verde = aptidão em uso; laranja = rende mais em outra função. A linha de detalhe diz "rende mais como X (Enter troca)".

## Etapa 106 — Novo menu inicial e fluxo de começar o jogo
- [x] Tela inicial com botões: **Novo jogo**, **Hospedar jogo**, **Entrar em um jogo**, **Carregar jogo** e **Opções** (teclado W/S + Enter, mouse ou toque; botão "◄ Voltar" e Esc nas outras telas).
- [x] **Novo jogo**: se os 3 slots estão ocupados, aparece o aviso "Não há espaço de salvamento disponível" antes da criação. Senão: criar personagem → "Salvar e escolher o slot" → tela de slots (os ocupados aparecem apagados, só os vazios podem ser escolhidos) → entra no jogo (com o tutorial).
- [x] **Hospedar jogo**: escolhe um mundo salvo e abre a sala; ou "+ Criar novo personagem" → criação → slot vazio → abre a sala.
- [x] **Entrar em um jogo**: escolhe um personagem salvo ou "+ Criar novo personagem" → criação → slot vazio → digita o código da sala → entra.
- [x] **Carregar jogo**: lista os slots; Enter carrega, Del duas vezes apaga (também pelo clique).
- [x] **Opções**: Música e Sons do jogo ligam/desligam **separados**, Dicas (liga/desliga), "Mostrar as dicas de novo" e Ajuda (controles). A Pausa também ganhou Música e Sons separados. A tecla O continua ligando/desligando todo o som.
- [x] O nome na criação começa vazio (vazio = "Herói").
- [x] Correção: na aba Habitantes, a tecla O (ordem) também ligava/desligava o som.
- [x] Crédito dos monstros sem "CC BY 4.0" (a licença do pack de monstros é própria; o link para a página da autora continua).

## Etapa 107 — Mais nomes e mais variedade nos sprites
- [x] **Nomes**: de 20 para 144 nomes (femininos e masculinos).
- [x] **Visual (packs Smallburg, embutidos)**: 4 penteados novos (rabo de cavalo, coque, coque com mechas, topete), cabelo ruivo e grisalho em todos os penteados, 6 camisas novas (preta, marrom, amarela, laranja, rosa, azul-claro), 5 jaquetas, calça vermelha e 4 saias. Valem em todas as animações (parado, andando, correndo, ataque, machado, picareta) e também na criação de personagem.
- [x] **Habitantes**: cada um tem pele, penteado, cor do cabelo e roupa sorteados a partir do id (sempre o mesmo, também no coop e ao recarregar). Cada profissão mantém a sua cor de roupa, mas com modelos variados (ex.: lenhador de camisa ou jaqueta vermelha/marrom). Os **sem profissão** antes usavam todos o mesmo sprite pronto; agora são montados em camadas com qualquer roupa.
- Fora: calça verde e azul-clara (faltam em algumas animações do pack). Guardas, arqueiros e curandeiros de nível 1 continuam com os sprites prontos do pack. O jogo.html cresceu ~480 KB.

## Etapa 108 — Variedade visual em guardas, arqueiros e curandeiros
- [x] Antes, os três usavam o mesmo sprite pronto de guerreiro (o arqueiro com um tom verde e o curandeiro com um tom rosa por cima): todos da mesma profissão eram iguais. Agora são montados em camadas, com pele, penteado, cor do cabelo e modelo da roupa variando por habitante (fixo pelo id, igual no coop).
- [x] A profissão continua reconhecível: **guarda** com roupa azul/preta, peitoral e ombreiras (na Base da Guarda nível 2+, armadura completa, como antes); **arqueiro** com roupa verde/marrom e luvas; **curandeiro** com roupa branca/rosa/amarela, sem armadura.
- [x] Correção da Etapa 107: o penteado "topete" (radical_curve) parado vinha no pack com os quadros em outra arrumação (256×128); foi rearrumado para o padrão (128×256). Antes ele sumia quando o personagem ficava parado.
- As armaduras usam a cor original do pack (dourada), como a armadura completa do guarda já usava.

## Etapa 109 — Soldados mudam de visual quando a estrutura sobe de nível
- [x] Cada nível da Base da Guarda, do Quartel e da Enfermaria (1 a 5) muda o visual de quem trabalha nela, na hora da melhoria:
  - **Guarda**: Nv1 peitoral e ombreiras de couro · Nv2 + luvas de aço · Nv3 armadura de aço completa (sem elmo) · Nv4 mithril (azul) · Nv5 ouro.
  - **Arqueiro**: Nv1 luvas de couro · Nv2 + ombreiras · Nv3 + peitoral de couro · Nv4 armadura verde de patrulheiro · Nv5 ouro.
  - **Curandeiro**: Nv1 sem armadura · Nv2 luvas brancas · Nv3 + ombreiras brancas · Nv4 + peitoral branco · Nv5 vestes douradas.
- [x] Sem elmo em nenhum estágio: o cabelo e o rosto de cada um continuam aparecendo (o elmo do pack cobre o rosto quando pintado).
- O visual é só aparência: a força continua vindo do nível da estrutura, como antes.

## Etapa 110 — Revisão da progressão (minérios, ilhas e requisitos)
Conferido e correto: a ordem dos minérios (Carvão → Cobre/Alumínio → Prata/Ferro → Ouro → **Mithril (mais forte que o ouro)** → Thorium/Platina → Orichalcum/Urânio), a viagem a cada ilha a partir da Neve pedindo barras da ilha anterior, a picareta do nível anterior para minerar e as melhorias de estrutura (Nv3 cobre, Nv4 ferro, Nv5 ouro).
Corrigido:
- [x] **Quartel** e **Treino I** pediam barras de cobre/alumínio só com Guarda pesquisada; agora exigem também **Forja** (fundir) e **Navegação** (chegar à Ilha do Deserto). **Economia** passou a exigir Navegação.
- [x] Para caber nas 7 colunas da árvore: Forja vem logo depois de Pedra; Mineração depois da Forja; Armaduras depois da Mineração; **Navegação** só exige Moradia (custo igual); Pesca e Colônias trocaram de linha.
- [x] **Ilha da Floresta**: a primeira viagem custa 80 madeira, 40 pedra e **4 barras de cobre** (antes 80 madeira e 60 pedra). Os minérios dela precisam da picareta de cobre ou alumínio, então não fazia sentido chegar antes do Deserto.
- [x] A barra da árvore lista **todas** as pesquisas que faltam ("Precisa de Guarda, Forja e Navegação").
- [x] Estágios visuais da Etapa 109: o metal da armadura passou a ser o mesmo que a melhoria pediu (Nv3 cobre, Nv4 ferro, Nv5 ouro). Antes usava mithril no Nv4 e ouro no Nv5, invertido em relação ao jogo.

## Etapa 111 — Permissões dos convidados (coop)
- [x] **Correção**: construir, pesquisar, melhorar e abrir rotas como convidado só contavam o estoque do anfitrião (mochila dele + depósito); a madeira e a pedra que o convidado coletou ficavam de fora, e aparecia "faltam itens". Agora conta o **depósito da vila + a mochila do próprio convidado**: o que falta no depósito sai da mochila dele junto com o pedido; se o anfitrião recusar (lugar inválido, permissão desligada…), o material volta ("Devolvido: …").
- [x] Ações de convidado **não gastam mais a mochila do anfitrião**, só o depósito da vila.
- [x] Construir no convidado confere o lugar e a madeira antes de pedir (avisa "Lugar inválido" / "Faltam X madeira" na hora).
- [x] **Liberado para o convidado**: Feira (com as próprias moedas, que agora ficam salvas no personagem dele; chamar viajante), trocar função dos habitantes, demolir e mover construções.
- [x] **Dormir**: o aviso "Wave derrotada" aparece para **todos** e o jogo fica parado para todos até o anfitrião decidir (antes o anfitrião parava de mandar o estado e os convidados seguiam jogando a noite). O convidado vê "Aguardando o anfitrião decidir".
- [x] **Pausa > Permissões dos convidados** (só o anfitrião muda; o convidado vê o que está liberado): Construir, Pesquisar, Melhorar, Demolir e mover, Depósito, Feira, Trocar funções e metas, Expedições e rotas novas — liberados por padrão; **Dormir e ordem do esquadrão** — só anfitrião por padrão. Fica salvo no navegador do anfitrião.
- [x] Mover uma construção faz o convidado atualizar (a posição entra na assinatura do mundo).

## Etapa 112 — Correções: voltar ao último dia no coop e mudas no campo da Fazenda
- [x] **Carregar dia N** depois da derrota não recarrega mais a página: o ponto de retorno é carregado ali mesmo (inimigos, flechas e invocações somem, o herói volta vivo). No coop a **sala continua aberta** e os convidados recebem o mundo do dia anterior sozinhos (antes a página do anfitrião recarregava, a sala fechava e o convidado ficava preso na noite com o núcleo sem vida).
- [x] O convidado vê a mesma tela de derrota, com "Aguardando o anfitrião carregar o último dia ou começar um jogo novo" (sem os botões). Se o anfitrião escolher **Novo jogo**, o convidado é avisado, o personagem dele é salvo e ele volta ao menu.
- [x] **Fazenda**: ao preparar o campo, o anfitrião tirava árvores e mudas, mas avisava o convidado como se fosse um corte comum, e o convidado criava uma muda no lugar de cada árvore (e as mudas que já existiam não sumiam para ele). Agora o aviso é próprio ("tirada sem deixar muda") e o convidado também limpa o que estiver em cima do campo.

## Etapa 113 — Minas das ilhas na aba Estruturas
- [x] A aba Estruturas (Tab) mostrava as 7 Minas que já nascem prontas em cada ilha, mesmo sem a ilha liberada. Agora a Mina de cada ilha só aparece depois que a rota até ela foi aberta (a contagem "N estruturas" também).

## Etapa 114 — Ícone de carga e barra de progresso dos trabalhadores
- [x] **Ícone de carga**: aparecia sempre que sobrava carga (ex.: anoiteceu no caminho e no dia seguinte ele saía procurando árvore com o ícone na cabeça) e mostrava sempre madeira/pedra/trigo. Agora aparece só enquanto ele leva ao depósito (ou para casa), mostra o item de verdade (minério, cenoura, abóbora...) e some na entrega. Quem acorda com carga sobrando entrega primeiro antes de voltar ao trabalho.
- [x] **Barra de progresso** (azul) em todo trabalho: cortar, minerar, colher, forjar e cozinhar. Os mineradores que estão **dentro da Mina** ganham uma barra em cima da Mina (uma por minerador).
- [x] **Coop**: o convidado recebe o que cada trabalhador carrega e o progresso do trabalho (antes ficava com o valor de quando entrou: ícone preso e sem barras).

## Etapa 115 — Relógio do convidado
- [x] O anfitrião mandava a hora arredondada a 0,1 do dia (~48 s de jogo de cada vez): no convidado o relógio andava aos saltos e, no entardecer, a contagem "A noite chega em X s" parecia parada até a wave começar. Agora a hora vai com precisão total e o relógio do convidado anda sozinho entre as atualizações (fica igual ao do anfitrião).

## Etapa 116 — Atualização da vila do convidado em segundo plano
- [x] Quando algo muda na vila (morador chega/sai/morre/muda de função, construção nova/demolida/movida, conexão volta) o convidado precisa baixar o mundo de novo. Antes ele saía do jogo durante o download (modo "entrando"), apareciam "Atualizando a vila...", "Baixando o mundo x/y" e "Conectado!", e o que ele estava fazendo era interrompido.
- [x] Agora o download acontece **em segundo plano**: o convidado continua jogando, sem mensagens (só "atualizando a vila…" discreto no topo). Ao aplicar, ficam como estavam: mochila e janelas abertas (fábrica, vila, tecnologia, atributos, feira), modo construção, posição, se estava caído, e os monstros na tela.
- [x] Fila de avisos de árvores/pedras maior (160, até 120 por estado no servidor LAN/Render), para o convidado perder menos avisos e precisar de menos atualizações completas.

## Etapa 117 — Online mais fluido
- [x] **Atualização parcial da vila**: depois de entrar, o convidado não baixa mais o mundo inteiro quando algo muda. Recebe só a vila (construções, moradores, trabalhadores, soldados, expedição, depósito, pesquisas e as árvores/pedras/mudas do mapa) e aplica sem redesenhar o mapa nem mexer no próprio personagem. O mundo completo só vai na primeira entrada. Avisos de árvores/pedras perdidos também se resolvem com essa atualização (o convidado retoma a contagem do anfitrião).
- [x] **Ataque dos outros jogadores**: quem ataca aparece com a animação de golpe para os demais (antes aparecia parado).
- [x] **Armadura dos outros jogadores**: capacete, peitoral, perneiras e luvas que cada um usa aparecem para os demais, na cor do metal.
- Testado com servidor real e dois navegadores, junto com os testes anteriores do coop (permissões, derrota, fazenda, segundo plano, ferraria e itens no chão).

## Etapa 118 — Ataque dos outros conforme a arma e saída de jogadores
- [x] **Ataque fiel à classe/arma**: os outros jogadores viam sempre o golpe de espada. Agora a arma equipada vai junto: cajado, arco e cetro aparecem na pose de disparo com a arma na mão (igual à tela de quem ataca); espada e adaga continuam com o golpe.
- [x] **Saída de jogador**: o convidado que fechava a aba ou voltava ao menu continuava aparecendo para o anfitrião. Agora:
  - o jogo avisa a sala ao fechar a aba ou voltar ao menu;
  - o **servidor** (servidor.js) avisa a sala quando a conexão de alguém fecha (aba fechada, internet caiu);
  - o anfitrião tira o convidado na hora e o chat mostra "Fulano saiu da vila" (ou "perdeu a conexão" se ficar 12 s sem notícias, também com o jogo pausado);
  - se quem sair for o **anfitrião**, os convidados são avisados, o personagem deles é salvo e eles voltam ao menu.
- Para valer no Render é preciso atualizar também o servidor.js (vai junto no mesmo envio).

## Etapa 119 — Créditos em Opções
- [x] O crédito "Monstros: Franuka (franuka.itch.io)" saiu do rodapé do menu inicial e da Pausa. Agora fica em **Opções > Créditos** (junto com os packs Smallburg). O link para a página da autora continua no jogo porque a licença do pack de monstros pede ("just remember to add a link to my itch page"), mesmo para quem comprou.

## Etapa 120 — Tecnologias do convidado iguais às do anfitrião
- [x] **Correção**: ao carregar um save, uma conversão feita para saves muito antigos (Etapa 77: "com Produção, libera Economia; com Navegação, libera Pesca") rodava **sempre**. Resultado: o convidado que entrava (ou saía e voltava) via Economia/Pesca liberadas que o anfitrião não tinha pesquisado — e não conseguia construir, porque o anfitrião recusava. O próprio anfitrião também ganhava essas duas de graça ao reabrir o jogo. Agora a conversão só vale para saves de antes da Feira (sem moedas).
- [x] A atualização parcial do convidado (Etapa 117) copia a lista de pesquisas do anfitrião exatamente (antes só acrescentava).

## Etapa 121 — Travamento do convidado com colônia e página mais leve
- [x] **Correção do travamento**: com um Núcleo Avançado (colônia) em outra ilha, o convidado recebia uma atualização da vila a cada 3 s, sem parar (a vida do Núcleo Avançado entrava na "assinatura" do mundo e nunca batia). Isso travava o jogo, fazia o morador da cabana "piscar" voltando para a porta e atrasava as construções novas.
- [x] **Correção da duplicação ao mover**: se uma atualização chegasse enquanto o convidado movia uma construção, o jogo esquecia o "mover" e, ao confirmar, pedia uma construção NOVA (o anfitrião construía outra cópia). Agora o convidado continua movendo a mesma construção.
- [x] **Página mais leve**: o servidor manda o jogo compactado (2,3 MB → 1,1 MB) e o navegador guarda uma cópia; ao recarregar, só baixa de novo se o jogo mudou (senão abre na hora). O mundo baixado ao entrar já era pequeno (~3 KB compactado).

## Etapa 122 — Ferramentas dos outros jogadores
- [x] Quando um jogador cortava ou minerava, os outros não viam nada: a árvore/pedra simplesmente sumia. Agora a animação de **machado** ou **picareta** aparece para todos, com a **barra de progresso** em cima da cabeça (vale para convidado e anfitrião).

## Etapa 123 — Proteção contra perda de mundo
- [x] Se um save existe mas não carrega (qualquer motivo), o jogo **não começa mais um mundo novo por cima** (antes começava, e o autosave apagava o mundo antigo em poucos segundos). Agora volta ao menu com o aviso "Não consegui carregar o jogo do slot N. Nada foi apagado...", guarda uma cópia (`.falhou`) e o motivo (`meujogo.erroCarga`, para diagnóstico).
- [x] **Cópia de segurança**: todo save que carrega bem é copiado (`.bak`). Em **Carregar jogo**, um slot vazio que tenha cópia mostra "há uma cópia de segurança: Nome, dia N" e **R** recupera. Apagar o slot apaga também as cópias.
- Investigação do "mundo zerado" e do morador inicial: não reproduzi com a versão atual (um mundo com colônia, cabana em outra ilha, cozinha, feira, moedas e itens no chão salva e carrega certo; jogo novo pelo menu começa com o viajante). A proteção acima impede que um erro de carregamento volte a apagar um mundo, e o motivo fica guardado para eu achar a causa se acontecer de novo.

## Etapa 124 — Interface do convidado (revisão)
- [x] **Contador da wave**: no convidado mostrava só os monstros que estavam perto dele e um total velho (de quando entrou). Agora o anfitrião manda o total da wave, quantos faltam, abates e waves concluídas: o "restantes/total" fica igual para todos.
- [x] **Barra do chefe**: no convidado só aparecia com o chefe perto. Agora aparece sempre que houver chefe na wave.
- [x] **Minas das ilhas na aba Estruturas**: no convidado as Minas que já nascem prontas perdiam a marca de "Mina da ilha" e apareciam todas (até de ilhas bloqueadas), podendo até ser "demolidas/movidas" (o anfitrião recusava). Agora a marca vale para todos.
- Revisão lado a lado (anfitrião × convidado) do HUD, janela da Vila (3 abas), árvore de tecnologia, atributos, mochila, bestiário e modo construção durante uma wave: o resto está igual.

## Etapa 125 — Correções da busca de bugs
- [x] **Pausa no coop** (grave): o convidado que ficava mais de 12 s na Pausa era tirado pelo anfitrião e depois tudo o que fazia era ignorado; a Pausa do anfitrião congelava o mundo e os convidados viam "Conexão perdida". Agora, no coop, a Pausa não para o jogo (aparece "No coop o jogo continua rodando") e o personagem fica parado enquanto o menu está aberto. Se o anfitrião tirar alguém que ainda está jogando, ele é chamado de volta sozinho.
- [x] **Primeiro morador**: o viajante do começo do jogo não vai mais embora por falta de casa. E todos os moradores sem casa passam a **noite abrigados no núcleo** (antes ficavam fora e os monstros da wave matavam — o primeiro morador morria já na primeira noite).
- [x] **Feira igual para todos no coop**: itens "em alta" e preços baixados vêm do anfitrião; a venda do convidado também baixa o preço para todos.
- [x] **Projéteis visíveis**: flechas e magias de cada jogador aparecem para os outros (só visual; o dano continua sendo de quem atirou). O convidado também vê as flechas dos arqueiros, os projéteis dos monstros e o efeito de cura.
- [x] **Itens no chão** somem depois de 15 min de jogo (piscam nos últimos 30 s). A idade vai no save.
- [x] **Novo jogo**: Esc na escolha do slot volta para a criação com o personagem como estava (antes perdia tudo).
- Não mudado (a pedido): o convidado continua podendo vender itens do depósito na Feira e ficar com as moedas. O aviso de desempenho do navegador ao pintar armaduras/cabelos foi avaliado e mantido (é só uma sugestão do navegador; a mudança poderia deixar o desenho mais lento).
- Saves: compatíveis. Testado carregando um save feito pela versão anterior (dia 9, construções, moradores, moedas, item no chão): carregou igual.

## Etapa 126 — Prioridade dos mineradores e butim das expedições
- [x] **Mineradores** (ilhas com minério): 1) a **Mina** da ilha sempre que tiver vaga; 2) o **minério mais raro** da ilha (mesmo mais longe); 3) pedra só quando não há minério livre. Dentro da Mina sai sempre minério, e cada minério melhor sai 3× mais que o anterior. Na **Ilha Inicial** (só carvão) continuam alternando pedra e carvão, para não faltar pedra no começo.
- [x] **Expedições com butim sorteado**: antes cada ilha dava sempre um item fixo (ex.: minério de alumínio no Deserto, que nem é usado nas melhorias). Agora são vários sorteios (1 a 10, mais com esquadrão maior e mais forte) numa lista da ilha: **barras da ilha**, **barras das melhorias** (cobre no Deserto; cobre/ferro na Floresta; ferro/ouro na Neve e no Pântano; ouro no Vulcão e na Região Sombria), minério, carvão, madeira (muita na Floresta), pedra, **moedas** e, raro, um **equipamento** do metal da ilha. O butim vai para o depósito (moedas para o anfitrião) e aparece no chat. A tela de confirmação mostra as barras possíveis.

## Etapa 127 — Curandeiro vai atrás dos soldados feridos
- [x] O curandeiro não espera mais os soldados voltarem: antes só curava quem estava a até 220 px da Enfermaria, e os guardas lutam em volta do núcleo (até 170 px dele), então quem caía do outro lado ficava sem cura. Agora ele cobre a Enfermaria **e** a área do núcleo (320 px), vai atrás de **guardas, arqueiros e outros curandeiros feridos** em toda a zona de combate (460 px) e dá **prioridade aos soldados** sobre os outros habitantes. Também anda um pouco mais rápido (50, antes 44) e cura um pouco mais de longe (34 px, antes 26) para acompanhar soldados em movimento.
- [x] Com a ordem "seguir o jogador", o centro continua sendo o jogador; na guarnição de outras ilhas continua como antes (220 px do posto, só a tropa daquela ilha).
- Testado: guarda ferido a 361 px da Enfermaria — antes não era curado (25/84), agora é curado em ~7 s até 84/84. Saves: compatíveis (só mudou o comportamento).

## Etapa 128 — Interfaces com o pack de UI
- [x] Todas as janelas (Mochila, Fábrica, Vila, Atributos, Tecnologia, Bestiário, Ajuda, Cais, Feira, Invocações) passaram para a **janela creme com moldura dourada** do SmallBurg UI pack; campos e espaços viraram o **campo creme com contorno** do pack.
- [x] **Botões do pack** (creme, laranja = escolhido, verde = ação, cinza = indisponível) no menu principal, Opções, slots, Pausa, botões de atalho (I B C H P Y Esc), lista do modo construção, "fim da noite" e derrota.
- [x] Pausa, Permissões, dicas, tutorial, "Você caiu", "Wave derrotada", derrota, painel de construção e o painel de status (canto de cima à esquerda) agora usam as janelas claras do pack, com texto escuro.
- [x] **Teclas** desenhadas com a tecla do teclado do pack; títulos fora das janelas na placa laranja do pack.
- [x] Corrigido: texto dos botões do "fim da noite" saía colado no topo do botão. Versão do menu atualizada (estava "Etapa 103").
- Só aparência: nenhuma regra mudou; saves compatíveis.

## Etapa 129 — Slot do jogo novo no 1º clique
- [x] Bug: depois de criar o personagem, clicar num slot vazio que não estava destacado só o selecionava (precisava de um 2º clique); só o slot já destacado começava no 1º clique, e parecia que o jogo só deixava usar aquele slot. Agora, em Novo jogo, Hospedar e Entrar, o clique começa no slot clicado, e o destaque acompanha o mouse.
- [x] Em "Carregar jogo" o 1º clique continua só escolhendo (para dar para apagar com o mouse) e o 2º carrega.
- Testado: três personagens criados com 1 clique nos slots 3, 1 e 2 — cada um ficou no slot clicado.

## Etapa 130 — NPCs andam de forma mais natural
- [x] Habitantes (lenhadores, mineradores, agricultores, civis, guardas, arqueiros, curandeiros) usam a mesma busca de caminho dos monstros: funciona em **todas as ilhas** (antes só na inicial; nas outras andavam reto e "teleportavam" quando travavam), testa só as células que a busca visita e tem limite de tempo por quadro (~4 ms), então não pesa.
- [x] Replanejam só quando o destino muda, quando batem ou a cada 2–4 s (antes: toda rota a cada 0,6 s). Cortam caminho quando já enxergam o ponto seguinte.
- [x] Movimento mais natural: viram aos poucos (sem girar de uma vez), a direção do desenho não "treme" na diagonal, se afastam de quem está andando perto (não se amontoam) e, se estiverem em cima de algo (base de um posto, construção feita em cima), saem andando para o lugar livre mais perto.
- Medido em 150 s com 18 habitantes: tempo médio de processamento 1,37 → 0,3 ms por quadro; teleportes por travar 12 → 0; amontoados 38 → 7; tremidas de direção 68 → 20; produção igual ou maior. Só o anfitrião calcula (o convidado recebe as posições), então o servidor não muda.

## Etapa 131 — Construção só por clique
- [x] A lista de construções à esquerda não mostra mais números; a estrutura se escolhe clicando nela. Q, Tab e as teclas 1-9 não trocam mais a estrutura (o Q continua abrindo as invocações fora do modo construção).
- [x] Rodapé do modo construção, ajuda (F1), dica e tutorial atualizados. No controle (sem mouse), o LB ainda troca a estrutura.

## Etapa 132 — Controles mobile
- [x] Os controles de toque só aparecem em celular/tablet (tela de toque); no computador nada muda.
- [x] Jogo **deitado em tela cheia**: o jogo ocupa a altura toda com fundo escuro nas laterais; no Android, o 1º toque pede tela cheia e trava na horizontal (no iPhone: "Adicionar à Tela de Início" abre sem a barra do navegador). **Em pé**, aparece "Gire o celular para jogar".
- [x] **Joystick flutuante e analógico**: aparece onde o polegar encosta na metade esquerda da tela e some ao soltar; anda em qualquer ângulo; empurrado até a borda, corre sozinho (o botão Correr saiu). A base acompanha o dedo quando ele passa da borda.
- [x] Botões no estilo do pack (creme/laranja/verde): Atacar (vira "Construir aqui" no modo construção), Coletar (segurar), as 2 habilidades da classe (com nome e apagadas enquanto recarregam), Construir/Sair, e os de contexto (Guardar, Pegar, Fabricar, Melhorar, Dormir) só quando servem. Pausa no canto de cima à esquerda.
- [x] Fileira de atalhos com palavras no alto à direita (Mochila, Vila, Pesquisa, Atributos, Monstros).
- [x] O dedo agora funciona nos painéis e botões desenhados no jogo (Vila, Pesquisa, Atributos, Bestiário, Cais, Feira, lista de construção...). Na derrota, só os dois botões respondem ao toque (não dá mais para começar um jogo novo por engano).

## Etapa 133 — Controles mobile só no celular, com a cara do jogo
- [x] Os controles de toque aparecem **só em celular e tablet** (pelo aparelho). Antes também apareciam num computador/notebook com tela de toque depois do primeiro toque.
- [x] Botões feitos com as **peças do SmallBurg UI pack** (fundo de 9 partes: creme, laranja para Atacar, verde para os de contexto, cinza enquanto a habilidade recarrega) e **ícones**: golpe (Atacar), magias (habilidades), machado (Coletar), casa (Construir), martelo (Fabricar), estrela (Melhorar), lua (Dormir), mochila (Pegar), check (Guardar).
- [x] No celular, as caixinhas de habilidade do canto de baixo saem da tela (já estão nos botões).
- [x] Corrigido: a regra de estilo do canvas do jogo esticava os ícones dos botões.

## Etapa 134 — X para fechar janelas e esquadrão na base
- [x] Todas as janelas (Mochila, Fabricação, Vila, Atributos, Pesquisas, Bestiário, Invocações, Ajuda, Cais, Feira) têm um **X laranja** no canto de cima à direita que fecha a janela — no mouse e no toque. Na troca de função da Vila, o X volta para a Vila.
- [x] **Ordem do esquadrão só perto da Base da Guarda, do Quartel ou da Enfermaria** da vila: aparece "M esquadrão: <ordem>" junto do "U melhorar" da construção; longe, o M avisa para ir até lá. No celular aparece o botão verde com escudo (como o Melhorar) mostrando a ordem atual; cada toque troca (Defender → Seguir → Patrulhar). O canto da tela continua mostrando a ordem atual, sem a tecla.

## Etapa 135 — Jogo ocupa a janela inteira
- [x] O jogo preenche a janela do navegador em qualquer formato (sem título, margens nem limite de largura). O lado menor continua com 640x360 e o outro cresce: em telas mais largas (ultrawide, celular deitado) ou mais altas (5:4, 4:3) **aparece mais do mapa**. Limites: até 21:9 e 4:3 (fora disso sobra uma faixa escura fina).
- [x] Relógio, vida, barra de itens, atalhos, chat e XP ficam presos às bordas; janelas, menus, pausa e avisos ficam centralizados, com todos os cliques e toques ajustados.
- [x] Celular: sem faixas laterais; a Pausa foi para a fileira de atalhos do alto (o botão fixo cobria o painel de status).
- Testado em 1920x1080, 2560x1080, 1280x1024, 1366x768 e iPhone deitado: menu, Vila, X, barra de itens, mochila e pausa por clique/toque.

## Etapa 136 — Controle (gamepad) revisado
- [x] Corrigido: o controle não funcionava no **menu inicial** (o jogo não lia o controle enquanto o menu estava aberto), então não dava para começar uma partida só com ele.
- [x] Analógico esquerdo **anda em qualquer ângulo** (antes eram 8 direções e inclinações pequenas eram ignoradas); em menus e janelas continua navegando como setas. RT corre.
- [x] B sai do modo construção (antes usava a habilidade). **Back abre a Vila** (LT + Back = ajuda) e **R3 abre o Bestiário** (no modo construção, troca o estilo) — antes não havia como abrir a Vila nem o Bestiário pelo controle.
- [x] Ajuda (F1 → Mouse e controle) e tutorial atualizados.
- Testado com um controle simulado: menu → criação → slot → jogo, andar, atacar, mochila, construir/trocar/sair, pausa, Vila, Bestiário.

## Etapa 138 — Dificuldade cresce com os jogadores do coop
- [x] Ligado o ajuste que já existia e nunca era usado: **+30% de inimigos por jogador além do primeiro** (2 jogadores = +30%, 4 = +90%), fora do limite da "força da vila". O teto de inimigos por wave (40) cresce junto.
- [x] **Chefes com +50% de vida por jogador extra** (4 jogadores = 2,5x a vida); o dano deles não muda.
- Exemplo (wave 20): 1 jogador 26 inimigos · 2 → 34 · 3 → 42 · 4 → 50. Rei Slime (wave 5): vida 30 · 45 · 60 · 75.
- Conta os jogadores conectados no começo de cada wave. O convidado recebe a vida dos chefes do anfitrião (barra certa para todos).
- Teste com 4 jogadores (1 anfitrião + 3 convidados): todos entram em ~0,5 s, todos se veem, mundo sincronizado, anfitrião ~0,4 ms por quadro, ~19 KB/s de envio do anfitrião e ~2,4 KB/s de cada convidado.

## Etapa 139 — Correções do modo mobile
- [x] **Construir não solta mais a habilidade 2**: o botão "Construir aqui" (e o Espaço no PC) confirmava a construção, o modo construção fechava e o mesmo Espaço disparava a habilidade. Agora o Espaço que constrói só constrói.
- [x] **Invocador no celular**: novo botão "Invocações" (com o nome da invocação escolhida) abre a lista para trocar — antes só pela tecla Q. Aparece só para o invocador com a arma de invocação.
- [x] **Rolagem arrastando o dedo** nas janelas (Vila, Fabricação, Bestiário, Invocações, Atributos, Feira, Cais, Pesquisas, Pausa, menu) e no histórico do chat. Com uma janela aberta, o toque vira clique ao soltar sem arrastar; arrastando, a lista rola.

## Etapa 140 — Efeitos visuais das habilidades
- [x] Sistema leve de efeitos (partículas, anéis, raios de energia, rastro do personagem e auras), só visual.
- [x] Guerreiro: **Escudo** = bolha dourada com hexágono girando e faíscas (e faíscas quando segura um golpe); **Investida** = rastro dourado, poeira e faíscas em quem é atingido.
- [x] Ladino: **Ataque rápido** = rastro verde ao andar, arcos verdes girando e vento subindo; **Esquiva** = fumaça e rastro azulado.
- [x] Arqueiro: **Chuva de flechas** = flechas com rastro dourado; **Tiro poderoso** = brasa na mão enquanto carregado, flecha de fogo e explosão laranja no acerto.
- [x] Mago: **Nova arcana** = onda roxa dupla com faíscas; **Barreira de mana** = bolha azul brilhando, com ondulação quando absorve dano.
- [x] Invocador: **Cura** = raios verdes até cada invocação e cruzes verdes subindo; **Fúria** = raios vermelhos, e enquanto dura cada invocação fica com chão vermelho pulsando, brilho e brasas subindo.
- [x] Botões de habilidade no celular brilham em laranja com o tempo restante enquanto a habilidade está ativa.
- Limite: no coop, cada um vê os efeitos da própria tela (os amigos ainda não veem as suas habilidades).

## Etapa 141 — Botões que faltavam no celular
- [x] Botões de contexto agora ficam num grupo que se organiza sozinho (acima da barra de itens, ao lado de Coletar/Atacar) e só aparecem perto de onde servem:
  **Cais** (abre as viagens), **Feira**, **Encomendar** (ferraria) e **Retirar N** (encomendas prontas), **Meta −10 / Meta +10** (Cozinha e outras produções), **Comer** (com fome e com comida), além dos que já existiam (Guardar, Pegar, Fabricar, Melhorar, Esquadrão, Dormir).
- [x] Modo construção: **Mover**, **Demolir** (toque 2x para confirmar) e **Estilo** (quando a estrutura tem estilos). Movendo: Atacar vira "Pôr aqui" e Construir vira "Cancelar". A faixa de teclas do PC não aparece no celular.
- [x] **Chat no coop**: botão "Chat" na fileira do alto abre o teclado do celular (antes o campo perdia o foco).
- [x] As teclas desenhadas perto das construções (ex.: "E Cais", "C encomendar") também podem ser tocadas mesmo na metade esquerda (o joystick não "engole" mais o toque).
- Auditoria das teclas do PC no celular: andar, atacar, coletar/reviver (E), habilidades, invocações, construir/mover/demolir/estilo, guardar/pegar/retirar, fabricar/encomendar, melhorar, esquadrão, cais, feira, metas, comer, dormir, mochila (soltar item pelo painel), Vila, Pesquisa, Atributos, Bestiário, Pausa (opções, ajuda, permissões) e chat — todas com botão. Ficaram só no teclado: F1 (a ajuda está na Pausa), O (som, nas Opções) e N (novo jogo, no menu).

## Etapa 142 — Chat vira um ícone que abre e fecha
- [x] O chat não fica mais como um quadro na tela: agora é um **ícone de balão** no canto de baixo à esquerda, com um **contador** de mensagens novas (vermelho quando chegou mensagem de jogador, cinza para avisos do jogo).
- [x] Tocar/clicar no ícone abre o painel com o histórico; tocar de novo (ou Esc) fecha. No coop, tocar no painel ("toque aqui para escrever") abre o teclado; no PC, Enter continua abrindo para escrever.
- [x] O botão "Chat" da fileira do alto do celular saiu (o ícone substitui). O joystick não pega o toque no ícone.

## Etapa 143 — Teclas das janelas tocáveis, troca de função completa e servidor mais leve
- [x] **Toda tecla desenhada dentro de uma janela agora funciona ao tocar/clicar** (ex.: "X expedição" no Cais, "X vender tudo" e "A D comprar" na Feira, "Enter trocar função", "Q profissão", "O ordem" e "Tab fechar" na Vila, "Enter fabricar", "A D tipo", "Q material" e "C fechar" na Fabricação, "Enter equipar" na Mochila, fechar no Bestiário e nas Pesquisas). Teclas duplas ("A D", "W S") valem pelo lado tocado.
- [x] Corrigido: em telas mais altas que 16:9 (monitor 4:3/5:4 e tela dividida) os cliques no Cais, na Feira, na Pausa e em outras janelas caíam no lugar errado (o desenho é centralizado, mas o clique usava a altura real da tela).
- [x] **Troca de função**: com o lugar cheio, cada ocupante aparece como uma opção ("troca com Fulano Nv X", "(★ dele)" se ele já estiver no lugar certo) — antes só aparecia o de menor nível. Vale também para o convidado do coop.
- [x] **Servidor**: repassa cada mensagem só para os jogadores da mesma sala (antes ia para todos os conectados, de todas as salas: ~9 KB/s de tráfego inútil por jogador para cada outra sala aberta); desconecta quem não consegue receber e acumularia mais de 2 MB na memória; um erro inesperado não derruba mais o servidor; log de conectados e memória a cada 10 min.
- Observação: no plano grátis do Render o servidor também "dorme" depois de ~15 min sem ninguém (o primeiro acesso demora para acordar) — isso não é queda.

## Etapa 144 — Ferreiro funde todos os minérios e avisa quando falta carvão
- [x] O ferreiro escolhia sempre o 1º minério da lista (cobre, depois alumínio...). Com cobre no depósito, o carvão acabava nas barras de cobre e prata/ferro nunca eram fundidos. Agora ele funde primeiro a barra que está **mais em falta** no depósito (empate: a mais valiosa), revezando entre todos. Barra que já chegou no limite do depósito não é fundida.
- [x] Cada barra gasta 1 minério + 1 carvão. Sem carvão ele parava em silêncio; agora aparece **"Sem carvão para fundir"** sobre o ferreiro e na aba Habitantes, e um aviso no chat (no máximo a cada 2 min, também para os convidados).
- Teste: 30 minérios de cobre, 10 de prata, 10 de ferro e 10 carvões → antes 10 barras de cobre e 0 de prata/ferro; agora 3 cobre, 3 prata, 4 ferro.

## Etapa 145 — Feira balanceada (melhorar passa a valer a pena)
- [x] **Cada nível da Feira**: vende +10% mais caro e compra -6% mais barato (Nv5: venda +40%, compra -24%) e aumenta o estoque.
- [x] **Catálogo de compra**: madeira, pedra, carvão, trigo, pão e viajante (preços ~2x o de venda; antes até 4x) e, **com a rota da ilha aberta**, minérios e barras de lá: Deserto (cobre, alumínio) Nv2, Floresta (prata, ferro) Nv3, Neve (ouro) Nv4, demais Nv5. O que pede nível maior aparece apagado com "Melhore a Feira para Nv X".
- [x] **Estoque diário** por item (renova todo dia; mais estoque nos níveis altos) e **X = comprar 10**.
- [x] Proteção: o preço de compra fica sempre acima do maior preço de venda possível (mesmo "em alta"), então comprar e revender nunca dá lucro.
- Exemplo (Nv3): barra de cobre 40 moedas (4 por dia), barra de prata/ferro 48 (2 por dia); venda do pão 14.

## Etapa 146 — Carvão rebalanceado, Mina com sentido, construções com cara própria e fim da bancada
- [x] **Carvão**: cada viagem do minerador da Cabana traz junto 1 carvão (+1 a cada 2 níveis da Cabana); a Mina da ilha também rende carvão extra. O ferreiro tem 12% de chance por nível da Ferraria de não gastar carvão. Simulação com 9 mineradores: sobra carvão (antes faltava) e saem ~66 barras.
- [x] **Mina** (construída numa ilha): os mineradores da ilha passam a tirar os minérios **daquela ilha** (55% +5% por nível da Mina) além do carvão; sem Mina, só pedra e um pouco de carvão.
- [x] **Visual novo** montado com os packs SmallBurg (`FONTES.estruturasNovas`): Lenhador (telhado verde e pilha de toras), Cabana do Minerador (telhado cinza, entrada de mina e lanterna), Enfermaria (botica com telhado florido), Padaria (loja com toldo listrado), Base da Guarda (telhado azul) e Quartel (telhado vermelho).
- [x] **Emblemas de volta** em todas as estruturas (placa com o desenho em cima da porta, em posição própria para cada desenho).
- [x] **Ferraria** virou uma oficina de telhado escuro com a **fornalha de pedra acesa, o fole e barras** ao lado, com o emblema do martelo (antes parecia uma banca de minérios).
- [x] **Bancada removida do mapa**: as ferramentas básicas (madeira, e as de pedra depois da pesquisa) se fabricam **em qualquer lugar** com **C** (ou o botão Fabricar no celular). Perto da Ferraria, o mesmo botão abre as encomendas.

## Etapa 147 — Ferraria de volta com forja, cabanas só com emblema e ícones novos de minério/barra
- [x] **Lenhador e Cabana do Minerador**: sem as toras e a entrada de mina ao lado (pareciam soltas no mapa); ficam só a cabana com o telhado colorido e o emblema.
- [x] **Ícones**: minérios usam as pedras de minério e barras usam os lingotes do pack da fornalha (carvão: os pedaços de carvão do mesmo pack).
- [x] **Ferraria** voltou a ser a banca de minérios, agora com a **forja de pedra e o fole** do lado direito. Parado, o ferreiro espera **na frente do balcão**, virado para quem chega; com trabalho (barra ou encomenda), sai e vai para a forja, que **acende com fogo animado** enquanto ele trabalha.

## Etapa 148 — Ícones de recursos revisados
- [x] Revisão de todos os ícones de recursos: **Milho** usava o desenho do trigo (no ícone e na plantação); agora usa a espiga e as fases de crescimento do milho do pack da fazenda.
- [x] **Peixe** usa o robalo do pack de pesca.
- [x] **Pão, Sopa, Torta, Ensopado e Banquete** redesenhados (filão com cortes, tigela com caldo e vapor, torta com treliça, panela com alças, prato com frango assado), pois os antigos pareciam caixas.

## Etapa 149 — Ícone da pedra e do carvão corrigidos
- [x] As pedrinhas do pack da fornalha (pedidas para a **Pedra**) tinham ido para o Carvão: agora a **Pedra** usa esse ícone e o **Carvão** voltou ao ícone que tinha antes.

## Etapa 150 — Ícone da madeira redesenhado
- [x] Nenhum pack tem ícone de madeira; a **Madeira** ganhou um desenho novo no estilo dos ícones atuais: duas toras empilhadas com casca sombreada, veios e anéis na ponta, com contorno escuro.

## Etapa 151 — Save mais robusto, ajustes no celular e Ferraria de saves antigos
- [x] **Save**: a conferência recusava o save inteiro se um soldado passasse de 200 de vida (Treino + nível) ou o jogador de 400. Limites afrouxados; o depósito é corrigido ao salvar (sem negativos nem acima do máximo); e o aviso de erro agora diz **qual parte** falhou.
- [x] **Celular**: rótulos longos nos botões de contexto encolhem para caber ("Encomendar" ficava cortado).
- [x] **Ferraria**: a dica "C encomendar" ficava em cima do nome da construção; agora fica acima dele (e acima da linha de melhorar).
- [x] **Saves antigos**: a Ferraria construída antes da forja é ajustada ao carregar (mantém a banca no lugar e, se encostar em outra construção, vai para o lado livre mais perto).
- Conferido no jogo: milho plantado com as fases do pack (diferente do trigo); botão Fabricar/Encomendar no celular.

## Etapa 152 — Ícones de minério de volta e troca de função mais fácil
- [x] **Minérios** voltaram ao ícone de antes; só as **barras** usam os lingotes do pack (o pedido era só para as barras).
- [x] **Trocar com quem está sem profissão**: na janela de função de um trabalhador aparecem os sem profissão ("Dar o lugar a ..."). O sem profissão entra no posto e o trabalhador fica sem função, morando na casa do outro.
- [x] **Quem perde o lugar** numa troca fica com a casa de quem entrou e continua disponível para outra função (antes podia ficar sem casa e a janela recusava com "Ele ainda não tem casa"). Sem casa também já é possível dar uma função (a estrutura vira a casa dele).
- [x] **Nível mantido**: ao mudar de função o habitante perdia o nível (voltava ao 1); agora o nível e a experiência acompanham.

## Etapa 153 — Vila lotada: limite de moradores sem casa
- [x] Quando **não há vaga em nenhuma casa** e já existem **3 moradores sem casa**, nenhum viajante chega. Aparece o aviso **"Não há mais espaço para moradores e visitantes: construa mais casas ou empregue quem está ocioso"** (uma vez por dia, também no chat, com quantos estão sem casa e sem profissão).
- [x] Avisos longos no meio da tela quebram em duas linhas em vez de sair da tela.

## Etapa 154 — Pacote de equilíbrio: pedra, malha de construção, cais, contratos, curandeiro, ilhas, atributos e conjuntos
- [x] **Pedra mais fácil**: toda viagem à Mina traz pedra extra (2 + nível da Mina), sempre mais que o carvão extra; nas colônias com Mina também.
- [x] **Malha quadriculada no modo construção**: grade de 8 px em volta da construção — verde onde dá para construir, vermelho onde a terra está ocupada; a base aparece célula por célula (verde serve, vermelho atrapalha). Quando o lugar não serve, o motivo aparece embaixo (árvore, pedra, fora da grama, encostada em outra construção...).
- [x] A construção segue o cursor pela tela toda (antes parava a 150 px do personagem) e as imagens podem ficar mais próximas (antes um telhado alto barrava construções vizinhas).
- [x] **Cais de Pesca**: basta a loja ficar na terra (pelo menos 70%) e o píer em boa parte sobre a água. Na malha, a água aparece azul e o que é tolerado fica amarelo.
- [x] **Colisões**: Cozinha, Enfermaria e Venda bloqueiam também as partes do desenho que ficavam de fora (barris, placa, loja do lado).
- [x] **Contratar por profissão na Feira**: Nv2 lenhador, minerador e agricultor; Nv3 guarda e cozinheiro; Nv4 arqueiro e ferreiro; Nv5 curandeiro. O contratado chega com uma aptidão daquela profissão e assume a primeira vaga dela. Um contrato de cada por dia; precisa de casa livre.
- [x] **Curandeiro**: vai bem mais longe atrás de quem está morrendo (menos de 40% de vida, com prioridade) e tem um ataque fraco para se defender (sem atrapalhar a cura).
- [x] **Últimas ilhas**: os habitantes recebem menos dano e batem mais forte nas criaturas da Neve, Pântano, Vulcão e Região Sombria; soldados têm um pouco de defesa.
- [x] **Ilha principal maior** e o cais da Ilha da Floresta virado para oeste (a "ponte" que aparecia ao sul da ilha principal era ele).
- [x] **Atributos que se sentem**: Vigor dá +15 de vida base por ponto (mago +12), Força/Pontaria/Golpe letal/Poder arcano +1 de dano base, Intelecto/Mente vasta +8 de mana base. Cada nível do jogador dá +3 de vida.
- [x] **Conjunto de armadura**: as 4 peças do mesmo material dão +15 de vida, +0,8 de dano e +1 de defesa por nível do minério (pedra: +30/+2/+2; ferro: +60/+3/+4). Aparece na mochila e na descrição das peças.
- Conferido em coop: contrato feito pelo convidado chega ao anfitrião e aparece nos dois; o convidado constrói o cais longe dele e ele aparece nos dois; simulação de coop de 90 s sem diferenças.

## Etapa 155 — Construir nas outras ilhas
- [x] **Causa**: o ponto do mouse no mundo só era recalculado quando o mouse se mexia. Depois de viajar para outra ilha (a câmera pula) ou andando com o teclado, a construção ficava presa no ponto antigo — às vezes ainda na ilha anterior — e o lugar dava inválido mesmo com o cursor sobre um espaço livre. Agora o ponto acompanha a câmera a cada quadro.
- [x] Conferido em todas as ilhas: Núcleo Avançado, cabanas, casas e Mina constroem com o mouse logo depois de chegar, sem mexer o mouse antes.
- [x] O motivo de "não pode aqui" foi para o painel de cima ("Aqui não: ..."), em vermelho (embaixo da construção ele sumia atrás da barra de teclas).
- [x] Malha com verde mais forte e linhas escuras: aparece também na neve, na areia do deserto e na Região Sombria.

## Etapa 156 — Ilhas só existem depois da viagem e ícones de profissão na Feira
- [x] **Ilhas sob demanda**: as ilhas fechadas não são mais desenhadas nem carregadas. No começo só existe a ilha principal (árvores, pedras, minérios e Mina das outras ilhas não ficam na memória). Na primeira viagem a ilha é criada (recursos, minérios, Mina pronta) e o desenho dela é feito na hora.
- [x] O mapa deixou de ser uma imagem gigante do mundo inteiro: o mar é uma textura repetida e cada ilha aberta tem a própria imagem, desenhada só quando aparece na tela.
- [x] Salvar e carregar: árvores, pedras, brotos e Minas de ilhas que ainda não foram abertas são descartadas do save antigo.
- [x] **Feira**: os contratos mostram o ícone de cada profissão (machado, picareta, trigo, escudo, pão, arco, martelo, cruz) em vez do ícone de pessoa.
- Conferido em coop: o convidado viaja para o Deserto e a ilha aparece criada nos dois (mesmos recursos); o anfitrião abre a Floresta e o convidado recebe a ilha desenhada, com árvores, pedras e Mina; simulação de coop de 90 s sem diferenças.

## Etapa 157 — Balanceamento geral (simulação de 16 dias)
Simulação de uma vila média (≈20 habitantes, colônia no Deserto, jogador parado) dia a dia, medindo depósito, fome, vida do núcleo e mortes.
- [x] **Guarnição da colônia morria sem parar** (22 mortes em 10 dias, todas fora das waves, no Deserto): as criaturas da ilha voltavam inteiras a cada 5 min e os guardas iam caçar sozinhos a até 420 px. Agora as criaturas voltam a cada 7 min e só 1/3 do grupo por vez, e o guarda da colônia com menos de 40% de vida volta para perto do Núcleo Avançado (só defende ali) até recuperar. Resultado: 2 mortes em 10 dias.
- [x] **Waves fáceis demais no meio do jogo**: com 4 guardas nível 1, sem Treino e sem o jogador, o núcleo não perdia vida até a wave 15. Os inimigos comuns ganham agora 5% de vida e 2,5% de dano por wave a partir da wave 5 (antes 3% e 1,5%). Sem melhorias, a vila começa a perder gente na wave 13–15; com Treino I–II, guarda nível 2 e quartel, segura a wave 16 sem dano no núcleo.
- [x] **Curandeiro** (que vai até os feridos no meio da luta) recebe 40% menos dano: as mortes deles caíram de 5 para 1 na simulação.
- Conferido e sem mudança: pedra não falta mais (a Mina traz pedra extra desde a Etapa 154), comida sobra quando a Fazenda sobe de nível, carvão acompanha a forja, o alumínio que sobra é usado nas encomendas do ferreiro.
- Conferido em coop: simulação de coop de 90 s com estados finais iguais nos dois; viagem às ilhas no coop (Etapa 156) continua certa.

## Etapa 158 — Cavernas pela Mina, ilha principal maior e ilhas fora da vista
- [x] **Cavernas para explorar**: cada ilha aberta tem uma caverna embaixo da Mina (gerada sempre igual, por autômato celular, com o visual de caverna do pack de Mina no tema da ilha). Para entrar, ande para cima na porta da Mina ("Entrar na caverna"); para sair, ande para cima na escada da entrada ("Subir para a Mina"). Dentro dela fica escuro, com luz só em volta do jogador.
- [x] A caverna tem veios de pedra, carvão e o minério da ilha (30 a 45 veios). Eles são minerados com E, como na superfície, e renascem com o tempo.
- [x] **Mineradores de verdade**: o minerador não fica mais "suspenso" dentro da Mina. Ele entra pela porta, desce na caverna, anda até um veio livre, minera (barra de progresso), sobe e leva a carga ao depósito. À noite ele sai da caverna e vai para casa. A Mina mostra "na caverna X/vagas".
- [x] **Ilha principal maior**: de 64×44 para 72×48 tiles (≈19% mais terra para construir), sem mudar o lugar do Núcleo. Saves antigos continuam funcionando.
- [x] **Ilhas fora da vista**: a câmera fica presa na ilha (ou caverna) onde o jogador está. As bordas mostram só o mar, e as outras ilhas aparecem apenas ao viajar até elas. Fica mais leve: só a região atual é desenhada, e ilhas e cavernas só são criadas na primeira visita.
- Conferido em coop: anfitrião e convidado veem os mesmos 30 veios na caverna da ilha inicial; o convidado entra na caverna e o anfitrião o vê lá dentro; o convidado minera um veio e ele some nos dois (29 → 28); depois de viajar ao Deserto, os dois veem a mesma caverna (44 veios). Simulação de coop de 90 s sem diferenças.

## Etapa 159 — Nome oficial "Hearthisle" e vitrine pública sem os assets pagos
- [x] **Novo nome**: o jogo passa a se chamar **Hearthisle** ("ilha-lar"), no título da página, na tela inicial (`NOME_JOGO`), no `package.json`, no LEIA-ME e no README. Antes de escolher, o nome foi pesquisado: não apareceu nenhum jogo com ele. Os saves não mudam (as chaves do navegador não dependem do nome).
- [x] **Assets protegidos**: as licenças dos packs Smallburg e Franuka proíbem redistribuir a arte. O repositório completo (com as imagens embutidas no `jogo.html` e em todo o histórico) continua **privado**.
- [x] **Vitrine pública**: `node ferramentas/gerar-vitrine.js <pasta>` cria a versão para o repositório público. As 487 imagens embutidas viram PNGs transparentes do mesmo tamanho, então o código fica inteiro e roda sem erro, mas sem nenhum pixel da arte original. Vão junto o README (com um aviso sobre a arte), as capturas de tela, a documentação e o servidor. Ela é publicada num repositório novo, sem o histórico antigo.
- [x] Pasta `undefined/` (capturas de tela de testes antigos, com a arte) removida do repositório e ignorada no `.gitignore`.
- Conferido: o jogo completo abre com o novo nome e roda sem erros; a vitrine abre e roda 60 s de jogo sem erros. Coop: nada mudou no código de rede (só o nome).

## Etapa 160 — Segurança do jogo online
Revisão de segurança do servidor e do coop antes de deixar o projeto público. O jogo já era seguro no lado do navegador: nada que chega pela rede vira HTML ou código, o chat e os nomes têm tamanho limitado e o anfitrião confere os números que recebe (dano, XP, itens). As falhas estavam no servidor:
- [x] **Ninguém se passa pelo anfitrião**: antes, qualquer pessoa na sala podia mandar mensagens com o id do anfitrião (por exemplo "o anfitrião saiu" ou um mundo falso). Agora cada conexão fica com o primeiro id que usar; mensagens com outro id são descartadas. Se a internet do jogador cair e voltar, o mesmo endereço retoma o id sem avisar "saiu".
- [x] **Mensagens sem sala não vão para todo mundo** (antes eram repassadas para todos os conectados, de todas as salas).
- [x] **Não dá para "chutar" códigos de sala**: trocar de sala só a cada 3 s, e no máximo 16 conexões por endereço (300 no total).
- [x] **Ninguém derruba o servidor**: limite de 1 MB por mensagem (somando os pedaços), 400 mensagens e 4 MB por segundo por conexão; quem passa disso é desconectado. Só aceita JSON válido e mensagens no padrão do navegador.
- [x] **Só a página do jogo conecta**: outro site não consegue usar o servidor (conferência do Origin).
- [x] **Cabeçalhos de segurança na página**: a página só conversa com o próprio servidor e não carrega scripts de fora (CSP), além de `nosniff`, `no-referrer` e câmera, microfone e localização bloqueados. Só GET/HEAD; erros não mostram detalhes internos.
- [x] Conferido que não há senhas, chaves ou e-mails pessoais nos arquivos, e que os commits usam endereços "noreply".
- [x] `ferramentas/teste-seguranca.js`: 13 ataques simulados. O servidor antigo falhava em 8 deles; o novo passa em todos.
- Conferido em coop: simulação de coop de 90 s sem diferenças, cavernas, viagem às ilhas, construção do convidado, saída de jogadores e permissões continuam funcionando; o jogo roda sem nenhum bloqueio da CSP.
