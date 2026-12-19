# 05 — Anatomia dos Top Reels Virais + Pack de 10 Prompts Prontos (`Vertical Motion Studio`)

> **Objetivo deste dossiê:** Transformar toda a engenharia reversa da nossa auditoria ao vivo no Instagram (onde encontramos contas pequenas batendo **627k, 1,1M, 2,6M, 3,9M, 8,1M e 8,4 milhões de views**) em **10 prompts de produção completos, prontos para copiar e colar direto no Antigravity** amanhã mesmo — já calibrados com a identidade **VORTEX TUNE (`@vortextune.gg`)**, seus assets reais em `assets/` e todas as lições de narração PT-BR aprendidas na prática.

---

## 1. Anatomia Real do Porquê os Top Reels do Nicho Explodem (Dados da Auditoria Ao Vivo)

Ao cruzar os maiores picos orgânicos coletados hoje no Instagram, **5 padrões exatos** se repetiram em 100% dos vídeos acima de 500k views:

| Vídeo Benchmark Real (Auditado Hoje) | Views / Engajamento | Seguidores da Conta | Fórmula Estrutural que Fez Viralizar |
| :--- | :--- | :--- | :--- |
| `@hypertunegg` — *"Discord is DESTROYING Your FPS!"* | **8,4M views** | 58k | **Vilão Universal + Prova Instantânea:** 99% dos gamers usam Discord todo dia; ataque direto a um app "inofensivo" gera envio imediato pro duo em call (`Sends per Reach`). |
| `@raptechpcs_` — *"Most gamers never turn this off"* | **8,1M views · 4.548 comentários** | 220k | **Curiosidade + Ação de 10s + ManyChat:** Gancho aberto ("quase ninguém desliga isso") + solução visual imediata na janela do Windows + CTA de 1 palavra (`"fix"`). |
| `@metapcsonline` — *"New Gaming PC? Change These 4 Settings"* | **3,9M views** | 419k | **Checklist Salvável ("Salva pra Fazer"):** Lista numerada `1 → 4` com cortes rápidos a cada 5s força **Salvamentos** e **Rewatch** para anotar os passos. |
| `@denisassai` / `@jgsuporte_com` — *Overclock de PC no Brasil* | **2,1M a 4,7M views** | 26k–29k | **Quebra de Mito + Autoridade Técnica:** Desmistificar o medo ("overclock queima PC?") com demonstração real de ganho térmico/FPS gera debates quentes nos comentários. |
| `@nothingzeira` — *"O Windows 11 está comendo o seu FPS!"* | **1,1M views** | **12,5k** | **Conta Pequena + Vilão Coletivo BR:** Culpar o Windows 11 valida a frustração de quem gastou caro no PC e ainda sente engasgo. |
| `@mecefps` — *"Hidden Power Mode / Tweaks"* | **627k e 207k views (843 comentários)** | **5.066** | **Truque da Legenda Rewatch:** Vídeo curto (18–25s) + **10 ajustes técnicos escritos na legenda** → enquanto a pessoa lê a legenda, o Reels repete 2–3× no fundo, explodindo o tempo médio de visualização! |
| `@tweaksbw` — *POV Real de Bastidores* | **121k views** *(vs 1k–11k nos templates)* | 28k | **História Real com Dor Financeira:** O público ignora vídeo genérico de "otimize seu PC", mas para tudo quando vê um caso real (*"Cliente ia gastar R$ 2.500 em placa nova..."*). |

### A Fórmula VORTEX de Retenção (Obrigatória nos 10 Vídeos)
1. **0.0s–3.5s (Hook Viral — Lei do Objeto Único):** 1 objeto 3D/HUD centralizado + **Tipografia Sanduíche** (texto gigante acima e abaixo) + frase curta sem "fala galera". Meta: **65%–75% de hold nos 3s**.
2. **3.5s–4.5s (Quebra Visual de Padrão):** *Circle Iris Wipe* para fundo claro radial, *Raio-X* ou impacto de carimbo inclinado (`#FF2A4B`) para resetar a atenção do cérebro.
3. **4.5s–30s (Ritmo Zero Tela Morta):** Novo estímulo visual a cada `1.5s–2.5s` (troca de cor de fundo, janela real do Windows 11 com cursor + clique + zoom, gráfico de `1% Low`, print real do `VORTEX TUNE ENGINE`).
4. **30s–38s (Card "Salva" + Share-Bait + CTA ManyChat):** Sempre combinar **3 gatilhos distintos**:
   - **Salvar:** Card com resumo visual do caminho (`Win + I`, etc.).
   - **Enviar (`Sends per Reach` — sinal #1 do algoritmo):** *"Manda pro seu duo que..."*
   - **Comentar (ManyChat):** 1 palavra curta em caixa alta (`DISCORD`, `VORTEX`, `RAM`, `BIOS`, `FPS`).

---

## 2. Regras Obrigatórias de Produção (Aprendidas na Prática — Copie Sempre)

Todos os 10 prompts abaixo já embutem estas salvaguardas técnicas:
* **Voz & TTS Sem Erro de Sotaque/Distorção (Padrão Definitivo):** **`en-US-AvaMultilingualNeural`**, **`rate: "+10%"`** em **1 único take contínuo** (`scriptText.join(" ")`) — *PROIBIDO usar `pt-BR-ThalitaMultilingualNeural` (redirecionada silenciosamente pela Microsoft para a voz robótica `FranciscaNeural`), `pt-BR-FranciscaNeural`, `pt-BR-AntonioNeural` ou `+18%`!*. Mixagem quente sem EQ `3.2 kHz` e trilha `assets/archive_kosmorider_night.mp3` em espectro completo (`volume=0.17–0.20`, sem `lowpass`).
* **Higiene Fonética no Texto do TTS:**
  * Sempre escrever números por extenso (`"cento e quarenta e quatro"`, `"noventa por cento"`, `"dois mil e quinhentos"`).
  * Sempre escrever a marca como **`"Vórtex Túni"`** no script de narração (na tela visual continua `VORTEX TUNE`).
  * Nunca empilhar 2+ termos em inglês seguidos na mesma frase; trocar `"Direct"` por **`"privado"`**, `"Input Lag"` por `"atraso nos comandos"` (ou `"atraso de resposta"`), `"Hardware Acceleration"` por `"aceleração de hardware"`.
  * **Regra de Ouro:** Gerar e ouvir/auditar os áudios (especialmente trechos com marca, siglas e CTA) via `read_file` **antes** de renderizar/mixar o vídeo final.
* **Assets Locais Já Prontos no Projeto:**
  * Logo oficial: `vortex-tune-brand/logo-vortex-tune-perfil-instagram.png` (e `assets/logo_vortex.png`)
  * Interface real do software: `assets/vortex_engine_ui.jpg`
  * Hardware & Jogos 3D: `assets/hardware_cpu_3d.jpg`, `assets/hardware_gpu_3d.jpg`, `assets/monitor_3d.jpg`, `assets/notebook_cutout.png`, `assets/car_cutout.png`, `assets/icon_valorant.jpg`, `assets/icon_cs2.jpg`, `assets/icon_fortnite.jpg`
  * Trilha synthwave validada: `assets/archive_kosmorider_night.mp3` (mixada bem baixinha sob a voz, `-20dB` a `-24dB`).
* **Auditoria Final Obrigatória:** Renderização SDR via HyperFrames (`720×1280 @ 30fps`) + extração de contact sheet + keybeats + revisão rigorosa no subagente `vertical-motion-qa` (`model: flash`) até `VERDICT: PASS`.

---

## 3. Pack de 10 Prompts Prontos para Copiar e Colar

> **Como usar:** Copie qualquer bloco abaixo da linha `### PROMPT #XX` até o final da caixa de código e cole diretamente no chat. O agente já terá roteiro segundo a segundo, arquétipo, paleta, assets, narração blindada, SFX, legenda de rewatch e gatilho ManyChat.

---

### PROMPT #01 — "O Discord está DESTRUINDO seu FPS" *(Adaptação BR do Viral de 8,4 Milhões!)*

```text
Crie um Reels vertical 9:16 (720×1280 @ 30fps, ~38s) para a VORTEX TUNE (@vortextune.gg) usando o plugin vertical-motion-studio.

TEMA: "O Discord está DESTRUINDO seu FPS" (adaptação BR da estrutura de 8,4M views do @hypertunegg)
ARQUÉTIPO: E (Explainer + Color-Shift) no hook/problema + F (Tutorial de tela "Salva pra fazer") no meio.
IDENTIDADE: paleta Esports Tactical (#0A0B0E, #13161E, #FF3B1D, #FF2A4B, #00E676, #D9FF00), logo em vortex-tune-brand/logo-vortex-tune-perfil-instagram.png.
VOZ: en-US-AvaMultilingualNeural (take único contínuo), rate "+10%", trilha assets/archive_kosmorider_night.mp3 em espectro completo (volume 0.18, sem lowpass) + efeitos sonoros limpos.

REGRAS DE NARRAÇÃO (OBRIGATÓRIAS):
- Escrever números por extenso.
- Escrever a marca como "Vórtex Túni" no texto do TTS.
- Não juntar termos em inglês na mesma frase; usar "privado" no lugar de "Direct".
- Gerar os trechos de áudio e auditar via read_file antes de mixar para garantir zero sotaque estrangeiro ou distorção.

ROTEIRO POR CENA:
[0.0–3.5s] HOOK — fundo escuro #0A0B0E com grid geométrico de canto (opacity 0.16) + luz volumétrica roxa/vermelha
Visual: 1 objeto central — ícone estilizado de app de voz/Discord em 3D sugando uma barra de FPS que cai de "240" para "135" em vermelho #FF2A4B.
Tipografia sanduíche: acima "O DISCORD TÁ" / abaixo "COMENDO SEU FPS".
VO: "Você entra em chamada com os amigos... e perde até trinta FPS sem nem perceber."

[3.5–4.5s] QUEBRA — Circle Iris Wipe para fundo claro radial (#F4F6FA) + carimbo inclinado vermelho "COMENDO GPU" com impacto seco.

[4.5–10.5s] PROBLEMA — fundo claro radial
Metáfora visual: placa de vídeo (assets/hardware_gpu_3d.jpg) dividida em duas fatias — 100% livre vs. fatia vermelha roubada por "Aceleração + Sobreposição", gerando picos vermelhos no gráfico de 1% Low.
VO: "Por padrão, o aplicativo liga duas funções pesadas que usam a sua placa de vídeo em segundo plano enquanto você joga."

[10.5–13.5s] TROCA DE COR — fundo laranja tático #FF3B1D
Visual: contador de engasgo "1% LOW: 48 FPS" tremendo + aviso "TRAVADA NA TROCAÇÃO".
VO: "Mesmo quando o seu jogo parece leve, isso cria pequenas travadas bem na hora da trocação."

[13.5–25.5s] TUTORIAL — janela estilizada real do Discord (Configurações) recortada sobre fundo escuro com vinheta
Cursor animado com cliques e zoom guiado em 3 passos numerados:
1) Avançado > Aceleração de Hardware: ON → OFF (destaque verde #00E676)
2) Sobreposição de Jogo > Ativar sobreposição: ON → OFF
3) Voz e Vídeo > Depuração / Aceleração de vídeo: OFF
VO: "Pra resolver em dez segundos: abre as configurações do aplicativo, vai em Avançado e desliga a aceleração de hardware. Depois entra em Sobreposição de Jogo e desliga também."

[25.5–31.0s] CARD "SALVA + MANDA PRO DUO" — fundo escuro #0A0B0E com glow verde #00E676
Card com caminho salvo: "Configurações > Avançado > Aceleração OFF + Sobreposição OFF" + badge flutuante "MANDA PRO SEU DUO EM CALL ✈️".
VO: "Salva esse vídeo pra fazer antes da próxima partida e já manda pro amigo que tá sempre em chamada com você."

[31.0–38.0s] CTA — rack-focus sobre assets/vortex_engine_ui.jpg + logo VORTEX TUNE + botão pulsando "COMENTA DISCORD"
VO: "E se o seu jogo continuar engasgando mesmo assim, comenta Discord aqui embaixo que eu te mando o raio-xis gratuito da Vórtex Túni no privado."

LEGENDAS: PT-BR fixas no terço superior (top: 6%–16%) após o hook, CAIXA ALTA ExtraBold, 1–5 palavras por bloco, entrada 120ms blur→nítido, palavras-chave em #00E676 / #D9FF00 e alertas em #FF2A4B.
EFEITOS SONOROS: impacto sub no hook, whoosh no iris wipe, carimbo seco, cliques de mouse nos switches, acorde de vitória no verde, toque tático no CTA.
ENTREGA: renderizar SDR via HyperFrames, extrair contact sheet + keybeats e auditar no vertical-motion-qa até VERDICT: PASS.
```

**Legenda pronta (Rewatch + ManyChat `DISCORD`):**
> Seu Discord vem configurado de fábrica pra usar a sua placa de vídeo enquanto você joga. 👇
>
> **CHECKLIST COMPLETO (salva pra fazer depois):**
> 1. Configurações > Avançado > **Aceleração de Hardware: OFF**
> 2. Sobreposição de Jogo > **Sobreposição no jogo: OFF**
> 3. Voz e Vídeo > **Aceleração de Hardware (OpenH264 / Vídeo): OFF**
> 4. Voz e Vídeo > **Diagnóstico de Depuração: OFF**
> 5. Windows > **Desligar inicialização automática** se não usar o tempo todo
>
> ✈️ **Manda pro seu duo** que reclama de queda de FPS na call!
> 💬 Comenta **DISCORD** que eu te envio o Raio-X grátis do seu PC no Direct.
>
> `#pcgamer #fpsboost #valorantbrasil #cs2brasil #vortextune`

---

### PROMPT #02 — "90% dos gamers NUNCA desligam isso no Windows" *(Adaptação BR do Viral de 8,1M · 4.548 Comentários!)*

```text
Crie um Reels vertical 9:16 (720×1280 @ 30fps, ~38s) para a VORTEX TUNE (@vortextune.gg) usando o plugin vertical-motion-studio.

TEMA: "Noventa por cento dos gamers NUNCA desligam isso no Windows" (GameDVR / Gravação em Segundo Plano + Inicialização Rápida)
ARQUÉTIPO: E (Explainer + Color-Shift) + F (Screencast Tutorial Cinético "Salva pra Fazer").
IDENTIDADE: paleta Esports Tactical (#0A0B0E, #13161E, #FF3B1D, #FF2A4B, #00E676, #D9FF00), logo em vortex-tune-brand/logo-vortex-tune-perfil-instagram.png.
VOZ: en-US-AvaMultilingualNeural (take único contínuo), rate "+10%", trilha assets/archive_kosmorider_night.mp3 em espectro completo (volume 0.18, sem lowpass) + efeitos sonoros limpos.

REGRAS DE NARRAÇÃO (OBRIGATÓRIAS):
- Escrever números por extenso ("noventa por cento", "dez segundos").
- Escrever a marca como "Vórtex Túni" no texto do TTS.
- Não juntar termos em inglês na mesma frase; trocar "Direct" por "privado".
- Auditar os áudios gerados via read_file antes de mixar.

ROTEIRO POR CENA:
[0.0–3.5s] HOOK — fundo escuro #0A0B0E com grid tático e glow vermelho pulsante
Visual: 1 objeto central — ícone de câmera "REC ●" piscando em vermelho dentro de um medidor de placa de vídeo caindo.
Tipografia sanduíche: acima "NOVENTA POR CENTO" / abaixo "NUNCA DESLIGAM ISSO".
VO: "Noventa por cento dos jogadores nunca desligam essa função escondida do Windows... e ela grava a sua tela o tempo inteiro."

[3.5–4.5s] QUEBRA — Circle Iris Wipe para fundo claro radial (#F4F6FA) + carimbo vermelho inclinado "GRAVANDO NO FUNDO" com impacto seco.

[4.5–11.0s] PROBLEMA — fundo claro radial
Metáfora: barra de memória da placa de vídeo sendo drenada por uma válvula vazando "CAPTURA OCULTA" enquanto o jogo pede mais quadro por segundo.
VO: "Mesmo quando você nunca aperta pra salvar um clipe, o sistema reserva parte da sua placa de vídeo e do processador pra manter a gravação ativa."

[11.0–25.0s] TUTORIAL — janela real estilizada do Windows 11 sobre fundo escuro com vinheta
Cursor animado com cliques e teclado:
1) Teclas Win + I (teclado animado)
2) Jogos > Capturas
3) "Gravar o que aconteceu": ATIVADO → DESATIVADO (destaque verde #00E676 + zoom)
4) Voltar em Jogos > Modo de Jogo: ATIVADO (destaque verde #00E676)
VO: "Pra desativar agora: aperta a tecla Windows mais I, entra em Jogos, depois em Capturas, e desliga a gravação em segundo plano. Aproveita e confere se o Modo de Jogo tá ligado."

[25.0–30.5s] PROVA NO SOFTWARE — rack-focus revelando recorte real de assets/vortex_engine_ui.jpg destacando o alerta "GameDVR / Captura em Segundo Plano ativa"
VO: "No nosso aplicativo, esse é um dos primeiros alertas vermelhos que aparecem em quase todo computador gamer."

[30.5–38.0s] CARD SALVA + CTA — fundo escuro #0A0B0E com logo VORTEX TUNE + resumo "Win + I > Jogos > Capturas > OFF" + botão "COMENTA FIX"
VO: "Salva pra fazer hoje e manda pro amigo que joga com você. Quer ver quais outros alertas escondidos tão travando a sua máquina? Comenta fix aqui que eu te mando o raio-xis grátis da Vórtex Túni no privado."

LEGENDAS: PT-BR no terço superior (top: 6%–16%) após o hook, CAIXA ALTA ExtraBold, 1–5 palavras por bloco, blur→nítido 120ms.
EFEITOS SONOROS: impacto no hook, whoosh no wipe, carimbo seco, som de tecla Win+I, clique de switch, chime verde, toque final.
ENTREGA: renderizar SDR via HyperFrames, extrair contact sheet + keybeats e auditar no vertical-motion-qa até VERDICT: PASS.
```

**Legenda pronta (Rewatch + ManyChat `FIX`):**
> Seu Windows pode estar gravando sua gameplay em loop agora mesmo — comendo VRAM e derrubando o 1% Low.
>
> **COMO DESLIGAR EM 15 SEGUNDOS:**
> 1. Aperta `Win + I`
> 2. Vai em **Jogos > Capturas**
> 3. Desliga **"Gravar o que aconteceu"** (GameDVR)
> 4. Confere **Jogos > Modo de Jogo: ATIVADO**
> 5. Reinicia o jogo e compara a fluidez!
>
> ✈️ **Manda pro seu amigo** que tá reclamando de travada no Valorant/CS2/Fortnite.
> 💬 Comenta **FIX** que eu te mando o Raio-X grátis do VORTEX ENGINE no Direct!
>
> `#windows11 #otimizacaopc #pcgamer #fpsboost #vortextune`

---

### PROMPT #03 — "Comprou PC Gamer? Muda essas 4 configs ANTES de jogar" *(Adaptação BR do Viral de 3,9 Milhões!)*

```text
Crie um Reels vertical 9:16 (720×1280 @ 30fps, ~42s) para a VORTEX TUNE (@vortextune.gg) usando o plugin vertical-motion-studio.

TEMA: "Comprou PC Gamer? Muda essas quatro configurações ANTES de jogar" (baseado no 3,9M do @metapcsonline)
ARQUÉTIPO: C (Pop-Swiss Color-Blocking cinético nas transições numeradas 1→4) + F (telas rápidas do Windows/BIOS).
IDENTIDADE: paleta Esports Tactical (#0A0B0E, #FF3B1D, #D9FF00, #00E676, #F4F6FA), logo em vortex-tune-brand/logo-vortex-tune-perfil-instagram.png.
VOZ: en-US-AvaMultilingualNeural (take único contínuo), rate "+10%", trilha assets/archive_kosmorider_night.mp3 em espectro completo (volume 0.18, sem lowpass) + efeitos sonoros limpos.

REGRAS DE NARRAÇÃO (OBRIGATÓRIAS):
- Escrever números por extenso ("quatro", "sessenta", "um", "dois", "três").
- Escrever "Vórtex Túni" no texto do TTS e "privado" no lugar de "Direct".
- Auditar cada trecho de áudio via read_file antes de mixar.

ROTEIRO POR CENA:
[0.0–3.5s] HOOK — fundo escuro #0A0B0E com grid tático
Visual: 1 objeto central — assets/hardware_gpu_3d.jpg com badge pulsante "NOVO PC = TRAVADO?".
Tipografia sanduíche: acima "COMPROU PC GAMER?" / abaixo "MUDA ESSAS QUATRO COISAS".
VO: "Se você comprou ou montou um computador gamer e só instalou o jogo... tá jogando com metade do desempenho."

[3.5–4.5s] QUEBRA — hard-cut Pop-Swiss para fundo laranja #FF3B1D com número gigante "01" entrando com overshoot elástico.

[4.5–12.0s] ITEM 01 (MONITOR Hz) — fundo escuro com assets/monitor_3d.jpg + dropdown "60 Hz → 144 Hz" verde #00E676
VO: "Primeiro: taxa do monitor. Por padrão o Windows trava a tela em sessenta hertz. Vai em Tela Avançada e escolhe o máximo do seu monitor."

[12.0–19.5s] ITEM 02 (MEMÓRIA XMP/EXPO) — hard-cut fundo claro #F4F6FA com barra de RAM saltando de "4800 MHz" (vermelho) para "6000 MHz" (verde)
VO: "Segundo: memória na placa-mãe. Sem ligar o perfil de fábrica na inicialização, sua memória roda muito mais lenta do que você pagou."

[19.5–26.5s] ITEM 03 (ACELERAÇÃO DO MOUSE) — hard-cut fundo escuro #13161E com cursor errando alvo (vermelho) vs cravando headshot (verde) ao desmarcar "Aprimorar precisão do ponteiro"
VO: "Terceiro: aceleração do mouse. Desmarca a opção de aprimorar precisão do ponteiro no painel de controle pra sua mira ficar consistente."

[26.5–33.5s] ITEM 04 (ENERGIA + CAPTURA) — hard-cut fundo volt/escuro com plano "Alto Desempenho" + "Captura OFF"
VO: "E quarto: plano de energia em alto desempenho e captura em segundo plano desligada, pra evitar quedas bruscas no meio da partida."

[33.5–42.0s] CARD SALVA + CTA — card checklist `01 Hz · 02 Memória · 03 Mouse · 04 Energia` + logo VORTEX TUNE + botão "COMENTA CHECKLIST"
VO: "Salva esse guia e manda pro amigo que acabou de montar o computador. Quer checar automaticamente os outros gargalos escondidos? Comenta checklist que eu te mando o raio-xis grátis da Vórtex Túni no privado."

LEGENDAS: PT-BR no terço superior (top: 6%–16%) após o hook, CAIXA ALTA ExtraBold, 1–5 palavras, blur→nítido 120ms.
EFEITOS SONOROS: impacto no hook, whoosh seco nos 4 hard-cuts, cliques, chime de check verde em cada item, toque CTA.
ENTREGA: renderizar SDR via HyperFrames, extrair contact sheet + keybeats e auditar no vertical-motion-qa até VERDICT: PASS.
```

**Legenda pronta (Rewatch + ManyChat `CHECKLIST`):**
> Montou PC novo ou formatou o Windows? Faz essa lista ANTES de abrir seu jogo:
>
> 1️⃣ **Monitor no máximo Hz:** `Win + I > Sistema > Tela > Tela avançada`
> 2️⃣ **Memória RAM no clock real:** ativar **XMP / EXPO / DOCP** na BIOS (sem isso sua RAM roda capada!)
> 3️⃣ **Mouse sem aceleração:** `Win + R > main.cpl > Opções do Ponteiro > DESMARCAR "Aprimorar precisão do ponteiro"`
> 4️⃣ **Energia + GameDVR:** `powercfg.cpl > Alto Desempenho` + desligar gravação em segundo plano
> 5️⃣ **Drivers oficiais da GPU** (nunca deixar só o genérico do Windows Update)
>
> ✈️ **Manda pro amigo** que acabou de comprar PC gamer!
> 💬 Comenta **CHECKLIST** pra receber o Raio-X grátis da VORTEX TUNE no Direct.
>
> `#pcgamer #setupgamer #dicasdepc #fpsboost #vortextune`

---

### PROMPT #04 — "A Steam está NERFANDO seu FPS sem você ver" *(Adaptação BR do Viral de 2,6 Milhões!)*

```text
Crie um Reels vertical 9:16 (720×1280 @ 30fps, ~38s) para a VORTEX TUNE (@vortextune.gg) usando o plugin vertical-motion-studio.

TEMA: "A Steam está NERFANDO seu FPS sem você ver" (baseado no 2,6M do @hypertunegg)
ARQUÉTIPO: E (Explainer + Color-Shift) + F (Tutorial de tela "Salva pra fazer").
IDENTIDADE: paleta Esports Tactical (#0A0B0E, #13161E, #FF3B1D, #FF2A4B, #00E676, #D9FF00), logo em vortex-tune-brand/logo-vortex-tune-perfil-instagram.png.
VOZ: en-US-AvaMultilingualNeural (take único contínuo), rate "+10%", trilha assets/archive_kosmorider_night.mp3 em espectro completo (volume 0.18, sem lowpass) + efeitos sonoros limpos.

REGRAS DE NARRAÇÃO (OBRIGATÓRIAS):
- Números por extenso, marca como "Vórtex Túni", trocar "Direct" por "privado", sem empilhar inglês.
- Auditar os áudios via read_file antes de mixar.

ROTEIRO POR CENA:
[0.0–3.5s] HOOK — fundo escuro #0A0B0E com grid tático azul/vermelho
Visual: 1 objeto central — janela/badge da loja de jogos (Steam) com ícone assets/cs2_official.png + barra de FPS piscando "-22% 1% LOW".
Tipografia sanduíche: acima "A STEAM TÁ" / abaixo "TRAVANDO SEU JOGO".
VO: "Você abre seu jogo pela Steam... e ela deixa processos pesados rodando em cima da sua tela o tempo todo."

[3.5–4.5s] QUEBRA — Circle Iris Wipe para fundo claro radial (#F4F6FA) + carimbo inclinado vermelho "3 VILÕES LIGADOS" com impacto seco.

[4.5–10.5s] PROBLEMA — fundo claro radial
Visual: 3 cards saltando em 3D (Pop-Out): "Sobreposição", "Gravação de Jogo", "Renderização por GPU na Interface".
VO: "Além da sobreposição de tela, as atualizações novas ligaram recursos de gravação e aceleração gráfica que roubam memória e geram engasgos."

[10.5–25.0s] TUTORIAL — janela real estilizada de Configurações da Steam sobre fundo escuro com vinheta
Cursor animado com cliques e destaque verde #00E676:
1) Em Jogo > Ativar Painel Steam em jogos: OFF (se não usa Shift+Tab na partida)
2) Interface > Aceleração por GPU em visualizações web: OFF
3) Gravação de Jogo > Desativada
4) Downloads > Permitir downloads durante jogos: OFF
VO: "Pra limpar tudo em quinze segundos: entra nas configurações da Steam, vai em Interface e desliga a aceleração por placa de vídeo. Depois entra em Gravação de Jogo e deixa desativada, e desliga downloads durante partidas."

[25.0–31.0s] CARD SALVA + SHARE-BAIT — resumo visual dos 4 switches + badge "MANDA PRO SEU TIME DE CS2 ✈️"
VO: "Salva pra ajustar antes da próxima ranqueada e manda pro seu amigo que joga com você."

[31.0–38.0s] CTA — rack-focus sobre assets/vortex_engine_ui.jpg + logo VORTEX TUNE + botão "COMENTA STEAM"
VO: "Quer descobrir tudo que ainda tá pesando no seu computador? Comenta Steam aqui que eu te mando o raio-xis grátis da Vórtex Túni no privado."

LEGENDAS: PT-BR terço superior (top: 6%–16%) após o hook, CAIXA ALTA ExtraBold, 1–5 palavras, blur→nítido 120ms.
EFEITOS SONOROS: impacto hook, iris wipe whoosh, 3 pops 3D, cliques de switch, chime verde, toque final.
ENTREGA: renderizar SDR via HyperFrames, extrair contact sheet + keybeats e auditar no vertical-motion-qa até VERDICT: PASS.
```

**Legenda pronta (Rewatch + ManyChat `STEAM`):**
> A Steam atualizou e ligou recursos em segundo plano que derrubam seu 1% Low no CS2 e outros jogos.
>
> **4 AJUSTES NA STEAM (salva pra fazer depois):**
> 1. Configurações > Interface > **Aceleração por GPU em visualizações web: OFF**
> 2. Configurações > Gravação de Jogo > **Desativada**
> 3. Configurações > Downloads > **Permitir downloads durante jogos: OFF**
> 4. Configurações > Em Jogo > **Painel Steam em jogos: OFF** *(opcional — ganha fluidez extra em PCs intermediários)*
>
> ✈️ **Manda pro seu time de CS2** antes da próxima partida!
> 💬 Comenta **STEAM** que eu te envio o Raio-X grátis da VORTEX TUNE no Direct.
>
> `#cs2brasil #steam #pcgamer #fpsboost #vortextune`

---

### PROMPT #05 — "Overclock queima o PC? A verdade que ninguém conta" *(Adaptação BR dos Virais de 2,1M–4,7M!)*

```text
Crie um Reels vertical 9:16 (720×1280 @ 30fps, ~40s) para a VORTEX TUNE (@vortextune.gg) usando o plugin vertical-motion-studio.

TEMA: "Overclock queima o PC? A verdade sobre tensão e temperatura" (inspirado nos 2,1M–4,7M de @jgsuporte_com e @denisassai)
ARQUÉTIPO: B (Cyber-FinTech Dark HUD com gráficos de temperatura/voltagem) + E (Metáfora visual + Color-Shift).
IDENTIDADE: paleta Esports Tactical (#0A0B0E, #13161E, #FF3B1D, #FF2A4B, #00E676, #D9FF00), logo em vortex-tune-brand/logo-vortex-tune-perfil-instagram.png.
VOZ: en-US-AvaMultilingualNeural (take único contínuo), rate "+10%", trilha assets/archive_kosmorider_night.mp3 em espectro completo (volume 0.18, sem lowpass) + efeitos sonoros limpos.

REGRAS DE NARRAÇÃO (OBRIGATÓRIAS):
- Escrever números por extenso ("noventa e dois graus", "setenta e seis graus", "quinze graus").
- Escrever "Vórtex Túni" no texto do TTS e "privado" em vez de "Direct".
- Auditar os áudios via read_file antes de mixar.

ROTEIRO POR CENA:
[0.0–3.5s] HOOK — fundo escuro #0A0B0E com grid isométrico de canto + glow laranja
Visual: 1 objeto central — assets/hardware_cpu_3d.jpg com termômetro HUD subindo para "92°C" em vermelho #FF2A4B.
Tipografia sanduíche: acima "OVERCLOCK QUEIMA" / abaixo "O SEU COMPUTADOR?".
VO: "Muita gente tem medo de mexer na placa-mãe achando que vai queimar o processador... mas o que realmente frita sua máquina vem de fábrica."

[3.5–4.5s] QUEBRA — Circle Iris Wipe para fundo claro radial (#F4F6FA) + carimbo vermelho inclinado "TENSÃO SOBRANDO".

[4.5–13.5s] EXPLICAÇÃO DE ENGENHARIA — fundo claro radial
Visual: gráfico animado lado a lado:
- ESQUERDA (De Fábrica): "1.35V · 92°C · Clock caindo por calor" (vermelho)
- DIREITA (Ajuste Fino / Subtensão): "1.18V · 76°C · Clock máximo travado" (verde #00E676)
VO: "As fabricantes colocam voltagem de sobra por segurança. Isso faz o processador esquentar demais até bater no limite térmico e derrubar o seu desempenho no meio do jogo."

[13.5–22.5s] TROCA DE COR — fundo escuro Cyber HUD #0A0B0E com curva animada de voltagem × frequência estilo MSI Afterburner / Curve Optimizer
Visual: curva vermelha irregular virando linha reta verde #00E676, enquanto temperatura cai de `92°C → 76°C` e `1% LOW` sobe de `94 → 148 FPS`.
VO: "Com ajuste fino de curva e redução controlada de voltagem, a peça trabalha até quinze graus mais fria, mantém a velocidade máxima constante e ainda dura mais anos."

[22.5–30.5s] ALERTA DE AUTORIDADE — card Liquid Glass com selo "CIÊNCIA DA COMPUTAÇÃO · ENGENHARIA REAL"
Visual: alerta "❌ NUNCA COPIE NÚMERO DE VÍDEO" (cada chip é único no silício) vs "✅ TESTE DE ESTABILIDADE REAL".
VO: "Só tem uma regra de ouro: nunca copie valores prontos da internet, porque cada chip responde de um jeito e exige teste real de estabilidade."

[30.5–40.0s] CTA — logo VORTEX TUNE + botão "COMENTA BIOS" + badge "MANDA PRO AMIGO COM PC A 90°C ✈️"
VO: "Salva esse vídeo e manda pro amigo cujo computador parece uma turbina de avião. Quer calibrar sua máquina com segurança de verdade? Comenta BIOS que eu te explico no privado como funciona na Vórtex Túni."

LEGENDAS: PT-BR terço superior (top: 6%–16%) após o hook, CAIXA ALTA ExtraBold, 1–5 palavras, blur→nítido 120ms.
EFEITOS SONOROS: impacto hook, iris wipe, batida de gráfico subindo, alarme suave no alerta vermelho, acorde de precisão no verde, toque CTA.
ENTREGA: renderizar SDR via HyperFrames, extrair contact sheet + keybeats e auditar no vertical-motion-qa até VERDICT: PASS.
```

**Legenda pronta (Rewatch + ManyChat `BIOS`):**
> O maior mito do mercado gamer: achar que ajuste de BIOS/GPU sempre esquenta e reduz a vida útil.
>
> **A ENGENHARIA REAL POR TRÁS DO UNDERVOLT + CURVE OPTIMIZER:**
> • Placas-mãe e notebooks vêm com folga excessiva de voltagem de fábrica
> • Mais voltagem = mais calor = **Thermal Throttling** (clock cai no meio da trocação!)
> • Reduzindo a voltagem na curva certa, o chip cai **8°C a 15°C**, mantém o **Boost Clock máximo** e entrega **1% Low reto**
> • ⚠️ **Nunca copie valores aleatórios do YouTube:** cada silício tem um limite diferente e precisa passar em teste de estresse (OCCT / CoreCycler / WHEA)
>
> ✈️ **Manda pro amigo** cujo PC ou notebook bate 90°C jogando!
> 💬 Comenta **BIOS** pra conhecer o Plano Pro + BIOS 1-a-1 da VORTEX TUNE (com garantia de 15 dias).
>
> `#overclock #undervolt #pcgamer #hardwarebrasil #vortextune`

---

### PROMPT #06 — "1 pente de 16GB vs 2 pentes de 8GB (Single-Channel matando seu FPS)" *(Usando Seu Print Real do `VORTEX ENGINE`!)*

```text
Crie um Reels vertical 9:16 (720×1280 @ 30fps, ~38s) para a VORTEX TUNE (@vortextune.gg) usando o plugin vertical-motion-studio.

TEMA: "Um pente de dezesseis gigas contra dois de oito: o erro que derruba seu FPS pela metade"
ARQUÉTIPO: E (Explainer + Metáfora física de estrada 1 faixa vs 2 faixas) + B (HUD Real do VORTEX TUNE ENGINE).
IDENTIDADE: paleta Esports Tactical (#0A0B0E, #13161E, #FF3B1D, #FF2A4B, #00E676, #D9FF00), logo em vortex-tune-brand/logo-vortex-tune-perfil-instagram.png.
VOZ: en-US-AvaMultilingualNeural (take único contínuo), rate "+10%", trilha assets/archive_kosmorider_night.mp3 em espectro completo (volume 0.18, sem lowpass) + efeitos sonoros limpos.

REGRAS DE NARRAÇÃO (OBRIGATÓRIAS):
- Números por extenso ("dezesseis", "oito", "trinta por cento", "dois").
- Escrever "Vórtex Túni" no TTS e "privado" em vez de "Direct".
- Auditar áudios via read_file antes de mixar.

ROTEIRO POR CENA:
[0.0–3.5s] HOOK — fundo escuro #0A0B0E com grid tático
Visual: 1 objeto central — placa de memória RAM única com selo "1×16 GB" cercada por aviso pulsante "GARGALO SILENCIOSO".
Tipografia sanduíche: acima "UM PENTE DE 16GB" / abaixo "TRAVA O SEU JOGO".
VO: "Você colocou dezesseis gigas de memória no seu computador ou notebook... e ele continua travando?"

[3.5–4.5s] QUEBRA — Circle Iris Wipe para fundo claro radial (#F4F6FA) + carimbo vermelho inclinado "CANAL ÚNICO".

[4.5–13.0s] METÁFORA VISUAL — fundo claro radial
Visual: estrada vista de cima dividida em 2:
- TOPO (1×16GB): 1 faixa estreita com carros (pacotes de dados) engarrafados em vermelho ("ENGASGO NO 1% LOW").
- BASE (2×8GB): 2 faixas livres com dados fluindo lisos em verde #00E676 ("DOBRO DE LARGURA DE BANDA").
VO: "Quando você usa apenas um pente de memória, o processador só tem uma única pista pra puxar dados. Com dois pentes iguais, ele abre duas pistas ao mesmo tempo e dobra a largura de banda."

[13.0–20.5s] TROCA DE COR — fundo laranja tático #FF3B1D
Visual: comparativo de barras animadas em jogos competitivos (assets/icon_valorant.jpg e assets/icon_cs2.jpg): `1×16GB: 1% Low 78 FPS` vs `2×8GB: 1% Low 134 FPS` (`+30% a +50% estabilidade`).
VO: "Em jogos competitivos como Valorant e Counter Strike, só isso muda até trinta por cento da estabilidade dos seus quadros."

[20.5–30.0s] PROVA NO APP REAL — fundo escuro Cyber HUD com zoom guiado e lupa óptica em assets/vortex_engine_ui.jpg destacando o alerta vermelho real "Memória em Single-Channel" e "RAM operando abaixo do nominal"
VO: "Por isso o nosso aplicativo detecta em segundos se a sua memória tá em canal único ou rodando abaixo da velocidade real — sem você precisar abrir o gabinete."

[30.0–38.0s] CTA — logo VORTEX TUNE + botão "COMENTA RAM" + badge "MANDA PRO AMIGO QUE MONTOU PC ✈️"
VO: "Manda esse vídeo pro amigo que tá comprando peça agora. Quer rodar esse raio-xis de graça no seu computador? Comenta RAM aqui que eu te mando o link no privado."

LEGENDAS: PT-BR terço superior (top: 6%–16%) após o hook, CAIXA ALTA ExtraBold, 1–5 palavras, blur→nítido 120ms.
EFEITOS SONOROS: impacto hook, iris wipe, efeito trânsito/fluxo suave, impact nas barras, som scanner na lupa do app, toque CTA.
ENTREGA: renderizar SDR via HyperFrames, extrair contact sheet + keybeats e auditar no vertical-motion-qa até VERDICT: PASS.
```

**Legenda pronta (Rewatch + ManyChat `RAM`):**
> 1×16GB NÃO entrega o mesmo desempenho que 2×8GB — mesmo sendo "16GB" nos dois casos!
>
> **COMO CONFERIR SE SEU PC ESTÁ EM DUAL-CHANNEL AGORA:**
> 1. Se for Desktop com 4 slots: os 2 pentes devem estar nos slots **A2 e B2** (2º e 4º contando da CPU), nunca colados lado a lado!
> 2. Se for Notebook gamer com 1 pente de 8GB ou 16GB: adicionar o 2º pente compatível é o **upgrade de maior ganho de FPS por real gasto**.
> 3. Mesmo com 2 pentes, confira na BIOS se o **XMP / EXPO** está ativado!
>
> ✈️ **Manda pro seu amigo** que montou PC com 1 pente só!
> 💬 Comenta **RAM** pra rodar o Raio-X grátis do VORTEX ENGINE e checar sua memória em 30s.
>
> `#memoriaram #pcgamer #notebookgamer #fpsboost #vortextune`

---

### PROMPT #07 — "O modo secreto de energia do Windows 11 que trava seu processador" *(Adaptação do Viral de 627k do `@mecefps` com Só 5k Seguidores!)*

```text
Crie um Reels vertical 9:16 (720×1280 @ 30fps, ~34s) para a VORTEX TUNE (@vortextune.gg) usando o plugin vertical-motion-studio.

TEMA: "O plano de energia secreto do Windows que destrava seu processador" (baseado no formato ultracurto + legenda rewatch do @mecefps que fez 627k com 5k seguidores)
ARQUÉTIPO: F (Screencast Tutorial Cinético "Salva pra Fazer") + E (Gancho visual de CPU dormindo).
IDENTIDADE: paleta Esports Tactical (#0A0B0E, #13161E, #FF3B1D, #FF2A4B, #00E676, #D9FF00), logo em vortex-tune-brand/logo-vortex-tune-perfil-instagram.png.
VOZ: en-US-AvaMultilingualNeural (take único contínuo), rate "+10%", trilha assets/archive_kosmorider_night.mp3 em espectro completo (volume 0.18, sem lowpass) + efeitos sonoros limpos.

REGRAS DE NARRAÇÃO (OBRIGATÓRIAS):
- Números por extenso ("dez segundos", "cem por cento").
- Escrever "Vórtex Túni" no TTS e "privado" em vez de "Direct".
- Auditar áudios via read_file antes de mixar.

ROTEIRO POR CENA:
[0.0–3.2s] HOOK — fundo escuro #0A0B0E com grid tático
Visual: 1 objeto central — assets/hardware_cpu_3d.jpg com badge pulsante "MODO ECONOMIA OCULTO 💤" e clock caindo de `4.6 GHz → 2.1 GHz`.
Tipografia sanduíche: acima "O WINDOWS ESCONDE" / abaixo "ESSE MODO DE ENERGIA".
VO: "O Windows esconde um plano de energia feito pra evitar que o seu processador durma no meio da partida."

[3.2–4.2s] QUEBRA — hard-cut com flash tático para janela do Terminal / Prompt de Comando (Admin) recortada sobre fundo escuro com vinheta.

[4.2–16.0s] TUTORIAL RÁPIDO — tela real simulada do CMD + Painel de Controle com cursor/teclado Foley:
1) Abrir Prompt como Administrador
2) Digitar comando destacado em verde #D9FF00: `powercfg -duplicatescheme e9a42b02-d5df-448d-aa00-03f14749eb61` + Enter
3) Abrir `powercfg.cpl` → surge nova opção **"Desempenho Máximo"** (Ultimate Performance) → clique verde #00E676!
VO: "Pra liberar em dez segundos: abre o terminal como administrador, cola o comando que deixei pronto aqui na legenda e aperta enter. Depois abre as opções de energia e ativa o modo Desempenho Máximo."

[16.0–22.5s] ALERTA DE ENGENHARIA (DIFERENCIAL CIÊNCIA DA COMPUTAÇÃO) — card laranja #FF3B1D / escuro
Visual: ícone Desktop (✅ Usar direto) vs Notebook na bateria (⚠️ Usar só na tomada!).
VO: "Atenção técnica: em computador de mesa pode deixar sempre ligado. Já em notebook, use apenas conectado na tomada pra não drenar a bateria."

[22.5–34.0s] CARD SALVA + LEGENDA REWATCH + CTA — card apontando para a legenda ("COPIE O COMANDO NA LEGENDA 👇") + logo VORTEX TUNE + botão "COMENTA ENERGIA"
VO: "Salva pra não perder o comando que tá escrito aqui embaixo e manda pro amigo que sofre com queda de desempenho. Quer os outros quinze ajustes automáticos? Comenta energia que eu te mando o raio-xis grátis da Vórtex Túni no privado."

LEGENDAS: PT-BR terço superior (top: 6%–16%) após o hook, CAIXA ALTA ExtraBold, 1–5 palavras, blur→nítido 120ms.
EFEITOS SONOROS: impacto hook, som de teclado mecânico digitando comando, enter forte, clique verde, chime final.
ENTREGA: renderizar SDR via HyperFrames, extrair contact sheet + keybeats e auditar no vertical-motion-qa até VERDICT: PASS.
```

**Legenda pronta (Hack Rewatch estilo MECEFPS + ManyChat `ENERGIA`):**
> **COPIE O COMANDO AQUI (salva pra fazer depois):** 👇
>
> `powercfg -duplicatescheme e9a42b02-d5df-448d-aa00-03f14749eb61`
>
> **PASSO A PASSO + 5 EXTRAS DE ENERGIA (lê até o final):**
> 1. Menu Iniciar > digita `cmd` > **Executar como Administrador**
> 2. Cola o comando acima e dá **Enter**
> 3. Aperta `Win + R` > digita `powercfg.cpl` > **Enter**
> 4. Expande "Mostrar planos adicionais" > seleciona **Desempenho Máximo**
> 5. Vai em "Alterar configurações do plano" > Avançadas > **USB suspensão seletiva: Desativado**
> 6. **PCI Express > Gerenciamento de energia: Desligado**
> 7. ⚠️ **Notebook:** use somente conectado na tomada!
>
> ✈️ **Manda pro amigo** cujo PC dá travadinha do nada no meio da trocação!
> 💬 Comenta **ENERGIA** pra receber o Raio-X grátis da VORTEX TUNE no Direct.
>
> `#windows11 #fpsboost #otimizacaopc #pcgamer #vortextune`

---

### PROMPT #08 — "Sou formado em Ciência da Computação e parei de ver gamers caindo em pack de `.bat`" *(Autoridade Única da VORTEX TUNE!)*

```text
Crie um Reels vertical 9:16 (720×1280 @ 30fps, ~42s) para a VORTEX TUNE (@vortextune.gg) usando o plugin vertical-motion-studio.

TEMA: "Cientista da Computação expõe o perigo dos packs de scripts .bat da internet"
ARQUÉTIPO: A (Dark Neon Editorial com aberração cromática sutil e rack-focus) + B (Cyber-FinTech HUD com Raio-X VORTEX).
IDENTIDADE: paleta Esports Tactical (#0A0B0E, #13161E, #FF3B1D, #FF2A4B, #00E676, #D9FF00), logo em vortex-tune-brand/logo-vortex-tune-perfil-instagram.png.
VOZ: en-US-AvaMultilingualNeural (take único contínuo), rate "+10%", trilha assets/archive_kosmorider_night.mp3 em espectro completo (volume 0.18, sem lowpass) + efeitos sonoros limpos.

REGRAS DE NARRAÇÃO (OBRIGATÓRIAS):
- Números por extenso ("noventa por cento", "um clique").
- Escrever "Vórtex Túni" no TTS e "privado" no lugar de "Direct".
- Trocar ".bat" no TTS por "arquivos de comando baixados do YouTube" para zero erro de pronúncia!
- Auditar os áudios via read_file antes de mixar.

ROTEIRO POR CENA:
[0.0–3.5s] HOOK — fundo escuro #0A0B0E com grid sutil e brilho vermelho de alerta
Visual: 1 objeto central — janela de terminal preto suspeito "FPS_BOOST_1000.bat" piscando em vermelho #FF2A4B com cadeado quebrado.
Tipografia sanduíche: acima "PARE DE RODAR" / abaixo "PACKS DE FPS GRÁTIS".
VO: "Eu sou formado em Ciência da Computação... e fico assustado com o que esses arquivos de comando baixados do YouTube fazem no seu computador."

[3.5–4.5s] QUEBRA — Rack-focus cinematográfico + carimbo inclinado vermelho "QUEBRA O WINDOWS".

[4.5–14.5s] A PROVA TÉCNICA — fundo escuro Cyber HUD com 3 linhas de código destacadas em vermelho aparecendo com blur→nítido:
- `bcdedit /set useplatformclock true` → "PIORA LATÊNCIA EM CPUs MODERNAS!"
- `sc config wuauserv start= disabled` → "QUEBRA WINDOWS UPDATE & STORE!"
- `Windows Lite Pirata` → "BRECHA DE SEGURANÇA + ERRO NO VANGUARD!"
VO: "Noventa por cento desses pacotes só copiam comandos antigos de dez anos atrás. Eles desligam a segurança do sistema, quebram atualizações e podem até impedir seus jogos competitivos de abrir."

[14.5–22.0s] TROCA DE COR — fundo claro radial (#F4F6FA) limpo e científico
Visual: diagrama limpo "ENGENHARIA REAL DE PERFORMANCE": 3 pilares verdes (`1. Diagnóstico sem alterar nada` · `2. Cofre de Backup 1 Clique` · `3. Compatível com Anti-Cheat`).
VO: "Otimização de verdade não é apagar metade do sistema às cegas. É medir o que realmente tá gargalando a sua máquina e aplicar apenas ajustes seguros e reversíveis."

[22.0–33.0s] REVELAÇÃO DO SOFTWARE — zoom 3D em assets/vortex_engine_ui.jpg destacando o selo "MODO SOMENTE-LEITURA" + "COFRE DE BACKUP" + "4 ANTI-CHEATS VERIFICADOS"
VO: "Foi por isso que eu criei a Vórtex Túni: um aplicativo que faz primeiro um raio-xis completo somente leitura, verifica os sistemas de proteção dos seus jogos e cria backup automático antes de mexer em qualquer linha."

[33.0–42.0s] CTA — logo VORTEX TUNE + botão "COMENTA VORTEX" + badge "MANDA PRO AMIGO QUE BAIXA PACK DE FPS ✈️"
VO: "Manda esse alerta pro amigo que baixa qualquer pacote de FPS da internet. Quer testar o raio-xis seguro e gratuito no seu computador? Comenta Vórtex aqui que eu te mando no privado."

LEGENDAS: PT-BR terço superior (top: 6%–16%) após o hook, CAIXA ALTA ExtraBold, 1–5 palavras, blur→nítido 120ms.
EFEITOS SONOROS: impacto grave no hook, glitch sutil no terminal vermelho, whoosh para o fundo claro científico, chime limpo no software, toque CTA.
ENTREGA: renderizar SDR via HyperFrames, extrair contact sheet + keybeats e auditar no vertical-motion-qa até VERDICT: PASS.
```

**Legenda pronta (Rewatch + ManyChat `VORTEX`):**
> Antes de rodar qualquer `.bat` ou "Windows Lite" do YouTube no seu PC, lê isso:
>
> **3 COISAS QUE PACKS COPIADOS QUEBRAM NO SEU PC:**
> ❌ Desativam serviços essenciais do Windows Update / Microsoft Store
> ❌ Aplicam comandos antigos (`useplatformclock`, `disabledynamictick`) que **aumentam** o input lag em CPUs modernas
> ❌ Quebram requisitos de **Secure Boot / TPM / HVCI** exigidos por **Vanguard (Valorant)** e **FACEIT**
>
> ✅ Na **VORTEX TUNE**, você roda primeiro o **Raio-X Somente-Leitura grátis**, vê exatamente o que tem de errado no seu hardware e todo ajuste fica protegido no **Cofre de Backup 1 Clique**.
>
> ✈️ **Salva e manda pro amigo** que já quase quebrou o Windows baixando "pack +500 FPS"!
> 💬 Comenta **VORTEX** que eu te envio o Raio-X grátis no Direct.
>
> `#cienciadacomputacao #pcgamer #otimizacaopc #valorantbrasil #vortextune`

---

### PROMPT #09 — "POV: Cliente ia gastar R$ 2.500 em peça nova, mas era só isso" *(Adaptação do Formato #1 do `@tweaksbw` — 121k Views!)*

```text
Crie um Reels vertical 9:16 (720×1280 @ 30fps, ~38s) para a VORTEX TUNE (@vortextune.gg) usando o plugin vertical-motion-studio.

TEMA: "POV: Cliente ia gastar dois mil e quinhentos reais em upgrade, mas o gargalo era só configuração"
ARQUÉTIPO: D (Palco Arquitetônico / Split-Screen "Ação do Cliente + Impacto na Máquina") + B (Telemetria HUD).
IDENTIDADE: paleta Esports Tactical (#0A0B0E, #13161E, #FF3B1D, #FF2A4B, #00E676, #D9FF00), logo em vortex-tune-brand/logo-vortex-tune-perfil-instagram.png.
VOZ: en-US-AvaMultilingualNeural (take único contínuo), rate "+10%", trilha assets/archive_kosmorider_night.mp3 em espectro completo (volume 0.18, sem lowpass) + efeitos sonoros limpos.

REGRAS DE NARRAÇÃO (OBRIGATÓRIAS):
- Números por extenso ("dois mil e quinhentos reais", "trinta e seis", "noventa e quatro", "oitenta e quatro", "cento e sessenta e cinco").
- Escrever "Vórtex Túni" no TTS e "privado" no lugar de "Direct".
- Auditar áudios via read_file antes de mixar.

ROTEIRO POR CENA:
[0.0–3.5s] HOOK — fundo escuro arquitetônico #0A0B0E com balão real estilizado de Direct/WhatsApp flutuando em 3D (Pop-Out):
"Mano, vou ter que trocar meu notebook / placa, tá rodando a 80 FPS travando tudo 😭"
Tipografia sanduíche: acima "ELE IA GASTAR R$ 2.500" / abaixo "MAS ERA SÓ ISSO".
VO: "Um cliente chegou desesperado querendo gastar dois mil e quinhentos reais em peça nova porque o jogo não saía de oitenta quadros."

[3.5–4.5s] QUEBRA — Rack-focus + carimbo verde volt #D9FF00 "ESPERA AÍ! ⚡".

[4.5–14.5s] SPLIT-SCREEN DIAGNÓSTICO — topo: janela real assets/vortex_engine_ui.jpg mostrando Vortex Score "36" e 5 alertas vermelhos; base: checklist acendendo em tempo real:
1) `Memória capada abaixo do clock`
2) `GameDVR gravando no fundo`
3) `6 programas pesados (Armoury Crate / OneDrive) comendo CPU`
4) `Rede com economia de energia gerando picos de ping`
VO: "Antes de ele gastar um real, rodamos o raio-xis da Vórtex Túni. Em trinta segundos a nota deu trinta e seis: memória capada, captura oculta, seis programas pesados e placa de rede em modo economia."

[14.5–23.5s] TRANSFORMAÇÃO CINÉTICA — fundo escuro HUD com contadores/odômetros girando ao vivo:
- Vortex Score: `36 → 94` (vermelho para verde #00E676)
- FPS real no jogo: `84 FPS → 165 FPS`
- Temperatura: `-12°C`
VO: "Depois de limpar os gargalos, calibrar a energia e ajustar a placa de vídeo, a nota saltou pra noventa e quatro e o mesmo computador foi de oitenta e quatro pra cento e sessenta e cinco quadros por segundo."

[23.5–30.0s] IMPACTO FINANCEIRO — fundo verde/escuro tático com card grande: "ECONOMIA REAL: R$ 2.500 EM PEÇA NOVA"
VO: "Ele economizou dois mil e quinhentos reais simplesmente destravando o desempenho pelo qual já tinha pago."

[30.0–38.0s] CTA — logo VORTEX TUNE + botão "COMENTA DIAGNOSTICO" + badge "MANDA PRO AMIGO QUE QUER TROCAR DE PC ✈️"
VO: "Antes de trocar de computador ou placa de vídeo, testa primeiro o que tá segurando o seu. Comenta diagnóstico aqui que eu olho a sua máquina no privado."

LEGENDAS: PT-BR terço superior (top: 6%–16%) após o hook, CAIXA ALTA ExtraBold, 1–5 palavras, blur→nítido 120ms.
EFEITOS SONOROS: som notificação mensagem no hook, impacto carimbo, ticks rápidos nos alertas, odômetro acelerando, acorde vitória no 165 FPS, toque CTA.
ENTREGA: renderizar SDR via HyperFrames, extrair contact sheet + keybeats e auditar no vertical-motion-qa até VERDICT: PASS.
```

**Legenda pronta (Rewatch + ManyChat `DIAGNOSTICO`):**
> Antes de gastar R$ 2.500 trocando placa de vídeo ou notebook, confira se o seu hardware atual não está apenas **sufocado por configuração**.
>
> **OS 4 GARGALOS QUE MAIS ROUBAM FPS EM PCS E NOTEBOOKS BONS:**
> 1. Memória RAM rodando abaixo do clock nominal (ou em Single-Channel)
> 2. Bloatwares de fábrica (Armoury Crate, softwares OEM, telemetria) gerando picos de latência DPC
> 3. GameDVR + overlays comendo VRAM em segundo plano
> 4. Thermal throttling derrubando o clock da CPU/GPU após 10 minutos de partida
>
> ✈️ **Manda pro amigo** que tá quase comprando placa nova achando que o PC dele ficou fraco!
> 💬 Comenta **DIAGNOSTICO** que eu te chamo no Direct pra fazer o Raio-X grátis da sua máquina.
>
> `#pcgamer #notebookgamer #antesedepois #fpsboost #vortextune`

---

### PROMPT #10 — "Raio-X do seu PC em 30 segundos (VORTEX TUNE ENGINE v1.0)" *(Vídeo de Conversão Direta / Fixado no Perfil!)*

```text
Crie um Reels vertical 9:16 (720×1280 @ 30fps, ~38s) para a VORTEX TUNE (@vortextune.gg) usando o plugin vertical-motion-studio.

TEMA: "Faça o Raio-X do seu PC em trinta segundos de graça — Tour Oficial VORTEX TUNE ENGINE"
ARQUÉTIPO: B (Cyber-FinTech Dark HUD + Cards Liquid Glass) + F (Demo guiada do software real).
IDENTIDADE: paleta Esports Tactical (#0A0B0E, #13161E, #FF3B1D, #FF2A4B, #00E676, #D9FF00), logo em vortex-tune-brand/logo-vortex-tune-perfil-instagram.png.
VOZ: en-US-AvaMultilingualNeural (take único contínuo), rate "+10%", trilha assets/archive_kosmorider_night.mp3 em espectro completo (volume 0.18, sem lowpass) + efeitos sonoros limpos.

REGRAS DE NARRAÇÃO (OBRIGATÓRIAS):
- Números por extenso ("trinta segundos", "zero", "cem", "um clique").
- Escrever "Vórtex Túni" no TTS e "privado" no lugar de "Direct".
- Auditar áudios via read_file antes de mixar.

ROTEIRO POR CENA:
[0.0–3.5s] HOOK — fundo escuro #0A0B0E com grid isométrico de canto e brilho laranja #FF3B1D
Visual: 1 objeto central — mockup 3D da tela real assets/vortex_engine_ui.jpg com anel do "VORTEX SCORE" girando e escaneando.
Tipografia sanduíche: acima "DESCUBRA EM 30s" / abaixo "O QUE TRAVA SEU PC".
VO: "Quer descobrir em trinta segundos exatamente o que tá roubando o desempenho do seu computador, sem pagar nada e sem risco?"

[3.5–4.5s] QUEBRA — Zoom 3D rápido para dentro da interface real de assets/vortex_engine_ui.jpg com flash verde #00E676.

[4.5–15.0s] TOUR GUIADO EM 3 ZOOMS COM LUPA ÓPTICA sobre assets/vortex_engine_ui.jpg:
- Zoom 1 (Vortex Score 0→100): "Nota real da sua máquina"
- Zoom 2 (Alertas Vermelhos): "Memória, Captura, Rede e Bloatware separados entre o que o App corrige e o que é BIOS"
- Zoom 3 (Segurança & Anti-Cheats): "Verifica Vanguard, Easy Anti-Cheat e BattlEye"
VO: "Eu desenvolvi o aplicativo da Vórtex Túni pra rodar primeiro em modo somente leitura. Ele não altera nada sem sua permissão: apenas dá uma nota de zero a cem e lista cada gargalo real de memória, rede, sistema e placa-mãe."

[15.0–23.0s] QUEBRA DE MEDO (CONFIANÇA TOTAL) — 3 badges 3D Liquid Glass entrando em cascata:
1) ✅ `MODO SOMENTE-LEITURA GRÁTIS`
2) ✅ `COFRE DE BACKUP 1 CLIQUE`
3) ✅ `100% COMPATÍVEL COM ANTI-CHEATS`
VO: "Tudo pensado com engenharia de verdade: cem por cento compatível com jogos competitivos e com cofre de backup pra desfazer qualquer ajuste em um clique."

[23.0–30.5s] DUO PACK + VITALÍCIO — card tático comparativo: "RAIO-X: R$ 0 · VERSÃO PRO: VITALÍCIO (SEM MENSALIDADE) · DUO PACK PRA VOCÊ E SEU AMIGO"
VO: "Você testa o raio-xis de graça, e se quiser destravar a otimização completa, não existe mensalidade."

[30.5–38.0s] CTA — logo VORTEX TUNE + botão pulsando "COMENTA RAIOX"
VO: "Comenta raio-xis aqui embaixo agora que eu te mando o link oficial no privado pra você descobrir qual é a nota do seu computador."

LEGENDAS: PT-BR terço superior (top: 6%–16%) após o hook, CAIXA ALTA ExtraBold, 1–5 palavras, blur→nítido 120ms.
EFEITOS SONOROS: som scanner futurista no hook, whoosh zoom 3D, cliques suaves nos 3 zooms, chime de segurança nos badges, toque CTA.
ENTREGA: renderizar SDR via HyperFrames, extrair contact sheet + keybeats e auditar no vertical-motion-qa até VERDICT: PASS.
```

**Legenda pronta (Fixar no Perfil + ManyChat `RAIOX`):**
> **Qual é o Vortex Score do seu PC hoje? (0 a 100)** ⚡
>
> O **VORTEX TUNE ENGINE** faz um diagnóstico completo em 30 segundos **em Modo Somente-Leitura (R$ 0)** — sem alterar nada no seu sistema antes de você autorizar:
> ✅ Mostra sua nota real de performance (**Vortex Score**)
> ✅ Detecta gargalos de **RAM (Single-Channel / XMP desligado)**, **GameDVR**, **Rede (EEE/RSC)** e **Bloatwares de alto DPC**
> ✅ Verifica compatibilidade com **Vanguard, FACEIT, VAC e EAC**
> ✅ Na versão Pro: **Cofre de Backup 1 Clique** e pagamento **Vitalício (sem mensalidade!)**
>
> ✈️ **Manda pro seu duo** pra ver quem tira a maior nota no Raio-X!
> 💬 Comenta **RAIOX** que eu te envio o download seguro no Direct agora.
>
> `#vortextune #pcgamer #fpsboost #otimizacaopc #valorantbrasil`

---

## 4. Ordem Sugerida de Publicação (Primeiros 10 Dias para Máxima Explosão)

| Dia | Prompt | Papel Estratégico no Funil | Palavra ManyChat |
| :--- | :--- | :--- | :--- |
| **Dia 1** | **Prompt #01** (Discord destruindo FPS — 8,4M format) | **Explosão de Alcance + Envios pro Duo** | `DISCORD` |
| **Dia 2** | **Prompt #08** (Cientista da Computação vs `.bat`) | **Autoridade + Confiança (fixar no perfil!)** | `VORTEX` |
| **Dia 3** | **Prompt #02** (90% nunca desligam GameDVR — 8,1M format) | **Explosão de Comentários ManyChat** | `FIX` |
| **Dia 4** | **Prompt #10** (Raio-X 30s — Tour VORTEX ENGINE) | **Conversão Direta para Download do App** | `RAIOX` |
| **Dia 5** | **Prompt #06** (1×16GB vs 2×8GB + print do App) | **Educação + Desejo pelo Diagnóstico** | `RAM` |
| **Dia 6** | **Prompt #03** (Comprou PC Gamer? 4 configs — 3,9M format) | **Salvamentos + Alcance Novo Público** | `CHECKLIST` |
| **Dia 7** | **Prompt #09** (POV economizou R$ 2.500 — 121k format) | **Conversão High-Ticket (Plano Pro + BIOS)** | `DIAGNOSTICO` |
| **Dia 8** | **Prompt #04** (Steam nerfando FPS — 2,6M format) | **Explosão de Alcance CS2/Steam** | `STEAM` |
| **Dia 9** | **Prompt #07** (Modo secreto energia — 627k rewatch hack) | **Hack de Rewatch + Explosão de Leads** | `ENERGIA` |
| **Dia 10** | **Prompt #05** (Overclock queima PC? — 2,1M–4,7M format) | **Desejo pelo Plano Pro + BIOS (R$ 167–197)** | `BIOS` |
