# 07 — Manual Técnico Interno (SOP): Engenharia de BIOS, Undervolt, RAM & Benchmark Científico VORTEX TUNE

> **Para que serve este manual:** Este é o **Procedimento Operacional Padrão (SOP)** da VORTEX TUNE para entregar atendimentos **1-a-1 de ticket alto (`Plano Pro + BIOS R$ 167–197` e `Vortex Elite R$ 347`)** em **45 a 60 minutos**, com **risco zero de quebrar o PC do cliente**, **prova científica irrefutável de ganho** (`CapFrameX` + `PresentMon` + `LatencyMon` + `HWiNFO64`) e **material pronto de Antes/Depois** para viralizar no `@vortextune.gg`.
>
> *Baseado nos padrões de engenharia dos maiores especialistas mundiais auditados nesta pesquisa: `FrameChasers`, `FR33THY`, `Buildzoid (Actually Hardcore Overclocking)`, `TunedPC`, `Optimum Tech` e `TecLab`.*

---

## Visão Geral do Atendimento em 5 Fases (Cronograma de 55 Minutos)

| Fase | Tempo | Objetivo | Ferramentas Principais |
| :--- | :---: | :--- | :--- |
| **Fase 0 — Triagem & Blindagem de Segurança** | 5 min | Garantir rollback 100%, evitar bloqueio de BitLocker e mapear o hardware | `VORTEX ENGINE` (Raio-X), Ponto de Restauração, `manage-bde`, foto da BIOS |
| **Fase 1 — Benchmark Científico "ANTES"** | 8 min | Registrar linha de base real (**Regra dos 3**) — sem achismo | `CapFrameX` (`PresentMon`), `LatencyMon`, `HWiNFO64` |
| **Fase 2 — Engenharia de BIOS / UEFI & Memória** | 15 min | Destravar largura de banda, clocks efetivos, microcode e Curve Optimizer | Chamada de vídeo no celular apontada pra BIOS + `ZenTimings` / `CPU-Z` |
| **Fase 3 — GPU Undervolt & Remoção de Bloatware OEM** | 12 min | Eliminar thermal throttling (-8°C a -15°C) e processos de alto DPC | `MSI Afterburner (Ctrl+F)`, `G-Helper`, `Lenovo Legion Toolkit`, `NVCleanstall` |
| **Fase 4 — Windows, Rede & Kernel Limpo** | 8 min | Aplicar perfil VORTEX Pro preservando Anti-Cheats e Windows Update | `VORTEX TUNE ENGINE PRO`, `MSI Mode Util v3`, `NVProfileInspector` |
| **Fase 5 — Validação "DEPOIS", Estresse & Laudo** | 10 min | Provar estabilidade (zero erro WHEA) e entregar Laudo + Card de Stories | `CapFrameX`, `LatencyMon`, `OCCT` (rápido) + Event Viewer (`WHEA ID 18`) |

---

## FASE 0 — Blindagem de Segurança & Pré-Checklist (5 min — INEGOCIÁVEL!)

> **Regra #1 de um Cientista da Computação:** Nunca mexa em BIOS ou registro antes de garantir retorno em 2 minutos.

1. **Triagem prévia (antes da call):** O cliente já rodou o Raio-X Grátis e colou no Discord/WhatsApp: CPU, Placa-Mãe + versão da BIOS, GPU, RAM (modelo/pentes/MHz), Notebook ou Desktop e jogo principal.
2. **VERIFICAR BITLOCKER ANTES DE MEXER EM BIOS/TPM (Salva-vidas!):**
   * Rodar no terminal (Admin): `manage-bde -status`
   * **Se a criptografia BitLocker estiver ATIVA:** exigir que o cliente salve/anote a **Chave de Recuperação** na conta Microsoft (`account.microsoft.com/devices/recoverykey`) ou desative a proteção temporariamente antes de atualizar BIOS ou alterar Secure Boot/TPM! *(Amadores ignoram isso e trancam o Windows do cliente na tela azul do BitLocker!)*
3. **Backup & Rollback:**
   * Criar **Ponto de Restauração do Windows** (`VORTEX-PRE-SESSION`) + ativar **Cofre de Backup** dentro do `VORTEX TUNE ENGINE`.
   * Na BIOS (Fase 2): salvar o perfil atual de fábrica em `User Profile 1 — STOCK` (ou tirar foto com o celular) antes de qualquer alteração.
4. **Checagem Anti-Cheat:** Confirmar se o cliente joga **Valorant (`Vanguard`)**, **FACEIT** ou **CS2/Fortnite** → **NUNCA desligar TPM 2.0 nem Secure Boot** nesses PCs!

---

## FASE 1 — Protocolo Científico de Benchmark "ANTES" (Regra dos 3 — 8 min)

> **Por que isso justifica cobrar R$ 167–R$ 347:** Concorrentes baratos olham pro canto da tela e dizem "subiu de 200 pra 250!". Você mede **Frametime real, 1% Low, 0.1% Low, DPC Latency e Temperatura**, eliminando placebo.

### 1.1 `CapFrameX` (Baseado em Intel PresentMon — Métrica de Ouro)
* Configurar gravação de **60 segundos** no mesmo cenário determinístico (ex.: `CS2 FPS Benchmark Workshop map`, `Valorant The Range / Deathmatch rota fixa`, `Fortnite Replay salvo` ou benchmark embutido).
* **Regra dos 3 (ou 2 execuções rápidas na call de 60 min):** descartar o 1º carregamento de shaders e registrar a mediana estável:
  * **FPS Médio (`Avg`)**
  * **`1% Low` (P1)** — *métrica mais importante de fluidez!*
  * **`0.1% Low` (P0.1)** — *detecta microstutters na trocação!*
  * **`P95 / P99 Frametime (ms)`** e **% de Stuttering**.

### 1.2 `LatencyMon` (Latência de Kernel / DPC / ISR — 2 min)
* Rodar por 2 minutos em uso leve/com Discord aberto (sem jogo rodando) para flagrar os culpados reais de engasgo:
  * **`Highest measured interrupt to process latency (µs)`:** Meta ideal após otimização: **< 200–400 µs** (verde).
  * **Principais drivers vilões observados:** `nvlddmkm.sys` (GPU/driver/MSI Mode/energia), `ndis.sys` / `tcpip.sys` (driver de rede/Wi-Fi/EEE), `dxgkrnl.sys` (DirectX/overlays), `ACPI.sys` (OEM bloatware/BIOS/notebook).

### 1.3 `HWiNFO64` (Sensores — 1 min)
* Anotar os picos durante a cena de jogo:
  * **CPU Package Temp & Core Effective Clocks** (checar se `Thermal Throttling = YES`!)
  * **GPU Temp & Hot Spot Temp** (se `Hot Spot > 95°C–100°C` ou `GPU > 85°C`, está pedindo **Undervolt urgente**!)
  * **RAM Mode & Clock:** confirmar se está `Single-Channel` vs `Dual-Channel` e `MCLK / UCLK`.

---

## FASE 2 — Engenharia de BIOS / UEFI por Plataforma (15 min)

*(O cliente aponta a câmera do celular para o monitor na chamada do Discord enquanto você guia cada tela com clareza.)*

### 2.1 Checklist AMD AM4 (Ryzen 3000 / 5000) & AM5 (Ryzen 7000 / 9000)
1. **BIOS / AGESA atualizada?**
   * Só atualizar se estiver muito antiga (> 1 ano), com bug conhecido de fTPM stutter (AM4) ou instabilidade de boot/SoC (AM5). *(Nunca atualizar BIOS em dia de tempestade ou sem energia estável; em notebook, só com bateria > 50% + carregador conectado!)*
2. **Memória RAM (O Ganho #1 de 1% Low):**
   * Ativar **EXPO / DOCP / XMP** (Perfil 1).
   * **AM4 (DDR4 3200–3600 MT/s):** garantir `FCLK = MCLK` em 1:1 (ex.: DDR4-3600 → `FCLK = 1800 MHz`).
   * **AM5 (DDR5 6000 MT/s):** forçar **`UCLK DIV1 MODE = UCLK = MEMCLK`** (modo 1:1!) e **`FCLK = 2000 MHz`** (sweet spot de latência para 6000 MT/s; 2067–2100 MHz se estável).
   * **AM5 — Tempo de Boot:** deixar **Memory Context Restore (MCR) = Disabled** durante os testes de estabilidade; só reativar se tudo estiver 100% estável (junto com Power Down Enable se a placa exigir para evitar BSOD!).
3. **PCIe & GPU:**
   * **Above 4G Decoding = Enabled** + **Resizable BAR (Smart Access Memory) = Enabled**.
4. **CPU & Eficiência — PBO + Curve Optimizer (A Joia da Coroa AMD!):**
   * Entrar em `AMD Overclocking > Precision Boost Overdrive (PBO)`:
     * `PBO = Advanced`
     * `PBO Limits = Motherboard` (ou `Disabled` / PPT controlado em PCs com cooler box fraco!)
     * `Curve Optimizer = All Cores` → `Sign = Negative` → começar conservador em **`-15`** (ou **`-20`** em Ryzen 5000/7000/9000 bons; em chips **X3D**, `-15` a `-20` é quase universalmente estável e reduz drasticamente a temperatura, fazendo o chip cravar o boost máximo!).
     * *Nota Elite:* Para ajuste por núcleo (*Per-Core*), usar os **2 melhores núcleos (estrela no HWiNFO)** com offset menor (ex.: `-10` ou `-15`) e os demais em `-20` a `-25`, validando depois no **CoreCycler**!
5. **CPPC / C-States / Anti-Cheat:**
   * **Global C-States = Enabled** *(Atenção: em Ryzen modernos, desligar C-States impede boost máximo de 1–2 núcleos e aumenta calor! Só testar `Disabled` se houver problema específico de áudio/latência em bancada).*
   * **CPPC & CPPC Preferred Cores = Enabled** (essencial para o agendador do Windows 11 priorizar os núcleos certos, especialmente em Ryzen 9 Dual-CCD X3D!).
   * **fTPM / Secure Boot = Enabled** (100% pronto para Vanguard e FACEIT).

---

### 2.2 Checklist Intel 12ª / 13ª / 14ª Geração (LGA1700) & Core Ultra
1. **OBRIGATÓRIO em Intel 13ª e 14ª Geração (i5-13600K até i9-14900K):**
   * Conferir se a BIOS já tem **Microcode `0x129` / `0x12B` ou mais recente** (corrige o bug histórico de sobrevoltagem Vmin Shift que degrada chips 13ª/14ª Gen!). Orientar o cliente imediatamente — isso sozinho constrói autoridade absurda de engenheiro!
2. **Memória RAM:**
   * Ativar **XMP I** (perfil do fabricante da RAM).
   * **DDR4:** travar **`Memory Controller Gear Mode = Gear 1`** (até 3600 MHz — Gear 2 destrói a latência em jogos!).
   * **DDR5:** **`Gear 2`** (padrão ideal para DDR5 6000–7200 MT/s).
3. **Limites de Energia & Térmico (Fim do Throttling de 100°C!):**
   * Aplicar **Intel Default Settings / Performance Profile** (nunca deixar "Unlimited 4096W" em cooler mediano!).
   * Ajustar **PL1 / PL2** compatível com o cooler do cliente + **Undervolt leve (`Adaptive Offset -0.050V` a `-0.080V`)** ou ajuste de **AC Loadline (`CPU Lite Load` na MSI)** quando suportado pela placa-mãe → corta 10°C–15°C mantendo o clock máximo em jogos!
4. **PCIe & Anti-Cheat:**
   * **Above 4G Decoding = Enabled** + **Resizable BAR = Enabled**.
   * **TPM 2.0 (PTT) & Secure Boot = Enabled**.

---

### 2.3 Protocolo VORTEX ELITE (R$ 347) — Subtimings de RAM "Buildzoid Easy Hynix" (AM5 DDR5-6000 CL30)

> **Pré-requisito obrigatório:** Confirmar no `CPU-Z` / `ZenTimings` que o kit do cliente usa chips **SK Hynix 16Gb A-die ou M-die** (praticamente todos os kits `DDR5-6000 CL30` / `CL32` bons). **NÃO aplicar em chips Samsung ou Micron!**

| Parâmetro na BIOS | Valor "Buildzoid Easy Hynix" | Impacto Real em Jogos (`1% Low`) |
| :--- | :--- | :--- |
| **MEMCLK / Velocidade** | `6000 MT/s` (`3000 MHz`) | Base ideal AM5 |
| **UCLK** | **`UCLK = MEMCLK` (1:1)** | **Crítico!** Evita penalidade de divisor 1:2 |
| **FCLK** | **`2000 MHz`** *(ou `2067–2100` se estável)* | Reduz latência entre núcleos e memória |
| **Primários (`tCL / tRCD / tRP / tRAS`)** | Manter valores do EXPO (ex.: `30-36-36-76` ou `30-38-38`) | Estabilidade imediata |
| **`tREFI` (Refresh Interval)** | **`49152`** *(ou `50000` com boa ventilação)* | **Maior ganho de largura de banda e 1% Low!** *(Sensível à temp da RAM > 55°C)* |
| **`tRFC1`** | **`500`** ou **`512`** *(Hynix A-die bem refrigerada chega a `380–416`)* | **Maior queda de latência real (ns)!** |
| **`tRFC2` / `tRFCsb`** | `Auto` *(ou `tRFCsb = 400` no fino)* | Seguro |
| **`tRC`** | **`68`** *(ou `tRP + tRAS`)* | Reduz espera entre ciclos |
| **`tWR`** / **`tRTP`** | **`48`** / **`12`** | Escrita/leitura mais ágeis |
| **`tRRD_S` / `tRRD_L` / `tFAW`** | **`8`** / **`16`** / **`32`** (`tRRD_S × 4`) | Libera rajadas de leitura da CPU |
| **`tWTR_S` / `tWTR_L`** | **`6`** / **`16`** | Transição escrita → leitura |
| **`tRDRDSCL` / `tWRWRSCL`** | **`6`** / **`6`** *(ou `4–5` se estável)* | Latência intra-banco |
| **`tRDWR` / `tWRRD`** | **`16`** / **`4`** | Latência leitura/escrita |
| **Voltagens Seguras Diárias** | `VDD / VDDQ / VDDIO = 1.35V–1.40V` · **`VSOC = 1.25V`** *(nunca > 1.30V!)* | Longevidade 100% segura |
| **Power Down Mode / MCR** | **`Disabled`** durante os testes | Menor latência; validar antes de ativar MCR |

* **Validação Obrigatória de RAM (Sem Pular!):** Rodar **TestMem5 (`Absolut` ou `anta777 extreme`)** ou **OCCT Memory Test (AVX2)** — **0 erros aceitáveis!** Qualquer 1 único erro em RAM corrompe arquivos do Windows ao longo do tempo; se der erro, relaxar `tREFI` (`32768`) ou `tRFC1` (`550`).

---

## FASE 3 — GPU Undervolt & Cirurgia de Notebooks Gamer (12 min)

### 3.1 Undervolt de Placa de Vídeo no `MSI Afterburner` (`Ctrl + F` — Curve Editor)
Funciona em **RTX 3050 / 3060 / 3070 / 4060 / 4070 (Desktop e Notebook!)** e entrega o efeito visual mais chocante para clientes: **mais clock sustentado + menos barulho + menos 8°C a 15°C!**

**Passo a passo cirúrgico (5 minutos):**
1. Abrir `MSI Afterburner` → `Configurações` → ativar `Desbloquear controle de tensão` e `Desbloquear monitoramento`.
2. Rodar um teste leve de GPU em janela (ex.: `Unigine Heaven` / `Superposition` ou lobby do jogo) e anotar no `HWiNFO64`:
   * **Clock médio real** em carga (ex.: `1920 MHz` a `1.050V` batendo `84°C`).
3. Apertar **`Ctrl + F`** para abrir o **Curve Editor (Voltagem × Frequência)**:
   * Escolher o alvo seguro na faixa **`850 mV – 925 mV`** (ex.: `900 mV` em RTX 3060/4060 desktop; `825 mV – 875 mV` em RTX 3050/4060 notebook).
   * Segurar `Shift` + arrastar toda a curva **para cima** até o ponto de `900 mV` atingir o clock desejado (ex.: `1920–1950 MHz`).
   * Selecionar todos os pontos **à direita de `900 mV`** (`Shift + arrastar mouse`) e puxar tudo para baixo (abaixo de `1920 MHz`), depois clicar em **Aplicar (`✓`)** → a linha à direita fica **100% reta (plana)**!
4. Salvar no **Perfil 1** + marcar ícone do Windows ("Aplicar na inicialização").
5. **Teste de Estabilidade (3–5 min):** Rodar cena pesada de jogo / `OCCT 3D Adaptive` / `3DMark`:
   * Se congelar ou fechar o jogo → baixar `-30 MHz` ou subir `+25 mV` e salvar de novo.
   * **Resultado típico:** GPU cai de `85°C` para `70°C–74°C`, para de derrubar clock por thermal throttling e o **`1% Low` fica reto!**

### 3.2 Cirurgia Especial em Notebooks Gamer (O Mercado Mais Carente do Brasil!)
Muitos clientes seus chegam com **ASUS TUF/ROG, Lenovo LOQ/Legion, Acer Nitro ou Dell G15** rodando a 90°C com 6 processos de fabricante comendo CPU:
* **ASUS (TUF / ROG / Zephyrus):**
  1. Baixar e rodar o **Armoury Crate Uninstall Tool oficial da ASUS** (no seu próprio print do `VORTEX ENGINE`, vimos `ArmouryCrate`, `ArmouryCrate.Service`, `AsusCertService` drenando DPC!).
  2. Instalar o **`G-Helper`** (open-source, ~5 MB, zero bloatware em segundo plano): permite escolher perfil Turbo/Balanceado, travar **Limite de Carga da Bateria em 80%** *(prolonga em anos a vida útil da bateria!)*, ajustar curva de fan e desativar serviços ASUS remanescentes em 1 clique!
* **Lenovo (LOQ / Legion):**
  * Substituir o **Lenovo Vantage** pelo **`Lenovo Legion Toolkit`** (open-source, ultra leve, zero telemetria, mantém controle de modo térmico + Modo Conservação de bateria).
* **Acer Nitro / Dell G15:**
  * Desabilitar telemetria e serviços secundários desnecessários (`SupportAssist` na Dell é um dos maiores vilões de DPC do mundo — gera picos absurdos de travada no `LatencyMon`!), mantendo apenas o controle essencial de ventoinha.
* **Regra de Ouro Térmica em Notebook:** Sempre orientar o cliente a elevar a traseira do notebook `2–3 cm` (base vazada, nunca em cima de cama/tecido) — só isso reduz mais `5°C–8°C` sem gastar nada!

---

## FASE 4 — Engenharia de Windows, Drivers & Rede (8 min)

Aqui entra o **seu próprio software (`VORTEX TUNE ENGINE PRO`)** rodando ao vivo na frente do cliente — reforçando o valor do aplicativo!

1. **Driver de GPU Limpo (`NVCleanstall` para NVIDIA):**
   * Instalar driver estável recomendado (evitar versões recém-lançadas com bugs conhecidos) marcando **apenas**: `Display Driver` + `PhysX` (+ `HDMI Audio` **somente** se o cliente usar som pelo monitor!).
   * Em Tweaks do NVCleanstall: `Disable Installer Telemetry & Advertising`, `Perform a Clean Installation`, `Enable Message Signaled Interrupts (MSI)` (para GPUs que não vierem nativas).
2. **`NVProfileInspector` (Ajustes Seguros Globais):**
   * `Shader Cache Size = Unlimited` (elimina stutter de compilação de shader em Fortnite/CS2/Apex!).
   * `Power Management Mode = Prefer Maximum Performance` (ou por perfil de jogo em notebooks para não gastar bateria fora do jogo).
   * `Low Latency Mode`: deixar **`On`** em jogos sem NVIDIA Reflex; em jogos com **NVIDIA Reflex** (Valorant, CS2, Fortnite, Warzone), usar o **Reflex dentro do jogo (`Ligado + Boost`)** — nunca empilhar conflito!
3. **Execução do `VORTEX TUNE ENGINE PRO` (1 Clique + Cofre de Backup):**
   * Desativar **GameDVR / Captura em Segundo Plano** (preservando Xbox Game Bar se o cliente usar party/áudio).
   * Desativar **Inicialização Rápida (`Fast Startup`)** *(evita uptime acumulado de 65+ horas igual ao print do seu app!)*.
   * Ajustar **Placa de Rede** (`EEE = Disabled`, `Green Ethernet = Disabled`, `Power Saving Mode = Disabled`, `Flow Control = Disabled`, testar `RSC` em Wi-Fi/Ethernet conforme jitter real).
   * Remover bloatwares de inicialização (`OneDrive` se não usa, overlays duplicados do Discord/Steam/GeForce Experience).
   * **O que NUNCA tocar (Credibilidade Científica!):**
     * ❌ **NÃO** rodar `bcdedit /set useplatformclock true` (força HPET e piora latência em CPUs modernas!).
     * ❌ **NÃO** desativar Windows Update, Windows Defender sem consentimento, TPM, Secure Boot ou serviços de loja/áudio.
     * ❌ **NÃO** instalar "Windows 11 Lite / Ghost Spectre / Atlas" modificado (risco de segurança + erro em anti-cheats!).

---

## FASE 5 — Validação Científica "DEPOIS", Teste de Estabilidade & Pós-Venda (10 min)

1. **Teste Rápido de Estabilidade (Zero BSOD pós-call!):**
   * Rodar **OCCT CPU / Combined (5 min)** monitorando `HWiNFO64` + **Visualizador de Eventos do Windows (`eventvwr.msc` → Logs do Windows → Sistema)** filtrando por **`WHEA-Logger` (Event ID 18 / 19)**.
   * **Regra Inegociável:** Se aparecer **1 único erro WHEA ID 18** no Ryzen (Curve Optimizer agressivo demais), reduzir o offset imediatamente (ex.: `-20 → -15` ou `-10`)!
   * Enviar ao cliente instrução simples de 1 minuto para rodar `CoreCycler` ou `OCCT` por 30 min depois se quiser validar ainda mais fundo, sabendo que a garantia de 15 dias cobre qualquer ajuste fino grátis.
2. **Benchmark "DEPOIS" no `CapFrameX` + `LatencyMon` + `HWiNFO64`:**
   * Repetir exatamente a mesma cena da Fase 1!
   * Comparar lado a lado: `Avg FPS`, **`1% Low`**, **`0.1% Low`**, `P99 Frametime (ms)`, `DPC Latency (µs)` e `Temp Max (°C)`.
3. **Entrega do "Laudo de Engenharia VORTEX" (Copy pronta para colar no Direct/WhatsApp):**

```text
⚡ LAUDO TÉCNICO DE ENGENHARIA — VORTEX TUNE (@vortextune.gg)
Cliente: [Nome] · Data: [DD/MM/AAAA]
Hardware: [CPU] | [GPU] | [RAM] | [Notebook/Desktop]

📊 RESULTADOS MEDIDOS (CapFrameX / LatencyMon / HWiNFO64):
• Vortex Score: [XX] → [XX]
• FPS Médio ([Jogo]): [XXX] → [XXX] (+XX%)
• 1% Low (Fluidez Real): [XX] → [XXX] (+XX%)
• Latência DPC Máxima: [XXXX µs] → [XXX µs]
• Temperatura Máxima em Jogo: [XX°C] → [XX°C] (-XX°C)

🛠️ AJUSTES APLICADOS (100% Reversíveis · Anti-Cheat Safe):
✅ BIOS/UEFI: [XMP/EXPO · UCLK 1:1 / Gear 1 · ReBAR · Curve Optimizer -XX]
✅ GPU/Térmico: [Undervolt XXX mV @ XXXX MHz · G-Helper / Limpeza OEM]
✅ Windows/Rede: [VORTEX ENGINE PRO + Cofre de Backup + NVCleanstall]

🛡️ GARANTIA BLINDADA 15 DIAS:
Qualquer dúvida, atualização de jogo ou ajuste fino nos próximos 15 dias é 100% incluso — é só chamar aqui!

🔥 Curtiu o resultado? Se postar o Card Antes/Depois nos Stories marcando @vortextune.gg, você libera seu cupom de afiliado com 25% de comissão no Pix a cada amigo que fechar!
```

4. **Ritual de Pós-Venda (Blindagem da Garantia + Motor de Indicações):**
   * **D+3 (3 dias depois):** *"Fala [Nome]! Como tá a fluidez e a temperatura aí nas partidas depois do nosso ajuste? Zero travada?"* → *(90% das respostas aqui viram **Prints Reais de DM** pra sua Landing Page e Stories!)*
   * **D+14 (1 dia antes do fim da garantia):** *"Tudo 100% redondo aí? Se quiser, seu cupom de 25% de comissão já tá ativo pro seu duo ou amigos da call!"*
