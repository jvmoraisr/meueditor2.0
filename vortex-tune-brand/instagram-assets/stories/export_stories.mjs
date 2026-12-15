import fs from 'node:fs';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import { pathToFileURL } from 'node:url';

const ROOT = path.resolve('c:/Users/jv/Documents/MEU_EDITOR2/vortex-tune-brand/instagram-assets/stories');
const SRC_DIR = path.join(ROOT, '_src');
const CHROME = 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe';

const LOGO = path.resolve('c:/Users/jv/Documents/MEU_EDITOR2/vortex-tune-brand/logo-vortex-tune-perfil-instagram.png');
const CPU_3D = path.resolve('c:/Users/jv/Documents/MEU_EDITOR2/assets/hardware_cpu_3d.jpg');
const LAPTOP = path.resolve('c:/Users/jv/Documents/MEU_EDITOR2/assets/notebook_cutout.png');
const VAL_ICON = path.resolve('c:/Users/jv/Documents/MEU_EDITOR2/assets/valorant_official.png');
const CS2_ICON = path.resolve('c:/Users/jv/Documents/MEU_EDITOR2/assets/cs2_official.png');

for (const d of [ROOT, SRC_DIR]) fs.mkdirSync(d, { recursive: true });

const toUri = (p, mime) => `data:${mime};base64,${fs.readFileSync(p).toString('base64')}`;
const logoUri = toUri(LOGO, 'image/png');
const cpuUri = toUri(CPU_3D, 'image/jpeg');
const laptopUri = toUri(LAPTOP, 'image/png');
const valUri = toUri(VAL_ICON, 'image/png');
const cs2Uri = toUri(CS2_ICON, 'image/png');

const FONTS = `
<link rel="preconnect" href="https://fonts.googleapis.com" />
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
<link href="https://fonts.googleapis.com/css2?family=Barlow+Condensed:wght@700;800;900&family=Inter:wght@500;600;700;800&family=JetBrains+Mono:wght@600;700;800&display=swap" rel="stylesheet" />
`;

function wrapStory({ tag, timeTag, body, footerText = '@VORTEXTUNE.GG', accent = '#FF3B1D' }) {
  return `<!DOCTYPE html>
<html lang="pt-BR"><head><meta charset="UTF-8">${FONTS}<style>
:root {
  --bg-carbon: #0A0B0E;
  --surface-hud: #13161E;
  --border-tac: #262C3A;
  --accent: ${accent};
  --orange: #FF3B1D;
  --green: #00E676;
  --red: #FF2A4B;
  --volt: #D9FF00;
  --white: #F5F7FA;
  --muted: #98A1B5;
}
* { box-sizing: border-box; margin: 0; padding: 0; }
html {
  width: 1080px;
  height: 1920px;
  overflow: hidden;
  background: #0A0B0E;
}
body {
  width: 1080px;
  height: 1920px;
  overflow: hidden;
  background:
    radial-gradient(circle at 88% 12%, rgba(255, 59, 29, 0.22) 0%, transparent 45%),
    radial-gradient(circle at 12% 86%, rgba(0, 230, 118, 0.14) 0%, transparent 45%),
    linear-gradient(to right, rgba(38, 44, 58, 0.26) 1px, transparent 1px),
    linear-gradient(to bottom, rgba(38, 44, 58, 0.26) 1px, transparent 1px),
    #0A0B0E;
  background-size: auto, auto, 48px 48px, 48px 48px, auto;
  color: var(--white);
  font-family: 'Inter', -apple-system, sans-serif;
  /* Strict Instagram Stories Safe Area: top 210px (profile header), bottom 230px (reply bar) */
  padding: 210px 68px 230px;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  position: relative;
}
.hud-frame {
  position: absolute;
  inset: 38px;
  border: 1.5px solid rgba(38, 44, 58, 0.65);
  pointer-events: none;
}
.hud-frame::before, .hud-frame::after {
  content: '';
  position: absolute;
  width: 34px;
  height: 34px;
  border-color: var(--orange);
  border-style: solid;
}
.hud-frame::before { top: -2px; left: -2px; border-width: 4px 0 0 4px; }
.hud-frame::after { bottom: -2px; right: -2px; border-width: 0 4px 4px 0; }

.story-head {
  display: flex;
  justify-content: space-between;
  align-items: center;
  border-bottom: 2px solid var(--border-tac);
  padding-bottom: 24px;
}
.brand-row {
  display: flex;
  align-items: center;
  gap: 18px;
}
.brand-row img {
  width: 64px;
  height: 64px;
  border-radius: 50%;
  border: 2.5px solid var(--orange);
}
.brand-title {
  font-family: 'Barlow Condensed', sans-serif;
  font-weight: 900;
  font-size: 38px;
  letter-spacing: 0.05em;
  line-height: 1;
}
.brand-title span { color: var(--orange); }
.mono {
  font-family: 'JetBrains Mono', monospace;
  font-weight: 800;
  letter-spacing: 0.12em;
  text-transform: uppercase;
}
.time-pill {
  font-family: 'JetBrains Mono', monospace;
  font-size: 22px;
  font-weight: 800;
  color: var(--white);
  background: var(--surface-hud);
  border: 2px solid var(--border-tac);
  padding: 10px 20px;
}
.story-main {
  flex: 1;
  display: flex;
  flex-direction: column;
  justify-content: center;
  padding: 36px 0;
}
.eyebrow {
  display: inline-flex;
  align-items: center;
  gap: 12px;
  font-family: 'JetBrains Mono', monospace;
  font-size: 22px;
  font-weight: 800;
  letter-spacing: 0.12em;
  color: var(--accent);
  background: rgba(255, 59, 29, 0.12);
  border: 2px solid rgba(255, 59, 29, 0.45);
  padding: 12px 20px;
  align-self: flex-start;
  margin-bottom: 28px;
}
.eyebrow-green {
  color: var(--green);
  background: rgba(0, 230, 118, 0.11);
  border-color: rgba(0, 230, 118, 0.45);
}
.eyebrow-volt {
  color: var(--volt);
  background: rgba(217, 255, 0, 0.1);
  border-color: rgba(217, 255, 0, 0.45);
}
.h1 {
  font-family: 'Barlow Condensed', sans-serif;
  font-weight: 900;
  font-size: 106px;
  line-height: 1.0;
  letter-spacing: -0.01em;
  text-transform: uppercase;
}
.h2 {
  font-family: 'Barlow Condensed', sans-serif;
  font-weight: 900;
  font-size: 86px;
  line-height: 1.02;
  letter-spacing: -0.01em;
  text-transform: uppercase;
}
.lead {
  font-size: 34px;
  line-height: 1.38;
  color: #C9D1E2;
  font-weight: 600;
  margin-top: 24px;
}
.hud-box {
  background: linear-gradient(180deg, rgba(22, 26, 36, 0.95) 0%, rgba(13, 15, 22, 0.98) 100%);
  border: 2px solid var(--border-tac);
  clip-path: polygon(0 0, calc(100% - 26px) 0, 100% 26px, 100% 100%, 26px 100%, 0 calc(100% - 26px));
  padding: 36px;
}
.sticker-zone {
  margin-top: 44px;
  height: 320px;
  border: 2px solid rgba(255, 59, 29, 0.42);
  background: rgba(16, 19, 27, 0.62);
  clip-path: polygon(0 0, calc(100% - 22px) 0, 100% 22px, 100% 100%, 22px 100%, 0 calc(100% - 22px));
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: flex-start;
  padding: 24px 28px;
}
.story-foot {
  display: flex;
  justify-content: space-between;
  align-items: center;
  border-top: 2px solid var(--border-tac);
  padding-top: 24px;
  font-family: 'JetBrains Mono', monospace;
  font-size: 22px;
  font-weight: 800;
  color: var(--muted);
}
</style></head>
<body>
  <div class="hud-frame"></div>
  <div class="story-head">
    <div class="brand-row">
      <img src="${logoUri}" alt="VT" />
      <div>
        <div class="brand-title">VORTEX <span>TUNE</span></div>
        <div class="mono" style="font-size:16px; color:var(--muted); margin-top:4px;">${tag}</div>
      </div>
    </div>
    <div class="time-pill">${timeTag}</div>
  </div>
  <div class="story-main">${body}</div>
  <div class="story-foot">
    <span>${footerText}</span>
    <span style="color:var(--green);">● ENGENHARIA FPS</span>
  </div>
</body></html>`;
}

const stories = [
  // =========================================================
  // DIA 1 — APRESENTAÇÃO VORTEX TUNE (REELS 20H: COMENTA "FPS")
  // =========================================================
  {
    file: 'dia01_12h_enquete.png',
    html: wrapStory({
      tag: 'DIA 01 // ENQUETE DA DOR',
      timeTag: '12H30',
      body: `
        <div class="eyebrow">● DIAGNÓSTICO RÁPIDO</div>
        <div class="h1">
          SEU PC MARCA<br />
          <span style="color:var(--orange);">+200 FPS</span> MAS A<br />
          MIRA AINDA TRAVA?
        </div>
        <p class="lead">Na trocação do CS2, Valorant ou Fortnite, você sente micro-engasgos mesmo com FPS alto?</p>

        <div class="sticker-zone">
          <div class="mono" style="font-size:20px; color:var(--orange);">VOTE NA ENQUETE ABAIXO 👇</div>
        </div>
      `,
    }),
  },
  {
    file: 'dia01_19h30_aquecimento.png',
    html: wrapStory({
      tag: 'DIA 01 // AQUECIMENTO REELS',
      timeTag: 'HOJE 20H',
      body: `
        <div class="eyebrow eyebrow-volt">⚡ EM 30 MINUTOS NO FEED</div>
        <div class="h2">
          HOJE ÀS 20H VOU<br />
          MOSTRAR POR QUE<br />
          <span style="color:var(--orange);">SEU WINDOWS MATA</span><br />
          SEU 1% LOW.
        </div>

        <div class="hud-box" style="margin-top:40px; border-color:rgba(0,230,118,0.5);">
          <div class="mono" style="font-size:18px; color:var(--green); margin-bottom:22px;">MESMO HARDWARE // SEM TROCAR PEÇAS</div>
          <div style="display:grid; grid-template-columns:1fr auto 1fr; align-items:center; gap:18px; margin-bottom:20px; padding:20px 24px; background:#0B0D12; border:1.5px solid var(--border-tac);">
            <div>
              <div class="mono" style="font-size:16px; color:var(--muted);">1% LOW ANTES</div>
              <div style="font-family:'Barlow Condensed',sans-serif; font-size:74px; font-weight:900; color:var(--red); line-height:1;">112</div>
            </div>
            <div class="mono" style="font-size:38px; color:var(--muted);">→</div>
            <div style="text-align:right;">
              <div class="mono" style="font-size:16px; color:var(--green);">1% LOW DEPOIS</div>
              <div style="font-family:'Barlow Condensed',sans-serif; font-size:74px; font-weight:900; color:var(--green); line-height:1;">241</div>
            </div>
          </div>
          <div class="mono" style="font-size:22px; color:#F5F7FA; text-align:center;">ATIVA O SINO — SAI ÀS <span style="color:var(--volt);">20:00 EM PONTO</span></div>
        </div>
      `,
    }),
  },
  {
    file: 'dia01_20h10_cta_reels.png',
    html: wrapStory({
      tag: 'DIA 01 // REELS NO AR',
      timeTag: 'NOVO REELS',
      body: `
        <div class="eyebrow eyebrow-green">● ACABOU DE SAIR NO FEED</div>
        <div class="h2">
          QUEM É A <span style="color:var(--orange);">VORTEX TUNE</span><br />
          E COMO DESTRAVAMOS<br />
          SEU PC.
        </div>

        <div class="sticker-zone" style="height:430px; border-color:rgba(0,230,118,0.48); margin-top:34px;">
          <div class="mono" style="font-size:20px; color:var(--green);">TOQUE NO VÍDEO ABAIXO PARA ASSISTIR 👇</div>
        </div>

        <div class="hud-box" style="margin-top:34px; border:3px solid var(--orange); text-align:center; padding:32px;">
          <div class="mono" style="font-size:22px; color:#F5F7FA;">COMENTA <span style="color:var(--orange); font-size:34px;">"FPS"</span> NO VÍDEO</div>
          <div style="font-size:28px; color:#D5DCEF; font-weight:700; margin-top:10px;">que eu te chamo no Direct pra fazer o <span style="color:var(--green);">diagnóstico GRÁTIS</span> do seu PC 👇</div>
        </div>
      `,
    }),
  },
  {
    file: 'dia01_21h_autoridade.png',
    html: wrapStory({
      tag: 'DIA 01 // DESTAQUE: COMO FUNCIONA',
      timeTag: 'BASTIDOR',
      body: `
        <div class="eyebrow">● DIFERENCIAL REAL</div>
        <div class="h2">
          POR QUE NÃO<br />
          VENDEMOS <span style="color:var(--red);">"PACKS"</span><br />
          COPIADOS?
        </div>

        <div class="hud-box" style="margin-top:36px; display:flex; align-items:center; gap:28px; border-color:var(--orange);">
          <img src="${cpuUri}" alt="CPU 3D" style="width:200px; height:200px; border-radius:14px; border:2px solid var(--orange); object-fit:cover; flex-shrink:0;" />
          <div>
            <span class="mono" style="font-size:17px; background:var(--volt); color:#0A0B0E; padding:6px 14px; display:inline-block; margin-bottom:14px;">B.SC. CIÊNCIA DA COMPUTAÇÃO</span>
            <div style="font-size:30px; font-weight:800; line-height:1.25;">Formado em Ciência da Computação aplicando engenharia real de sistemas.</div>
          </div>
        </div>

        <div style="display:flex; flex-direction:column; gap:18px; margin-top:28px;">
          <div style="background:#13161E; border-left:6px solid var(--green); padding:22px 26px; font-size:28px; font-weight:700;">✓ Backup automático antes de mexer em 1 bit</div>
          <div style="background:#13161E; border-left:6px solid var(--orange); padding:22px 26px; font-size:28px; font-weight:700;">✓ Software próprio em 1 clique OU Remoto 1 a 1 + BIOS</div>
          <div style="background:#13161E; border-left:6px solid var(--volt); padding:22px 26px; font-size:28px; font-weight:700;">✓ Relatório real de Antes vs. Depois na sua máquina</div>
        </div>
      `,
    }),
  },

  // =========================================================
  // DIA 2 — NOTEBOOK 60 -> 120 FPS (REELS 20H: COMENTA "NOTEBOOK")
  // =========================================================
  {
    file: 'dia02_12h_enquete.png',
    html: wrapStory({
      tag: 'DIA 02 // ENQUETE NOTEBOOK',
      timeTag: '12H30',
      body: `
        <div class="eyebrow">🔥 THERMAL THROTTLING</div>
        <div class="h1">
          SEU NOTEBOOK<br />
          PASSA DE <span style="color:var(--orange);">85°C</span><br />
          JOGANDO?
        </div>
        <p class="lead">E quando esquenta, o FPS despenca e a mira começa a ficar atrasada?</p>

        <div class="sticker-zone">
          <div class="mono" style="font-size:20px; color:var(--orange);">VOTE NA ENQUETE ABAIXO 👇</div>
        </div>
      `,
    }),
  },
  {
    file: 'dia02_19h30_aquecimento.png',
    html: wrapStory({
      tag: 'DIA 02 // AQUECIMENTO REELS',
      timeTag: 'HOJE 20H',
      body: `
        <div class="eyebrow eyebrow-volt">⚡ HOJE ÀS 20H NO FEED</div>
        <div class="h2">
          COMO SAIR DE<br />
          <span style="color:var(--red);">60</span> PRA <span style="color:var(--green);">120 FPS</span><br />
          NO NOTEBOOK.
        </div>

        <div style="display:flex; flex-direction:column; align-items:center; margin-top:20px;">
          <img src="${laptopUri}" alt="Notebook" style="width:580px; height:auto; filter:drop-shadow(0 24px 48px rgba(0,230,118,0.28));" />
          <div style="display:flex; gap:18px; margin-top:22px; width:100%;">
            <div style="flex:1; display:flex; align-items:center; gap:16px; background:#13161E; border:2px solid #FF4655; padding:16px 20px;">
              <img src="${valUri}" style="width:68px; height:68px; border-radius:12px;" />
              <div>
                <div style="font-family:'Barlow Condensed',sans-serif; font-size:36px; font-weight:900;">VALORANT</div>
                <div class="mono" style="font-size:15px; color:var(--green);">+100% FLUIDEZ</div>
              </div>
            </div>
            <div style="flex:1; display:flex; align-items:center; gap:16px; background:#13161E; border:2px solid #FF9F1C; padding:16px 20px;">
              <img src="${cs2Uri}" style="width:68px; height:68px; border-radius:12px;" />
              <div>
                <div style="font-family:'Barlow Condensed',sans-serif; font-size:36px; font-weight:900;">CS2</div>
                <div class="mono" style="font-size:15px; color:var(--green);">-INPUT LAG</div>
              </div>
            </div>
          </div>
        </div>
      `,
    }),
  },
  {
    file: 'dia02_20h10_cta_reels.png',
    html: wrapStory({
      tag: 'DIA 02 // REELS NO AR',
      timeTag: 'NOVO REELS',
      body: `
        <div class="eyebrow eyebrow-green">● VÍDEO NOVO NO FEED</div>
        <div class="h2">
          DOBRE O FPS E<br />
          PROLONGUE A <span style="color:var(--green);">VIDA ÚTIL</span><br />
          DO SEU NOTEBOOK.
        </div>

        <div class="sticker-zone" style="height:410px; border-color:rgba(0,230,118,0.48); margin-top:34px;">
          <div class="mono" style="font-size:20px; color:var(--green);">TOQUE NO VÍDEO ABAIXO PARA ASSISTIR 👇</div>
        </div>

        <div class="hud-box" style="margin-top:34px; border:3px solid var(--orange); text-align:center; padding:32px;">
          <div class="mono" style="font-size:22px; color:#F5F7FA;">COMENTA <span style="color:var(--orange); font-size:34px;">"NOTEBOOK"</span> NO VÍDEO</div>
          <div style="font-size:28px; color:#D5DCEF; font-weight:700; margin-top:10px;">que eu te chamo pra um <span style="color:var(--green);">diagnóstico GRÁTIS</span> no Direct 👇</div>
        </div>
      `,
    }),
  },
  {
    file: 'dia02_21h_destaque.png',
    html: wrapStory({
      tag: 'DIA 02 // DESTAQUE: DICAS FPS',
      timeTag: 'DICA PRO',
      body: `
        <div class="eyebrow eyebrow-green">❄️ SAÚDE DO NOTEBOOK</div>
        <div class="h2">
          FPS CAI DEPOIS DE<br />
          <span style="color:var(--orange);">10 MINUTOS</span> DE JOGO?
        </div>
        <p class="lead">Isso é <strong style="color:#F5F7FA;">Thermal Throttling</strong>: o processador bate 90°C+ e corta o clock sozinho pra não queimar — derrubando seu FPS e desgastando bateria e placa-mãe.</p>

        <div class="sticker-zone" style="margin-top:40px; height:360px; border-color:rgba(0,230,118,0.48);">
          <div class="mono" style="font-size:20px; color:var(--green);">MANDA O MODELO DO SEU NOTEBOOK + JOGO 👇</div>
        </div>
      `,
    }),
  },
];

for (const s of stories) {
  const htmlPath = path.join(SRC_DIR, s.file.replace('.png', '.html'));
  const pngPath = path.join(ROOT, s.file);
  fs.writeFileSync(htmlPath, s.html, 'utf8');
  execFileSync(CHROME, [
    '--headless=new',
    '--disable-gpu',
    '--no-sandbox',
    '--hide-scrollbars',
    '--force-device-scale-factor=1',
    '--window-size=1080,1920',
    '--virtual-time-budget=4500',
    `--screenshot=${pngPath}`,
    pathToFileURL(htmlPath).href,
  ], { stdio: 'pipe' });
  console.log('OK:', pngPath);
}
console.log('ALL 8 STORY PNGs EXPORTED!');
