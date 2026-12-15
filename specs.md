# Especificações Visuais e de Motion Design — Vídeos de Referência (`specs.md`)

Análise técnica, frame a frame, dos 4 vídeos salvos na pasta [`referência/`](./referência/), cobrindo **movimentos, easing, física, paletas de cores (HEX extraídos), detalhes artísticos, construção de backgrounds, tipografia cinética e estilo de legendas**.

---

## 1. Visão Geral Comparativa (Os 4 Arquétipos)

| # | Arquivo | Origem / Tema | Resolução / FPS / Duração | Cortes (`scdet`) / Cadência | Arquétipo Estético |
|---|---|---|---|---|---|
| **01** | [`ref_01_pin_3RygJhvpp.mp4`](./referência/ref_01_pin_3RygJhvpp.mp4) | Pinterest (`685462005826411843`) — *"Success is made by action..."* (`@burzaev_studio`) | `720×1280` (9:16) · `30 fps` · `11.03s` (330 frames) | 1 corte seco grande (`7.17s`), restante em transições contínuas · `~19.6 fps` efetivos de movimento | **Dark Neon Editorial / UI Meta-Framing & Aberração Cromática** |
| **02** | [`ref_02_pin_4cxF9RXRQ.mp4`](./referência/ref_02_pin_4cxF9RXRQ.mp4) | Pinterest (`192106740353284838`) — *"Helping Brands Move Forward"* (Backtest SPY / Trading) | `720×1280` (9:16) · `29.97 fps` · `47.49s` (1422 frames) | 2 grandes quebras de cena + transições suaves em dark void · `~14.9 fps` efetivos | **Cyber-FinTech Dark HUD / Glassmorphism 3D & Data Viz** |
| **03** | [`ref_03_pin_2iwAV4jji.mp4`](./referência/ref_03_pin_2iwAV4jji.mp4) | Pinterest (`933230354041679411`) — *"Motion inspiration - Moolah"* (App financeiro) | `720×1280` (9:16) · `30 fps` · `15.87s` (474 frames) | **30 cortes rápidos** (média `0.52s`, rajadas de `0.16s–0.20s` / 5–6 frames) · `~23.0 fps` efetivos | **Pop-Swiss / Neo-Brutalist Color-Blocking & 3D Mockup** |
| **04** | [`ref_04_ig_DgtBvK7Rdzt.mp4`](./referência/ref_04_ig_DgtBvK7Rdzt.mp4) | Instagram Reel (`DgtBvK7Rdzt`) — `@nikolassasso` (*"Se eu tivesse uma pizzaria..."*) | `1080×1920` (9:16) · `30 fps` · `60.40s` (1811 frames) | 1 corte duro principal (`51.03s`), restante em morphs/zooms contínuos · `~16.5 fps` efetivos | **Palco 3D Arquitetônico Escuro + UI Interativa Split-Screen + Legenda Dinâmica PT-BR** |

---

## 2. Vídeo 01 — `ref_01_pin_3RygJhvpp.mp4` (Dark Neon Editorial + Meta-UI)

### 2.1 Análise Frame a Frame (Timeline)
- **`00:00.00 – 00:00.90` (Abertura Cursor + Seleção)**:
  - Palavra `succes` centralizada em sans-serif bold enquanto um **cursor de mouse preto com borda branca** arrasta uma caixa de seleção roxa brilhante (`#8B0FB1` com halo `#FEE1FE`) da esquerda para a direita.
  - Um disco escuro 3D ocupa o canto inferior esquerdo em primeiro plano com sombra suave projetada, criando sensação de profundidade de câmera.
  - Logo abaixo, `is made by` surge em itálico fino, passando de desfocado (*Gaussian blur*) para nítido.
- **`00:00.90 – 00:01.95` (Câmera Sweep + Cérebros 3D)**:
  - O disco inferior esquerdo gira/desce em arco para fora do quadro enquanto o texto `action` em **itálico bold roxo neon** entra centralizado com leve compressão horizontal elástica.
  - No entorno, objetos 3D (cérebros roxos foscos atravessados por raios luminosos) flutuam em **paralaxe com bokeh** (desfoque de lente nas bordas).
- **`00:01.95 – 00:04.40` (Wipe Vertical + Relógio de Bolso)**:
  - Uma barra/cortina vertical escura com brilho violeta varre a tela (`00:02.00`), revelando fundo preto absoluto (`#010101`).
  - À esquerda, um **relógio de bolso mecânico vintage** (engrenagens internas visíveis, ponteiros girando rapidamente) surge com forte **aberração cromática RGB** nas bordas metálicas.
  - À direita, a frase é construída em blocos sincronizados à narração: `not by waiting / for the` (branco itálico fino) → `perfect` (bold itálico sobre uma faixa neon roxo-magenta luminosa) → `day` (branco itálico menor abaixo).
- **`00:04.40 – 00:07.16` (Meta-Zoom Out — Post do Instagram)**:
  - A composição inteira do relógio + texto **afasta-se em zoom-out** e encaixa-se dentro de um card claro cinza-prateado simulando um **post do Instagram** (`burzaev_studio`, ícones `♡ 6 💬 0 ✈ 0`).
  - A legenda inferior `Burzaev_studio there will always be another reason` é digitada progressivamente em sincronia com a voz.
  - O card inteiro sofre leve **inclinação 3D contínua** (`rotateX / rotateY`) e recebe **vinheta pesada + scanlines horizontais sutis**, simulando uma tela física filmada em ângulo.
- **`00:07.17 – 00:09.85` (Corte Seco — Calendário 3D em Tilt-Shift)**:
  - Corte duro (`score=22.9`) para uma grade de calendário minimalista em preto absoluto (`#010101`), inclinada em perspectiva 3D com **desfoque tilt-shift** no topo e na base.
  - Cabeçalho fixo: `You don't start tomorrow`.
  - A grade desliza aceleradamente pela diagonal enquanto um **círculo vermelho neon (`#E31D22`)** marca datas sucessivas em ritmo percussivo (`3 → 5 → 9 → 13 → 18 → 24 → 29`), sincronizado com *ticks* sonoros.
  - Em `00:09.60`, após o dia `31`, o círculo muda subitamente para **verde esmeralda brilhante** escrito `now`.
- **`00:09.85 – 00:11.03` (Rack-Focus + Clímax Tipográfico)**:
  - O calendário desfoca profundamente ao fundo (*rack focus*) e o texto empilhado entra no primeiro plano em 3 batidas secas: `you` → `start` → `now` (com `now` em roxo neon `#8B0FB1` e forte **aberração cromática RGB** em `you start`).

### 2.2 Movimentos e Física
- **Curvas de Easing**: Entradas com desaceleração agressiva (`cubic-bezier(0.16, 1, 0.3, 1)` / GSAP `power4.out`) combinadas com câmera nunca 100% estática (micro-deriva contínua de rotação 3D e escala).
- **Truque de Profundidade**: Uso constante de **Rack Focus** (desfocar o plano de fundo quando um novo elemento tipográfico assume protagonismo) e **Parallax de primeiro plano** (disco circular escuro e cérebros 3D com blur de lente).
- **Sincronia de Áudio**: Cada destaque do calendário e cada palavra final coincide com batidas graves e cliques mecânicos.

### 2.3 Paleta de Cores (HEX Extraídos)
- **Fundos**: `#010101` (preto puro — ~42% dos pixels), `#14002D` (roxo abissal — ~3.8%), `#2F1C31` (ameixa escuro).
- **Card Instagram (Meta-UI)**: `#A09F9F` / `#BFBFBF` / `#DFDEDF` (cinzas dessaturados sob vinheta pesada, nunca branco estourado).
- **Acentos Neon**: `#8B0FB1` (violeta elétrico principal), `#A13FC0` / `#F071F2` (rosa-magenta de glow/bloom), `#FEE1FE` (brilho especular central), `#E31D22` / `#B21112` (vermelho alerta do calendário), verde neon no `now`.

### 2.4 Detalhes Artísticos e Backgrounds
- **Aberração Cromática RGB (RGB Split)**: Aplicada de forma marcante nas bordas do relógio, nos textos principais (`not by waiting`, `perfect`, `you start`) e durante picos de movimento, separando canais ciano/vermelho/amarelo em `2–4px`.
- **Bloom / Halation**: Todo texto ou seleção roxa/vermelha emite halo luminoso suave sobre o preto.
- **Textura de Tela**: Scanlines horizontais discretas + granulação leve sobre o mockup do Instagram (`04.5s–07.1s`), quebrando o aspecto "digital limpo demais".

### 2.5 Estilo de Legendas / Tipografia Cinética
- **Não há legenda tradicional separada**: a **própria tipografia cinética central** é a narração visual.
- **Família**: Sans-serif grotesca moderna (estilo *Helvetica Neue / Inter / SF Pro*), alternando **Bold** e **Regular/Light Italic** na mesma frase para criar contraste editorial.
- **Hierarquia**: Palavras-chave ganham bloco de destaque neon (`succes`, `perfect`) ou cor neon isolada (`action`, `now`).

---

## 3. Vídeo 02 — `ref_02_pin_4cxF9RXRQ.mp4` (Cyber-FinTech Dark HUD & Glassmorphism)

### 3.1 Análise Frame a Frame (Timeline)
- **`00:00.00 – 00:03.90` (Personagem Fresnel 3D + Cards Flutuantes)**:
  - Silhueta humanoide minimalista 3D iluminada por **luz de recorte (Fresnel/Rim Light)** azul-cobalto brilhante (`#01409F` → `#9EBEE1`), com dois pontos brancos luminosos como olhos, sentada diante de um notebook preto sobre mesa reflexiva.
  - Ao fundo, gráfico de candlesticks azul tênue inclinado em diagonal.
  - Três mini-cards translúcidos com padrões de candlesticks (verde/vermelho) surgem flutuando ao redor da cabeça com leve oscilação vertical. Em `00:02.60`, o texto `SPY` surge iluminado na tampa do notebook.
- **`00:04.00 – 00:07.10` (Livro 3D de Acrílico Neon + Pill Liquid-Glass)**:
  - Transição para um livro 3D isométrico com capa translúcida/vidro azul neon e espiral lateral (`1. HAVE A PLAN`, `2. REVIEW AND IMPROVE`).
  - A capa abre fisicamente e as páginas folheiam em sequência contínua exibindo gráficos técnicos.
  - No centro, um **badge em pílula estilo "Liquid Glass"** (vidro fosco com refração especular azul/branca na borda) exibe **`Pattern #1`**.
- **`00:07.11 – 00:11.00` (Anatomia do Candlestick + Rack-Focus)**:
  - Corte para palco preto (`#000001`) com **grid geométrico triangular/isométrico azul escuro** nos cantos superior esquerdo e inferior direito.
  - Dois candlesticks vetoriais grandes com contorno luminoso fino e glow interno/externo (verde `#00D055` e vermelho `#E01E26`).
  - Rótulo `Bearish engulfing` entra com **revelação por desfoque horizontal (blur-wipe da esquerda para a direita)**.
  - Em `00:09.80`, os candlesticks e o rótulo desfocam rapidamente ao fundo enquanto **`Books say sell`** (branco bold com glow suave) entra em primeiro plano em foco perfeito.
- **`00:11.10 – 00:18.50` (Card de Gráfico SPY + 3 Cards KPI em Escada)**:
  - Um card escuro retangular com bordas arredondadas contendo gráfico real do SPY entra em **inclinação 3D** (`rotateY` + `scale`) e se estabiliza no centro. O canto superior direito do gráfico possui um **vazamento de luz volumétrica azul-ciano (`#2E92AC`)**.
  - Abaixo do gráfico, 3 cards quadrados com borda neon acendem sequencialmente da esquerda para a direita (cada um com desfoque → nitidez + pulso de brilho na borda):
    - `296 trades` (borda azul royal) → `71% win rate` (borda azul-ciano) → `Profit factor 2.5` (borda ciano-esmeralda).
- **`00:18.50 – 00:22.80` (Onda de Fumaça + Curva de Equity Animada)**:
  - Uma **explosão circular de fumaça volumétrica azul-branca** irrompe no centro (`00:18.50`), substituindo o gráfico SPY pelo card **`Portfolio Equity = 455,155.6`**.
  - A linha azul neon do gráfico de patrimônio é **desenhada progressivamente da esquerda para a direita** (com preenchimento gradiente vertical abaixo da curva).
  - Ao completar o desenho (`00:20.60`), **feixes de luz especular (light streaks)** percorrem as bordas superior e inferior do card.
- **`00:23.00 – 00:41.80` (Sistema Modular — `Pattern #2` e `Pattern #3`)**:
  - Repete rigorosamente a mesma gramática visual em estrutura modular (retendo atenção pela previsibilidade visual):
    - `00:23.00`: Pill Liquid-Glass `Pattern #2` → Candlesticks + `Outside Down reversal` → Gráfico SPY + pills horizontais `112 trades` / `78% win rate` → Curva Equity (`206916.3`) + `Profit factor 2.6`.
    - `00:32.00`: Pill Liquid-Glass `Pattern #3` → Candlesticks + `Bullish Harami` → Gráfico SPY + pills `306 trades` / `76% win rate` → Curva Equity (`258524.5`) + `Profit factor 1.65`.
- **`00:42.00 – 00:47.49` (Outro 3D Alvo + Dardos + CTA)**:
  - Cenário 3D dark azul-roxo com feixes verticais neon violeta e esferas de bokeh no topo esquerdo.
  - Um dardo azul metálico crava no centro luminoso do alvo, disparando **onda de choque de fumaça azul-branca** (`00:42.67`).
  - Tipografia condensada alinhada à esquerda entra linha por linha com **desfoque direcional → nitidez**: `NEW` / `BACKTESTED` / `TRADING` / `STRATEGIES` (branco) / `EVERY DAY` (azul elétrico).
  - Um segundo dardo vermelho crava no alvo (`00:44.00`); corte para `CLICK LINK` / `IN BIO` centralizado em caixa alta gigante com entrada blur-to-sharp.

### 3.2 Movimentos e Física
- **Assinatura de Movimento**: *Blur-to-Sharp Reveal* (quase todos os textos, KPIs e cards surgem desfocados `blur(12–20px)` + `opacity: 0` e "focalizam" rapidamente em `0.25–0.35s` com `power3.out`).
- **3D Sutil em Cards 2D**: Os gráficos nunca aparecem chapados; entram com leve rotação em `perspective(1000px)` (`rotateY: ±15° → 0°`) e câmera com respiro lento constante.
- **VFX Orgânico sobre UI Digital**: Anéis de fumaça/choque volumétrico (`00:18.5s` e `00:42.6s`) quebram a frieza dos gráficos e pontuam clímax narrativos.

### 3.3 Paleta de Cores (HEX Extraídos)
- **Void & Superfícies**: `#000001` (preto absoluto — ~56.4%), `#0E1C31` (azul-marinho card), `#1D2F4F` (grid/borda sutil).
- **Azuis Neon & Vidro**: `#01409F` (azul cobalto primário), `#0F015F` / `#1E028E` (índigo profundo do outro), `#136E91` / `#2E92AC` (ciano volumétrico dos gráficos e cards KPI), `#9EBEE1` / `#80A2CD` (luz especular/fumaça).
- **Acentos Funcionais**: `#FDFDFE` (branco puro tipográfico), verde candlestick (`#00D055`), vermelho candlestick (`#E01E26`), roxo-violeta de bokeh no outro (`#A271DC`).

### 3.4 Detalhes Artísticos e Backgrounds
- **Background Assinatura**: Preto puro com **malha geométrica isométrica (cubos/triângulos em linhas finas de `1px` em `#1D2F4F`)** mascarada por gradiente radial apenas nos cantos superior esquerdo e inferior direito — deixa o centro 100% limpo para leitura de dados.
- **Liquid Glass & Specular Borders**: Badges e cards possuem fundo quase preto translúcido + borda `1px` com **ponto de luz móvel** (reflexo especular branco-azulado nos cantos) + `box-shadow` difuso da cor do card.

### 3.5 Estilo de Legendas / Tipografia
- **Sem legendas corridas de fala**: o vídeo usa **títulos de dados e punchlines curtas** (2–4 palavras) no lugar de legendas literais.
- **Fontes**: Sans-serif geométrica limpa (estilo *Poppins / Montserrat / Plus Jakarta Sans* Bold) nos cards/rótulos e **Sans Condensada ExtraBold** (estilo *Bebas Neue / Anton / Impact* clean) no CTA final (`NEW BACKTESTED TRADING STRATEGIES EVERY DAY` / `CLICK LINK IN BIO`).

---

## 4. Vídeo 03 — `ref_03_pin_2iwAV4jji.mp4` (*Moolah* — Pop-Swiss & Color-Blocking Rápido)

### 4.1 Análise Frame a Frame (Timeline)
- **`00:00.00 – 00:00.60` (Teaser Escuro)**: Tela `#111111` minimalista, `Introducing` centralizado em branco bold geométrico com leve impulso elástico vertical e micro-flash rosa.
- **`00:00.60 – 00:01.17` (Logo Pop)**: Corte duro para branco puro `#FDFDFD`. Logo `Moolah` em tipografia display vermelha-alaranjada (`#E6380A`) levemente curvada em arco + cofrinho porquinho geométrico rosa (`#FF99C2`) recebendo uma moeda dourada.
- **`00:01.17 – 00:01.90` (Mockup 3D + Notificação em Z-Space)**: Corte para fundo rosa chiclete (`#FF99C2`). iPhone 3D realista entra pela direita rotacionando no eixo Y, exibindo ilustração Bauhaus colorida. A notificação `Moolah — You just hit your savings goal!` **salta para fora da tela do celular em profundidade 3D**, projetando sombra suave sobre a tela.
- **`00:01.90 – 00:03.00` (Odometer de Saldo + Inversão de Fundo)**: Fundo branco `#FDFDFD`. O card preto `Your Balance` se desprende do app inclinado em `-6°` enquanto o valor **gira rapidamente em odômetro** (`£0.00 → £4,839.33 → £5,160.17 → £5,438.21`). Em `00:02.77`, o fundo inverte bruscamente para `#111111` enquanto o iPhone reduz de escala no centro.
- **`00:03.00 – 00:03.50` (Respiro Gráfico Minimalista)**: Corte seco para fundo branco puro com apenas o ícone flat de sacolas de compras (azul, amarelo, laranja) + estrelinha preta e losango verde flutuando no centro.
- **`00:03.50 – 00:04.70` (Close 3D de Budgeting)**: iPhone em close-up inclinado em perspectiva 3D sobre branco, destacando os 3 cards de orçamento (`Holiday Savings £632.59`, `Night Out Budget £85.12`, `Your Subscriptions £49.95/mo`) com ilustrações vetoriais geométricas vivas.
- **`00:04.70 – 00:06.33` (Sequência Strobe Color-Block #1 — `"Your new money app"`)**:
  - Título gigante alinhado à esquerda/topo (`Your new money app`) fixa-se na tela enquanto **cada batida de `0.40s` (12 frames)** troca simultaneamente a cor sólida de fundo, a cor do texto e a tela dentro do iPhone:
    1. Azul Cobalto (`#014DD6`) + texto branco/rosa → tela *Sign up*
    2. Rosa Chiclete (`#FF99C2`) + texto branco → tela *What's your main goal?*
    3. Amarelo Girassol (`#FFD731`) + texto preto (`#111111`) → tela *How much guidance?*
    4. Verde Esmeralda (`#00A94B`) + texto branco → tela *Awards* (dark mode)
- **`00:06.33 – 00:08.30` (Cards 3D Extrudados → Encaixe no App)**:
  - Sobre branco, 3 cards coloridos com extrusão 3D sutil (`Slow & Steady` amarelo, `Balanced` vermelho, `Thrill Seeker` azul) flutuam em leque inclinado com sombra longa suave no chão.
  - Encaixam-se dentro do iPhone (`Starter packs`), com fundo alternando Rosa → Branco. Depois, o card azul `Thrill Seeker` salta novamente para fora da moldura do iPhone e aterrissa na tela `Invest (£100.00)`.
- **`00:08.30 – 00:09.45` (Sequência Strobe Color-Block #2 — `"Invest effortlessly"`)**:
  - Mesma técnica de troca rítmica de fundo sólido (Azul → Rosa → Amarelo) com o iPhone girando suavemente no eixo Y.
- **`00:09.45 – 00:11.00` (Física 2D de Gravidade — Pílulas de Interesses)**:
  - Pílulas coloridas (`Spending`, `Going Out`, `Saving`, `Beauty`, `Education`, `Gaming`) caem e giram sobre fundo branco e, em corte contínuo (`00:10.00`), **despencam sob gravidade simulada (rigid-body physics)** para dentro de um iPhone dark-mode (`What are your interests?`), quicando e se empilhando organicamente em ângulos variados no rodapé da tela!
- **`00:11.00 – 00:12.63` (Sequência Strobe Color-Block #3 — `"Tailored to you"`)**:
  - Título escalonado (`Tailored` à esquerda / `to you` à direita). Troca de fundos e telas acelera dramaticamente para **cortes de `0.17s` (5 frames)** (`11.63s → 11.80s → 11.97s → 12.13s → 12.30s → 12.47s → 12.63s`) em ritmo frenético de clímax musical!
- **`00:12.63 – 00:15.87` (End-Card Vermelho-Laranja)**:
  - Corte seco para tela cheia em `#E6380A` com o porquinho rosa + `Moolah / Money on easy mode.` centralizados em branco, segurando limpo por ~3s até um leve *scale-down* final no último frame.

### 4.2 Movimentos e Física
- **Cortes Hard-Cut no Beat**: Praticamente **zero fades** — a energia vem de **cortes secos exatos no tempo da música** (30 cortes em 15.8s) combinados com **continuidade de posição** (o iPhone permanece na mesma área central enquanto o fundo e o conteúdo trocam instantaneamente).
- **Pop-Out em Z-Space**: Elementos de interface (notificações, saldo, cards de portfólio) rompem os limites da borda do iPhone, criando impacto tridimensional instantâneo.
- **Física 2D Realista**: Queda e colisão de pílulas com rotação livre (simulando Matter.js / Newton no After Effects).
- **Overshoot Elástico**: Entradas de texto e cards usam curvas com leve rebote (`back.out(1.4)` / spring rápido).

### 4.3 Paleta de Cores (HEX Extraídos)
Sistema cromático **Pop-Swiss / Bauhaus** de altíssima saturação e contraste:
- **Base Neutra**: `#FDFDFD` (branco puro — ~32.9%), `#111111` (preto carvão — ~6.2%).
- **5 Cores de Marca em Bloco Sólido**:
  - `#E6380A` — Vermelho-Laranja Vermilion (~22.2% — cor assinatura/end-card)
  - `#FF99C2` — Rosa Chiclete (~8.1%)
  - `#014DD6` — Azul Cobalto Real (~6.2%)
  - `#FFD731` — Amarelo Girassol (~3.8%)
  - `#00A94B` — Verde Esmeralda (~3.1%)

### 4.4 Detalhes Artísticos e Backgrounds
- **Backgrounds 100% Chapados (Flat Color-Blocking)**: Sem gradientes, sem texturas, sem partículas — a sofisticação vem da **proporção de cor**, da alternância agressiva de luminosidade (claro/escuro/vibrante) e do contraste entre fundos flat 2D e o **mockup 3D fotorrealista do smartphone** com reflexos metálicos no aro.
- **Ilustrações Internas**: Estilo geométrico modular (formas puras: círculos, arcos, retângulos, estrelinhas de 4 pontas) usando exatamente a mesma paleta de 5 cores.

### 4.5 Estilo de Legendas / Tipografia
- **Sem legendas de fala** (vídeo puramente musical/promocional).
- **Manchetes de Impacto (2–4 palavras)**: Neo-grotesca moderna de peso **Bold/Heavy** (estilo *Plus Jakarta Sans / Inter / TT Norms / Neue Haas Grotesk*), tracking bem fechado (`-0.03em` a `-0.04em`), line-height colado (`0.95–1.05`).
- **Composição Tipográfica**: Texto encosta ou vaza levemente próximo às bordas laterais, sempre atrás ou imediatamente acima do topo do iPhone, alternando branco sobre cores escuras/saturadas e `#111111` sobre amarelo.

---

## 5. Vídeo 04 — `ref_04_ig_DgtBvK7Rdzt.mp4` (`@nikolassasso` — Storytelling 3D + UI Split + Legenda PT-BR)

### 5.1 Análise Frame a Frame (Timeline)
- **`00:00.00 – 00:15.50` (Ato 1 — Gancho no Palco 3D da Pizzaria + Etiquetas Penduradas)**:
  - **Cenário Base**: Palco arquitetônico escuro (`#010412` → `#0D143E`) com **arco luminoso branco-neon**, interior azul-marinho com **grade sutil**, **piso xadrez escuro altamente reflexivo** (reflete em tempo real o pedestal e objetos), relógio analógico branco na parede direita e campainha/balcão azul na esquerda.
  - No centro, um **pedestal metálico cromado** sustenta uma **pizza 3D estilizada azul-lavanda/branca** que oscila suavemente.
  - **`00:03.20`**: Uma **etiqueta de preço branca em 3D** (`TAXA DO APP — 27%` + código de barras) cai presa a um fio fino vertical do topo da tela, balançando com **física de pêndulo amortecido**.
  - **`00:06.00`**: Um risco diagonal vermelho vivo corta o `27%` exatamente quando a narração diz *"nunca mais pagar um centavo"*.
  - **`00:11.00`**: Etiquetas `PASSO 1`, `PASSO 2` e `PASSO 3` descem em cordas alternadas enquanto a etiqueta `27%` se solta e cai para fora do quadro no canto inferior direito!
- **`00:15.50 – 00:16.40` (Morph 3D — Pizza → Caixa com QR Code)**:
  - A câmera aproxima-se e o disco da pizza sobre o pedestal gira/transforma-se em uma **caixa de pizza 3D azul-cobalto** exibindo o QR Code impresso (`PEÇA DIRETO e ganhe a borda recheada — WhatsApp da Pizzaria`).
- **`00:16.50 – 00:23.80` (Ato 2 — UI Split-Screen: WhatsApp + App de Gestão)**:
  - Transição contínua para tela dividida em **2 painéis glassmórficos escuros** (`1px solid #3C436F`, cantos arredondados):
    - **Painel Superior (`• CELULAR DO CLIENTE • LEU O QR`)**: Interface realista de WhatsApp dark-mode (`Pizzaria do Beto • online / digitando...`), bolha de digitação animada (`•••`), mensagens entrando em sincronia com a narração (`Oi! Vim pelo QR da caixa 🍕` → resposta automática da borda recheada → `Já salvei seu contato`).
    - **Painel Inferior (`• MEU APP • DE ONDE VEM O PEDIDO`)**: Tabela de métricas reativa onde as linhas deslizam de cima para baixo conforme o cliente interage: `1º Pedido pelo iFood | taxa 27%` (badge azul) → `2º Pedido no meu WhatsApp | taxa 0` (badge verde esmeralda `#1D9B53`) → `3º Pedido no meu WhatsApp | taxa 0`.
- **`00:24.00 – 00:25.60` (Ponte Passo 2 — Morph 3D Celular)**:
  - Retorno breve ao palco 3D com etiqueta `PASSO 2` pendurada; o pedestal rotaciona e revela um **smartphone 3D de borda cromada** que gira e expande para a próxima tela de UI.
- **`00:25.70 – 00:30.50` (UI Split-Screen — IA Atendendo 24h)**:
  - Painel superior (`• WHATSAPP DA PIZZARIA • IA ATENDENDO`) com badge flutuante neon **`IA • 24h`** à direita do celular. A IA responde dúvidas (`A portuguesa tem cebola?` → `Tem, mas eu tiro pra você 😉` → `Pedido feito ✓ Chega em 35 min`).
  - No instante em que o pedido fecha, o painel inferior (`• MEU APP • PEDIDOS`) desliza uma nova linha iluminada: `#231 Portuguesa sem cebola | ✓ fechado` (verde `#1D9B53`).
- **`00:30.80 – 00:34.80` (Ato 3 — Domo Geodésico Wireframe + 50 Pedidos)**:
  - Plano aberto arquitetônico: a pizzaria aparece dentro de um **domo geodésico wireframe 3D azul/branco** com linhas finas de moldura e badge `SEX 21:00`.
  - **Bonecos/manequins 3D brancos foscos** caminham em loop fluido pela esquerda e direita cruzando o piso reflexivo (com reflexo espelhado dos passos no chão!).
  - Partículas de texto `+1 PEDIDO` sobem translúcidas, um **contador gigante azul-lavanda** dispara até **`50`** (`PEDIDOS AO MESMO TEMPO`) na base e um badge azul brilhante **`✓ NINGUÉM ESPERA`** acende acima do domo.
- **`00:35.00 – 00:37.80` (Ponte Passo 3 — Memória da IA)**:
  - Retorno ao palco 3D com etiqueta `PASSO 3`. Acima do pedestal, 3 pílulas empilhadas com borda luminosa azul-branca surgem em cascata: `RAFAEL • CALABRESA + CATUPIRY`, `ANA • MARGUERITA`, `LÉO • PORTUGUESA`.
- **`00:38.00 – 00:46.80` (UI Split-Screen — Recompra Automática na Sexta 18:00)**:
  - Painel superior (`• CELULAR DO RAFAEL • SEXTA, 18:00`): Tela de bloqueio (`sexta-feira, 18 de dezembro / 18:00`). Surge notificação push branca: `Calabresa com borda de catupiry de novo, Rafael? 🍕` com botão azul `Sim` que é pressionado e se transforma em verde **`✓ Pedido feito`**.
  - Painel inferior (`• MEU APP • PEDIDO DIRETO`): Aparece a linha `Rafael • calabresa + catupiry | R$ 54`, seguida por `Taxa do iFood neste pedido` cujo badge azul `27%` faz transição ao vivo para verde **`R$ 0,00`**!
- **`00:47.00 – 00:57.40` (Clímax Filosófico — Retorno aos 2 Cenários 3D)**:
  - Alterna entre o palco da pizza com a etiqueta `27%` riscada (`00:47–00:50.5`) e o domo geodésico com cliente caminhando para dentro e disparando `+1 PEDIDO` (`00:50.8–00:54.8`), fechando no palco principal com o relógio girando os ponteiros (`00:55–00:57.4`).
- **`00:57.50 – 01:00.40` (Outro CTA Espacial)**:
  - Fundo escuro `#010412` com campo de partículas quadradas azuis flutuando suavemente. Texto central limpo: `Comenta` / **`PIZZA`** (gigante branco bold) / `e eu te mando o passo a passo` + pílula escura com avatar circular e `@nikolassasso`.

### 5.2 Movimentos e Física
- **Física de Pêndulo Realista**: As etiquetas penduradas (`27%`, `1`, `2`, `3`) não entram estáticas — descem verticalmente com oscilação pendular (`rotationZ` amortecido) e balançam levemente antes de parar.
- **Transições por Objeto-Ponte (3D Morph / Zoom)**: Em vez de cortes secos bruscos, usa objetos 3D centrais (pedestal → caixa QR → tela UI; pedestal → smartphone girando → tela UI) para manter o olhar sempre ancorado no centro vertical da tela.
- **Micro-interações de UI**: Indicador `digitando...` (3 bolinhas pulsando), scroll automático de mensagens novas, botões que mudam de estado (`Sim` → `✓ Pedido feito`), badges que alteram valor/cor (`27%` → `R$ 0,00`), criando narrativa de causa e efeito em tempo real.
- **Locomoção 3D + Reflexo**: Os bonecos 3D andando na cena do domo dão ritmo visual contínuo durante falas explicativas, sem distrair da legenda.

### 5.3 Paleta de Cores (HEX Extraídos)
- **Atmosfera Escura (99% dos frames em dark mode)**: `#010412` (azul-noite abissal — ~24.1%), `#0D143E` (marinho profundo do arco), `#2B3151` / `#3C436F` (superfícies de painéis UI e piso reflexivo).
- **Acentos Primários (Identidade Tech/IA)**: `#3C62FB` (azul elétrico das legendas e CTAs), `#605EE0` / `#807EEF` / `#B0B0EF` (azul-lavanda / periwinkle dos objetos 3D, pizza, bordas e contadores).
- **Acentos Semânticos (WhatsApp / Lucro / Economia)**: `#005B4A` (verde escuro das bolhas enviadas no WhatsApp), `#1D9B53` (verde esmeralda positivo: `taxa 0`, `✓ fechado`, `✓ Pedido feito`, `R$ 0,00`), vermelho alerta no risco sobre `27%`.
- **Tipografia & Luzes**: `#E6E9EF` / `#FFFFFF` (branco frio de alto contraste), `#7D839C` / `#9EA2B0` (metadados discretos de cabeçalho de painel).

### 5.4 Detalhes Artísticos e Backgrounds
- **Consistência de Palco ("Casa Visual")**: O vídeo inteiramente de 60 segundos usa apenas **3 ambientes coesos** que se alternam e conversam entre si:
  1. *Palco do Arco Neon + Pedestal* (âncora narrativa / transições entre passos).
  2. *Dashboard Split-Screen Dark Glass* (demonstração prática passo a passo).
  3. *Domo Geodésico Wireframe* (metáfora visual de escala/volume de clientes).
- **Piso Reflexivo Xadrez**: O chão quadriculado sutil com reflexo vertical invertido e esfumado eleva imediatamente a percepção de valor 3D (evita que os elementos pareçam "flutuando no vazio").
- **Iluminação Consistente**: Luz fria azul-branca vinda de cima/frente, com contorno brilhante no arco e vinheta suave nas extremidades.

### 5.5 Estilo de Legendas (Referência Principal para Reels Narrados)
Este é o vídeo com o **sistema de legendas mais refinado e replicável** dos 4:
- **Posicionamento**: **Fixo no terço superior seguro (`top: ~6% a 15%`)**, 100% centralizado, garantindo que **nunca sobreponha** o palco 3D nem os painéis de celular/UI (e nunca colida com a interface inferior do Instagram/TikTok!).
- **Tipografia**: **CAIXA ALTA (ALL CAPS)** em fonte geométrica pesada (estilo *Montserrat ExtraBold/Black* ou *Plus Jakarta Sans ExtraBold*), espaçamento entre linhas bem fechado (`line-height: 1.0–1.08`).
- **Hierarquia Dinâmica de Tamanho (Mix de Escalas na Mesma Linha)**:
  - Palavras conectoras / de suporte (`SE EU TIVESSE UMA`, `MAIS PAGAR`, `PRO`, `SEM SAIR DO`, `A TAXA DO`, `TRABALHA PRO`) aparecem em **tamanho menor (~55%–65%)**, peso Bold, cor branco puro (`#FFFFFF`).
  - Palavras-âncora / substantivos de impacto (`PIZZARIA`, `UM CENTAVO`, `CAIXA`, `CINQUENTA`, `ESPERA.`, `APLICATIVO.`) saltam para **tamanho `1.6×` a `2.2×` maior**, ocupando destaque visual imediato.
- **Destaque Semântico em Azul Elétrico com Glow**:
  - Palavras-chave ligadas à promessa, marca ou IA (`INTELIGÊNCIA ARTIFICIAL`, `IFOOD.`, `MEU.`, `IA`, `SOZINHO.`, `ZERO.`, `WHATSAPP`, `MESMA.`) mudam para **`#3C62FB` / `#4E73FF`** com **outer glow neon suave** (`text-shadow: 0 0 18px rgba(60, 98, 251, 0.75)`).
- **Ritmo e Animação de Entrada**:
  - Agrupamento curto de **1 a 5 palavras por tela** (quebrando a cada `0.8s–1.8s`).
  - Entrada **palavra por palavra** sincronizada com a sílaba tônica da voz usando combinação rápida (`0.10s–0.14s`) de **`opacity: 0 → 1` + `filter: blur(8px) → blur(0px)` + micro-scale (`0.92 → 1.0`)**.

---

## 6. Síntese Aplicável — Regras de Ouro Extraídas dos 4 Vídeos

Abaixo estão os padrões universais que se repetem nos vídeos de alta retenção analisados e que podem ser usados diretamente como **spec de produção** no projeto:

### 6.1 Pacing & Retenção
- **Regra dos 2–3 Segundos**: Nenhum vídeo mantém a tela parada por mais de `1.5s–2.5s` sem um novo estímulo (seja um corte seco como no `ref_03`, um card KPI acendendo como no `ref_02`, uma etiqueta balançando/mensagem chegando como no `ref_04`, ou um zoom-out/calendário rodando como no `ref_01`).
- **Ritmo Proporcional ao Objetivo**:
  - *Vídeos de produto / hype (10–16s)* → `ref_01` e `ref_03`: cortes ou transformações a cada `0.2s–1.2s`, forte sincronia musical.
  - *Vídeos explicativos / storytelling (45–60s)* → `ref_02` e `ref_04`: beats de `2s–4s` com **micro-animações internas contínuas** (gráfico desenhando, chat digitando, bonecos caminhando, contador subindo) para não cansar o espectador.

### 6.2 Biblioteca de Movimentos & Easing (Tokens Prontos)
```css
/* Curvas de Easing observadas */
--ease-snap-out: cubic-bezier(0.16, 1, 0.3, 1);        /* Ref 01/02/04: entradas rápidas com freada sedosa */
--ease-pop-spring: cubic-bezier(0.34, 1.56, 0.64, 1);  /* Ref 03/04: overshoot leve em cards, badges e pílulas */
--ease-blur-reveal: cubic-bezier(0.22, 1, 0.36, 1);    /* Ref 01/02/04: foco óptico blur(10px) -> 0 */
--ease-pendulum: cubic-bezier(0.45, 0.05, 0.55, 0.95); /* Ref 04: oscilação amortecida de etiquetas */
```
- **Técnicas-chave para replicar em HTML/CSS/GSAP/HyperFrames**:
  1. **Blur-to-Sharp Word/Card Reveal** (`ref_01`, `ref_02`, `ref_04`): `filter: blur(10px) → blur(0px)` + `opacity: 0 → 1` em `0.14s–0.28s`.
  2. **Rack-Focus Cinematográfico** (`ref_01`, `ref_02`): desfocar o cenário (`blur(8–12px)` + `brightness(0.45)`) quando uma frase-chave entra em primeiro plano.
  3. **3D UI Pop-Out** (`ref_02`, `ref_03`): elevar cards de dentro de um smartphone/gráfico em `perspective(1000px)` com `translateZ` + rotação sutil (`±6° a ±15°`).
  4. **Strobe Color-Block com Âncora Central** (`ref_03`): manter um elemento central fixo (mockup/objeto) enquanto o background alterna cores sólidas em hard-cuts de `0.17s–0.45s`.
  5. **Dual-Panel Causa e Efeito** (`ref_04`): dividir a tela em "Ação do Cliente (topo)" + "Impacto no Negócio/Métrica (base)" com atualização em tempo real.
  6. **Piso Reflexivo + Grid Sutil** (`ref_02`, `ref_04`): nunca deixar UI dark-mode sobre preto morto sem contexto — adicionar grid isométrico de canto (`opacity: 0.12–0.20`) ou chão xadrez com reflexo vertical (`scaleY(-1)` + máscara gradiente).

### 6.3 Paletas Prontas (Tokens CSS)
```css
/* Arquétipo A — Dark Neon Editorial (Ref 01) */
--ref01-bg: #010101;
--ref01-void: #14002D;
--ref01-accent: #8B0FB1;
--ref01-glow: #F071F2;
--ref01-alert: #E31D22;

/* Arquétipo B — Cyber-FinTech HUD (Ref 02) */
--ref02-bg: #000001;
--ref02-card: #0E1C31;
--ref02-grid: #1D2F4F;
--ref02-blue: #01409F;
--ref02-cyan: #2E92AC;
--ref02-text: #FDFDFE;

/* Arquétipo C — Pop-Swiss Color-Block (Ref 03) */
--ref03-white: #FDFDFD;
--ref03-dark: #111111;
--ref03-vermilion: #E6380A;
--ref03-pink: #FF99C2;
--ref03-cobalt: #014DD6;
--ref03-yellow: #FFD731;
--ref03-green: #00A94B;

/* Arquétipo D — Palco 3D & Storytelling Tech (Ref 04) */
--ref04-bg: #010412;
--ref04-arch: #0D143E;
--ref04-panel: #2B3151;
--ref04-blue-glow: #3C62FB;
--ref04-periwinkle: #807EEF;
--ref04-wa-bubble: #005B4A;
--ref04-success: #1D9B53;
--ref04-text: #E6E9EF;
```

### 6.4 Especificação Padrão de Legendas (Modelo `ref_04` + Híbrido `ref_01`)
- **Zona Segura**: Topo da tela (`y: 6% – 16%`) para vídeos com demonstração de UI/cenário abaixo; ou centro absoluto (`y: 45% – 55%`) com *rack-focus* no fundo para vídeos puramente tipográficos (`ref_01`).
- **Estilo Base**: Sans-serif geométrica **ExtraBold / Black**, `text-transform: uppercase`, `letter-spacing: -0.02em`, `line-height: 1.05`.
- **Regra das 2 Escalas + 1 Cor de Ênfase**:
  - Conectores: `0.60em` em `#FFFFFF`.
  - Palavras de impacto: `1.0em–1.25em` em `#FFFFFF`.
  - Palavras de conversão/marca/tecnologia: `1.0em–1.25em` na cor de destaque (`#3C62FB` ou `#8B0FB1`) + `text-shadow: 0 0 18px <cor>@75%`.
- **Entrada**: Palavra por palavra em `120ms` (`opacity: 0 → 1`, `blur(8px) → 0`, `scale(0.94) → 1`), máximo de 2 linhas e 1–5 palavras simultâneas.


---

## Apêndice — Análise de 4 Reels Virais do Nicho PC/FPS (Hooks de 0–3.5s, Color-Shift & Tutoriais Salváveis)

Vídeos salvos em `referência/virais_hooks/` (todos `720×1280 @ 30fps`):

1. **`viral_01_DgilEivxnwy.mp4` (`54.7s` — Octane Optimizer)**
   - **Hook (`0–3.5s`):** *"PC fraco: por que ele roda alguns jogos melhor que o seu?"* — 1 único gabinete estilizado central + tipografia sanduíche (`PC FRACO` acima / `RODA JOGOS` abaixo → `MELHOR` / `SEU?` + barra verde vencendo o PC maior) → em `3.5s`, **Circle Iris Wipe branco gigante** trocando do azul-noite para fundo claro radial.
   - **Metáforas Físicas:** Carro de corrida depenado vs. porta-malas lotado de caixas de apps, balança/velocímetro, iceberg com telemetria submersa, régua de tomadas arrancando plugs um a um, botão gigante `1` (1 clique).
   - **Color-Shift:** Escuro `#080C18` → Claro radial `#E6E8EC` → Azul cobalto `#2046D2` → Verde-lima `#9AC419` na solução/CTA.

2. **`viral_02_DgoAZ_TRD9u.mp4` (`31.7s` — Discord da Vegas)**
   - **Hook (`0–3.5s`):** *"Tem 17 efeitos visuais no teu Windows. Num PC fraco, eles disputam força com o teu jogo."* — Janela real `Opções de Desempenho` já visível em `0.0s` + odômetro `1 → 13 → 17` + palavra gigante fantasma em outline (`FORÇA`, `WINDOWS`) atrás.
   - **Mecânica Viral:** Tutorial real de 10 segundos (`Win+R` → `sysdm.cpl` digitado com Foley de teclado → `Avançado > Desempenho > Melhor desempenho` + exceção inteligente *"Usar fontes com cantos arredondados"*).
   - **Retenção/Salvamento:** Tela final com ícone gigante de bandeirinha **`SALVA PRA FAZER DEPOIS`** + caixa com o caminho resumido em texto para o usuário salvar/printar.

3. **`viral_03_DgfZrsjxT-p.mp4` (`47.6s` — Octane Optimizer)**
   - **Hook (`0–4.5s`):** *"Tem um computador escondido rodando dentro do seu PC — e ele tá roubando seu FPS agora mesmo."* — Scanner raio-X no gabinete revelando mini-PC oculto (Hyper-V) acendendo vermelho + tanque de FPS vazando por torneirinha!
   - **Ponte Conteúdo → Produto:** Ensina comando real no CMD como administrador para desligar em 10s → depois faz a ponte: *"E se quiser aplicar essa e mais de 144 ajustes com 1 clique..."*.

4. **`viral_04_Dg0aUGVvNt6.mp4` (`40.8s` — TL Optimizer)**
   - **Hook (`0–4.5s`):** *"Sua placa de vídeo não é fraca. Ela chama o processador do jeito antigo — e isso pode virar microtravada no seu jogo."* — GPU grande nítida em `0.0s` (`NÃO É FRACA` neon) → GPU encolhe conectada à CPU com carimbo inclinado `JEITO ANTIGO` → gráfico `TEMPO DE QUADRO` com 3 picos vermelhos + carimbo `MICROTRAVADA`.
   - **Explicação Técnica Visual:** Diagrama limpo comparando `LINHA DIVIDIDA` (`QUEM CHAMOU?` — IRQ antigo) vs. `CADA UM NA SUA VIA` (`MSI — MENSAGEM DIRETA`) + prova real no Gerenciador de Dispositivos (`Número negativo = MSI`) + ponte para o software com 1 clique.
