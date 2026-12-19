# Padrão Permanente de Narração PT-BR, Dublagem Natural e Mixagem de Estúdio (VORTEX TUNE)

> **REGRA OBRIGATÓRIA:** Antes de gerar qualquer áudio/vídeo para o usuário, leia e aplique 100% destas especificações extraídas das versões aprovadas (*Apresentação v2*, *Notebook*, *CPU Viral*, *Antes vs Depois corrigido* e *144Hz corrigido v3*) para evitar voz robótica, cortes secos ou desvios de idioma.

---

## 1. Sintetizador & Prosa Natural (Fim da Voz Robótica!)

* **Voz Oficial Aprovada:** **`en-US-AvaMultilingualNeural`** (`AUDIO_24KHZ_96KBITRATE_MONO_MP3`, `wordBoundaryEnabled: true`) — engine neural *Multilingual* de nova geração que entrega timbre humano, quente e expressivo em português brasileiro (substitui `pt-BR-ThalitaMultilingualNeural`, pois a Microsoft removeu a Thalita do catálogo público e passou a redirecioná-la silenciosamente byte-a-byte para a voz robótica antiga `pt-BR-FranciscaNeural`!).
  * Alternativa masculina natural se o usuário pedir voz de homem: `en-US-AndrewMultilingualNeural`.
  * ❌ **NUNCA** usar `pt-BR-ThalitaMultilingualNeural` (cai silenciosamente na Francisca robótica!), `pt-BR-FranciscaNeural` ou `pt-BR-AntonioNeural`.
* **Velocidade & Tom:** `rate: "+10%"` (faixa aprovada: `+8%` a `+12%`), `pitch: "+0Hz"`.
  * ❌ **PROIBIDO** usar `+18%` em takes novos (causa engolimento de vogais e distorção).
* **REGRA DE OURO — TAKE ÚNICO CONTÍNUO (`scriptText.join(" ")`):**
  * **NUNCA** fatiar o roteiro em 8–10 chamadas TTS isoladas coladas com `atrim`/`afade`/silêncio artificial. Isso destrói a prosódia neural e faz cada frase soar como anúncio robótico frio!
  * Gere o roteiro inteiro em **1 único fluxo contínuo (`scriptText.join(" ")`)** para a IA construir respiração, curva de entonação e ritmo humano real entre as frases.
  * Só gere takes isolados para **substituir cirurgicamente** um trecho específico se houver erro pontual de pronúncia na auditoria auditiva.
* **Escrita Falada de Criador (NUNCA redação institucional):**
  * Use frases curtas, coloquiais e expressivas (`"Calma, não troca de peça ainda!"`, `"Já manda pro amigo que tá..."`, `"tá"`, `"pra"`).
  * Use exclamações (`!`), perguntas (`?`) e vírgulas naturais para guiar emoção na voz neural.
* **Higiene Fonética PT-BR (Zero Sotaque Estrangeiro / Espanhol):**
  * Escrever **todos os números por extenso** (`"dois mil e quinhentos"`, `"cento e sessenta e cinco"`).
  * Escrever a marca como **`"Vórtex Túni"`** (ou `"Vórtex"`) no texto do TTS; nunca `"Vortex Tune Engine"` em inglês puro.
  * Evitar termos soltos em inglês que possam puxar pronúncia americana na voz Multilingual: usar **`"privado"`** em vez de `"Direct"`, **`"cópia de segurança"`** em vez de `"backup"`, **`"computador"`** em vez de `"PC"` antes de siglas.

---

## 2. Mixagem Estéreo Aprovada (Quente, Envolvente e Sem Metalização)

* **Voz (`[vo]`):**
  ```text
  [0:a]aformat=channel_layouts=stereo,highpass=f=75,acompressor=threshold=-16dB:ratio=3:attack=5:release=60,volume=1.38[vo]
  ```
  * ❌ **PROIBIDO** aplicar `equalizer=f=3200:g=2.5` (realça ressonância metálica/robótica de TTS 24kHz!).
* **Trilha Synthwave (`assets/archive_kosmorider_night.mp3` — `[bgm]`):**
  ```text
  [1:a]aformat=channel_layouts=stereo,volume=0.18,afade=t=in:st=0:d=0.5,afade=t=out:st=END-1.6:d=1.6[bgm]
  ```
  * ❌ **PROIBIDO** aplicar `lowpass=f=4500` ou abaixar a trilha abaixo de `0.14` — trilha abafada/baixa demais deixa a voz TTS seca e robótica. Mantenha entre **`0.15` e `0.20`** em espectro completo!
* **Efeitos Sonoros Foley (`[sfx]`):**
  * Volume moderado (`0.55–0.70`), aplicados **somente em momentos-chave reais** (hook, carimbo, clique de UI, odômetro/vitória, CTA) — nunca empilhar *whoosh* alto entre todas as frases.
* **Master Final:** `amix=inputs=3:duration=first:dropout_transition=0:normalize=0,alimiter=limit=0.95` → `48000 Hz`, estéreo, `192k`.

---

## 3. Auditoria Auditiva Obrigatória (Antes de Renderizar!)

1. Ouvir o **`vo_raw.mp3` completo** via `read_file` conferindo naturalidade, emoção, ausência de pausa mecânica e pronúncia PT-BR pura (especialmente na marca e no CTA).
2. Ouvir o **`master_audio.mp3` mixado** via `read_file` antes de disparar o HyperFrames para confirmar equilíbrio quente entre voz, trilha (`0.18`) e SFX.
3. Somente após aprovação auditiva, sincronizar `index.html` aos timestamps reais de `word_timings.json` e renderizar em SDR Rec.709.
