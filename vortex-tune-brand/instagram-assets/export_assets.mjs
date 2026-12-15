import fs from 'node:fs';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import { pathToFileURL } from 'node:url';

const ROOT = path.resolve('c:/Users/jv/Documents/MEU_EDITOR2/vortex-tune-brand/instagram-assets');
const SRC_DIR = path.join(ROOT, '_src');
const DESTAQUES_DIR = path.join(ROOT, 'destaques');
const CARROSSEL_DIR = path.join(ROOT, 'carrossel-01');
const LOGO_PATH = path.resolve('c:/Users/jv/Documents/MEU_EDITOR2/vortex-tune-brand/logo-vortex-tune-perfil.jpg');
const CHROME = 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe';

for (const dir of [SRC_DIR, DESTAQUES_DIR, CARROSSEL_DIR]) {
  fs.mkdirSync(dir, { recursive: true });
}

const logoDataUri = `data:image/jpeg;base64,${fs.readFileSync(LOGO_PATH).toString('base64')}`;

const FONTS = `
<link rel="preconnect" href="https://fonts.googleapis.com" />
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
<link href="https://fonts.googleapis.com/css2?family=Barlow+Condensed:wght@700;800;900&family=Inter:wght@500;600;700;800&family=JetBrains+Mono:wght@500;700;800&display=swap" rel="stylesheet" />
`;

const BASE_CSS = `
:root {
  --bg-carbon: #0A0B0E;
  --surface-hud: #13151C;
  --surface-elev: #191C26;
  --border-tac: #262A36;
  --accent-tactical: #FF3B1D;
  --accent-volt: #D9FF00;
  --gain-green: #00E676;
  --loss-red: #FF2A4B;
  --text-white: #F5F7FA;
  --text-muted: #939BB0;
}
* { box-sizing: border-box; margin: 0; padding: 0; }
html, body {
  overflow: hidden;
  background: var(--bg-carbon);
  color: var(--text-white);
  font-family: 'Inter', -apple-system, BlinkMacSystemFont, sans-serif;
  -webkit-font-smoothing: antialiased;
}
`;

// ============================================================
// 1. 5 CAPAS DE DESTAQUES (1080x1080 — área segura circular)
// ============================================================
const highlights = [
  {
    file: 'destaque_01_antes_depois.png',
    code: '01',
    sub: 'TELEMETRIA',
    accent: '#00E676',
    icon: `
      <svg width="310" height="310" viewBox="0 0 120 120" fill="none">
        <!-- Before/After bar chart + upward arrow -->
        <rect x="16" y="72" width="22" height="30" fill="#FF2A4B" opacity="0.9"/>
        <rect x="49" y="52" width="22" height="50" fill="#F5F7FA" opacity="0.22" stroke="#F5F7FA" stroke-width="2.5"/>
        <rect x="82" y="34" width="22" height="68" fill="#00E676"/>
        <path d="M18 52 L54 32 L92 12" stroke="#FF3B1D" stroke-width="5.5" stroke-linecap="square"/>
        <path d="M77 12 L94 12 L94 27" stroke="#FF3B1D" stroke-width="5.5" stroke-linecap="square"/>
        <line x1="10" y1="104" x2="110" y2="104" stroke="#8B92A5" stroke-width="3"/>
      </svg>
    `,
  },
  {
    file: 'destaque_02_feedbacks.png',
    code: '02',
    sub: 'PROVAS REAIS',
    accent: '#FF3B1D',
    icon: `
      <svg width="310" height="310" viewBox="0 0 120 120" fill="none">
        <!-- Verified shield + 5-point tactical star -->
        <path d="M60 12 L98 26 V60 C98 84 80 100 60 108 C40 100 22 84 22 60 V26 L60 12 Z" fill="#14161D" stroke="#F5F7FA" stroke-width="5"/>
        <path d="M60 22 L88 32 V58 C88 76 74 89 60 96 C46 89 32 76 32 58 V32 L60 22 Z" stroke="#FF3B1D" stroke-width="2.5" opacity="0.8"/>
        <path d="M60 36 L66.5 50 L82 52 L70.5 62.5 L73.5 78 L60 70.5 L46.5 78 L49.5 62.5 L38 52 L53.5 50 Z" fill="#FF3B1D"/>
      </svg>
    `,
  },
  {
    file: 'destaque_03_como_funciona.png',
    code: '03',
    sub: 'PROCESSO',
    accent: '#FF3B1D',
    icon: `
      <svg width="310" height="310" viewBox="0 0 120 120" fill="none">
        <!-- Precision sliders / tuning dials -->
        <line x1="20" y1="32" x2="100" y2="32" stroke="#262A36" stroke-width="6"/>
        <line x1="20" y1="32" x2="72" y2="32" stroke="#FF3B1D" stroke-width="6"/>
        <polygon points="72,21 83,32 72,43 61,32" fill="#F5F7FA"/>

        <line x1="20" y1="60" x2="100" y2="60" stroke="#262A36" stroke-width="6"/>
        <line x1="20" y1="60" x2="46" y2="60" stroke="#F5F7FA" stroke-width="6"/>
        <polygon points="46,49 57,60 46,71 35,60" fill="#FF3B1D"/>

        <line x1="20" y1="88" x2="100" y2="88" stroke="#262A36" stroke-width="6"/>
        <line x1="20" y1="88" x2="84" y2="88" stroke="#00E676" stroke-width="6"/>
        <polygon points="84,77 95,88 84,99 73,88" fill="#F5F7FA"/>
      </svg>
    `,
  },
  {
    file: 'destaque_04_software.png',
    code: '04',
    sub: 'ENGINE .EXE',
    accent: '#FF3B1D',
    icon: `
      <svg width="310" height="310" viewBox="0 0 120 120" fill="none">
        <!-- Software terminal / engine chip -->
        <polygon points="22,16 98,16 108,26 108,94 98,104 22,104 12,94 12,26" fill="#14161D" stroke="#F5F7FA" stroke-width="4.5"/>
        <line x1="12" y1="36" x2="108" y2="36" stroke="#262A36" stroke-width="3"/>
        <rect x="24" y="24" width="7" height="7" fill="#FF3B1D"/>
        <rect x="37" y="24" width="7" height="7" fill="#D9FF00"/>
        <rect x="50" y="24" width="7" height="7" fill="#00E676"/>
        <path d="M32 54 L48 68 L32 82" stroke="#FF3B1D" stroke-width="6" stroke-linecap="square" stroke-linejoin="miter"/>
        <line x1="56" y1="82" x2="86" y2="82" stroke="#F5F7FA" stroke-width="6" stroke-linecap="square"/>
      </svg>
    `,
  },
  {
    file: 'destaque_05_dicas_fps.png',
    code: '05',
    sub: 'PRO TIPS',
    accent: '#D9FF00',
    icon: `
      <svg width="310" height="310" viewBox="0 0 120 120" fill="none">
        <!-- Tactical bolt + crosshair target -->
        <circle cx="60" cy="60" r="44" stroke="#262A36" stroke-width="4"/>
        <line x1="60" y1="8" x2="60" y2="24" stroke="#FF3B1D" stroke-width="4"/>
        <line x1="60" y1="96" x2="60" y2="112" stroke="#FF3B1D" stroke-width="4"/>
        <line x1="8" y1="60" x2="24" y2="60" stroke="#FF3B1D" stroke-width="4"/>
        <line x1="96" y1="60" x2="112" y2="60" stroke="#FF3B1D" stroke-width="4"/>
        <polygon points="66,22 36,64 58,64 52,98 84,54 62,54" fill="#F5F7FA"/>
        <polygon points="66,22 52,58 62,54 52,98 84,54 62,54" fill="#FF3B1D" opacity="0.92"/>
      </svg>
    `,
  },
];

function renderHighlightHtml(h) {
  return `<!DOCTYPE html>
<html lang="pt-BR"><head><meta charset="UTF-8">${FONTS}<style>
${BASE_CSS}
body {
  width: 1080px;
  height: 1080px;
  display: flex;
  align-items: center;
  justify-content: center;
  background:
    radial-gradient(circle at 50% 45%, rgba(255, 59, 29, 0.22) 0%, rgba(10, 11, 14, 0) 62%),
    linear-gradient(to right, rgba(38, 42, 54, 0.28) 1px, transparent 1px),
    linear-gradient(to bottom, rgba(38, 42, 54, 0.28) 1px, transparent 1px),
    #0A0B0E;
  background-size: auto, 48px 48px, 48px 48px, auto;
  position: relative;
}
/* Outer tactical ring that stays clean inside IG circular crop */
.ring-outer {
  width: 740px;
  height: 740px;
  border-radius: 50%;
  border: 6px solid rgba(255, 59, 29, 0.85);
  box-shadow: 0 0 60px rgba(255, 59, 29, 0.28), inset 0 0 60px rgba(255, 59, 29, 0.14);
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  position: relative;
  background: radial-gradient(circle at 50% 45%, #151822 0%, #0A0B0E 78%);
}
.ring-inner {
  position: absolute;
  inset: 24px;
  border-radius: 50%;
  border: 2px dashed rgba(147, 155, 176, 0.28);
}
.code-tag {
  font-family: 'JetBrains Mono', monospace;
  font-size: 28px;
  font-weight: 800;
  letter-spacing: 0.22em;
  color: ${h.accent};
  margin-bottom: 18px;
}
.sub-tag {
  font-family: 'JetBrains Mono', monospace;
  font-size: 26px;
  font-weight: 800;
  letter-spacing: 0.18em;
  color: #939BB0;
  margin-top: 24px;
}
</style></head>
<body>
  <div class="ring-outer">
    <div class="ring-inner"></div>
    <div class="code-tag">// ${h.code}</div>
    ${h.icon}
    <div class="sub-tag">${h.sub}</div>
  </div>
</body></html>`;
}

// ============================================================
// 2. 6 SLIDES DO CARROSSEL FIXADO #1 (1080x1350 — 4:5)
// ============================================================
function wrapSlide(slideNum, tag, bodyContent, footerRight = 'ARRASTE →', isCta = false) {
  return `<!DOCTYPE html>
<html lang="pt-BR"><head><meta charset="UTF-8">${FONTS}<style>
${BASE_CSS}
body {
  width: 1080px;
  height: 1350px;
  background:
    radial-gradient(circle at 86% 12%, rgba(255, 59, 29, 0.22) 0%, rgba(10, 11, 14, 0) 48%),
    radial-gradient(circle at 12% 88%, rgba(0, 230, 118, 0.10) 0%, rgba(10, 11, 14, 0) 45%),
    linear-gradient(to right, rgba(38, 42, 54, 0.22) 1px, transparent 1px),
    linear-gradient(to bottom, rgba(38, 42, 54, 0.22) 1px, transparent 1px),
    #0A0B0E;
  background-size: auto, auto, 44px 44px, 44px 44px, auto;
  padding: 58px 68px 54px;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  position: relative;
}
.hud-frame-top, .hud-frame-bottom {
  position: absolute;
  left: 34px;
  right: 34px;
  height: 16px;
  pointer-events: none;
}
.hud-frame-top {
  top: 24px;
  border-top: 2px solid rgba(38, 42, 54, 0.85);
  border-left: 2px solid #FF3B1D;
  border-right: 2px solid #FF3B1D;
}
.hud-frame-bottom {
  bottom: 24px;
  border-bottom: 2px solid rgba(38, 42, 54, 0.85);
  border-left: 2px solid #FF3B1D;
  border-right: 2px solid #FF3B1D;
}
.top-bar {
  display: flex;
  justify-content: space-between;
  align-items: center;
  border-bottom: 2px solid var(--border-tac);
  padding-bottom: 22px;
}
.brand-pill {
  display: flex;
  align-items: center;
  gap: 16px;
}
.brand-avatar {
  width: 56px;
  height: 56px;
  border-radius: 50%;
  border: 2.5px solid var(--accent-tactical);
  object-fit: cover;
}
.brand-name {
  font-family: 'Barlow Condensed', sans-serif;
  font-weight: 900;
  font-size: 30px;
  letter-spacing: 0.06em;
  line-height: 1;
}
.brand-name span { color: var(--accent-tactical); }
.brand-sub {
  font-family: 'JetBrains Mono', monospace;
  font-size: 16px;
  font-weight: 700;
  color: var(--text-muted);
  letter-spacing: 0.1em;
  margin-top: 4px;
}
.slide-counter {
  font-family: 'JetBrains Mono', monospace;
  font-size: 22px;
  font-weight: 800;
  color: var(--text-white);
  background: var(--surface-hud);
  border: 2px solid var(--border-tac);
  padding: 10px 20px;
  letter-spacing: 0.1em;
}
.slide-counter span { color: var(--accent-tactical); }
.main-content {
  flex: 1;
  display: flex;
  flex-direction: column;
  justify-content: center;
  padding: 28px 0;
}
.eyebrow {
  display: inline-flex;
  align-items: center;
  gap: 12px;
  font-family: 'JetBrains Mono', monospace;
  font-size: 21px;
  font-weight: 800;
  letter-spacing: 0.12em;
  text-transform: uppercase;
  color: var(--accent-tactical);
  background: rgba(255, 59, 29, 0.11);
  border: 1.5px solid rgba(255, 59, 29, 0.45);
  padding: 10px 18px;
  margin-bottom: 26px;
  align-self: flex-start;
}
.eyebrow .sq {
  width: 10px;
  height: 10px;
  background: var(--gain-green);
}
.headline {
  font-family: 'Barlow Condensed', sans-serif;
  font-weight: 900;
  font-size: 98px;
  line-height: 1.02;
  letter-spacing: -0.015em;
  text-transform: uppercase;
}
.headline-md {
  font-family: 'Barlow Condensed', sans-serif;
  font-weight: 900;
  font-size: 84px;
  line-height: 1.03;
  letter-spacing: -0.015em;
  text-transform: uppercase;
}
.c-orange { color: var(--accent-tactical); }
.c-green { color: var(--gain-green); }
.c-red { color: var(--loss-red); }
.c-volt { color: var(--accent-volt); }
.lead {
  font-size: 32px;
  line-height: 1.38;
  color: #C7CEDF;
  font-weight: 600;
  margin-top: 24px;
}
.hud-box {
  background: var(--surface-hud);
  border: 2px solid var(--border-tac);
  clip-path: polygon(0 0, calc(100% - 24px) 0, 100% 24px, 100% 100%, 24px 100%, 0 calc(100% - 24px));
  padding: 32px 34px;
}
.bottom-bar {
  display: flex;
  justify-content: space-between;
  align-items: center;
  border-top: 2px solid var(--border-tac);
  padding-top: 22px;
}
.handle {
  font-family: 'JetBrains Mono', monospace;
  font-size: 22px;
  font-weight: 800;
  color: var(--text-muted);
  letter-spacing: 0.08em;
}
.progress-dots {
  display: flex;
  gap: 10px;
}
.dot {
  width: 30px;
  height: 7px;
  background: var(--border-tac);
}
.dot.active {
  background: var(--accent-tactical);
  width: 52px;
}
.swipe-btn {
  font-family: 'JetBrains Mono', monospace;
  font-size: 21px;
  font-weight: 800;
  letter-spacing: 0.08em;
  color: #0A0B0E;
  background: ${isCta ? 'var(--accent-volt)' : 'var(--accent-tactical)'};
  padding: 12px 24px;
  clip-path: polygon(0 0, calc(100% - 12px) 0, 100% 12px, 100% 100%, 12px 100%, 0 calc(100% - 12px));
}
</style></head>
<body>
  <div class="hud-frame-top"></div>
  <div class="hud-frame-bottom"></div>

  <div class="top-bar">
    <div class="brand-pill">
      <img class="brand-avatar" src="${logoDataUri}" alt="Vortex Tune" />
      <div>
        <div class="brand-name">VORTEX <span>TUNE</span></div>
        <div class="brand-sub">${tag}</div>
      </div>
    </div>
    <div class="slide-counter"><span>0${slideNum}</span> / 06</div>
  </div>

  <div class="main-content">
    ${bodyContent}
  </div>

  <div class="bottom-bar">
    <div class="handle">@VORTEXTUNE.GG</div>
    <div class="progress-dots">
      ${[1,2,3,4,5,6].map(i => `<div class="dot ${i === slideNum ? 'active' : ''}"></div>`).join('')}
    </div>
    <div class="swipe-btn">${footerRight}</div>
  </div>
</body></html>`;
}

const slides = [
  // SLIDE 01 — CAPA
  {
    file: 'slide_01_capa.png',
    html: wrapSlide(1, 'POST FIXADO #01 // ENGENHARIA FPS', `
      <div class="eyebrow"><span class="sq"></span> CS2 • VALORANT • FORTNITE</div>
      <div class="headline">
        FPS ALTO<br />
        <span class="c-orange">NÃO SIGNIFICA</span><br />
        JOGO LISO.
      </div>
      <p class="lead">Por que seu PC marca <strong style="color:#F5F7FA;">300 FPS</strong> no contador e ainda parece travado na hora da trocação.</p>

      <div class="hud-box" style="margin-top: 40px;">
        <div style="display:flex; justify-content:space-between; font-family:'JetBrains Mono',monospace; font-size:19px; font-weight:800; margin-bottom:14px;">
          <span style="color:#FF2A4B;">✕ ANTES: FRAME-TIME SERRILHADO (STUTTER)</span>
          <span style="color:#FF2A4B;">1% LOW: 94 FPS</span>
        </div>
        <svg width="872" height="92" viewBox="0 0 872 92" fill="none" style="display:block; margin-bottom:26px;">
          <rect x="0" y="0" width="872" height="92" fill="#0B0C10" stroke="#262A36" stroke-width="2"/>
          <line x1="0" y1="46" x2="872" y2="46" stroke="#262A36" stroke-dasharray="6 6"/>
          <polyline points="12,56 58,48 86,82 118,22 152,62 190,46 220,86 254,14 294,64 340,42 380,80 416,18 460,58 504,48 544,85 578,12 624,62 668,44 714,78 756,20 806,66 860,34"
            stroke="#FF2A4B" stroke-width="5" fill="none" stroke-linejoin="miter"/>
        </svg>

        <div style="display:flex; justify-content:space-between; font-family:'JetBrains Mono',monospace; font-size:19px; font-weight:800; margin-bottom:14px;">
          <span style="color:#00E676;">✓ DEPOIS: FRAME-TIME PLANO (VORTEX TUNE)</span>
          <span style="color:#00E676;">1% LOW: 238 FPS</span>
        </div>
        <svg width="872" height="92" viewBox="0 0 872 92" fill="none" style="display:block;">
          <rect x="0" y="0" width="872" height="92" fill="#0B0C10" stroke="#262A36" stroke-width="2"/>
          <line x1="0" y1="46" x2="872" y2="46" stroke="#262A36" stroke-dasharray="6 6"/>
          <polyline points="12,48 88,46 164,47 240,45 316,47 392,46 468,45 544,47 620,46 696,45 772,46 860,46"
            stroke="#00E676" stroke-width="6" fill="none"/>
        </svg>
      </div>
    `),
  },

  // SLIDE 02 — 1% LOW & FRAME-TIME
  {
    file: 'slide_02_1percent_low.png',
    html: wrapSlide(2, 'TELEMETRIA // O QUE REALMENTE IMPORTA', `
      <div class="eyebrow"><span class="sq"></span> MÉTRICA DE PRO-PLAYER</div>
      <div class="headline-md">
        FPS MÉDIO É EGO.<br />
        <span class="c-green">1% LOW É FLUIDEZ.</span>
      </div>
      <p class="lead" style="font-size:28px; margin-top:18px;">O <strong style="color:#F5F7FA;">1% Low</strong> mede os piores quadros da sua partida — exatamente quando você abre pixel, joga smoke ou entra no clutch.</p>

      <div style="display:grid; grid-template-columns:1fr 1fr; gap:24px; margin-top:34px;">
        <div class="hud-box" style="border-color:rgba(255,42,75,0.6); padding:28px;">
          <div style="font-family:'JetBrains Mono',monospace; font-size:18px; font-weight:800; color:#FF2A4B; letter-spacing:0.1em; margin-bottom:18px;">✕ PC SEM OTIMIZAÇÃO</div>
          <div style="margin-bottom:18px;">
            <div style="font-family:'JetBrains Mono',monospace; font-size:16px; color:#939BB0;">AVG FPS</div>
            <div style="font-family:'Barlow Condensed',sans-serif; font-size:66px; font-weight:900; line-height:1;">305 <span style="font-size:28px; color:#939BB0;">FPS</span></div>
          </div>
          <div style="margin-bottom:18px; padding-top:16px; border-top:1px solid #262A36;">
            <div style="font-family:'JetBrains Mono',monospace; font-size:16px; color:#FF2A4B;">1% LOW (QUEDAS)</div>
            <div style="font-family:'Barlow Condensed',sans-serif; font-size:74px; font-weight:900; color:#FF2A4B; line-height:1;">88 <span style="font-size:28px;">FPS</span></div>
          </div>
          <div style="font-family:'JetBrains Mono',monospace; font-size:20px; font-weight:700; color:#D2D7E3;">FRAME-TIME: <span style="color:#FF2A4B;">18.4ms</span></div>
          <p style="font-size:21px; color:#939BB0; margin-top:14px;">Mira "pesada", micro-travadas e delay no tiro.</p>
        </div>

        <div class="hud-box" style="border-color:rgba(0,230,118,0.65); padding:28px;">
          <div style="font-family:'JetBrains Mono',monospace; font-size:18px; font-weight:800; color:#00E676; letter-spacing:0.1em; margin-bottom:18px;">✓ OTIMIZADO VORTEX TUNE</div>
          <div style="margin-bottom:18px;">
            <div style="font-family:'JetBrains Mono',monospace; font-size:16px; color:#939BB0;">AVG FPS</div>
            <div style="font-family:'Barlow Condensed',sans-serif; font-size:66px; font-weight:900; line-height:1;">330 <span style="font-size:28px; color:#939BB0;">FPS</span></div>
          </div>
          <div style="margin-bottom:18px; padding-top:16px; border-top:1px solid #262A36;">
            <div style="font-family:'JetBrains Mono',monospace; font-size:16px; color:#00E676;">1% LOW (ESTÁVEL)</div>
            <div style="font-family:'Barlow Condensed',sans-serif; font-size:74px; font-weight:900; color:#00E676; line-height:1;">240 <span style="font-size:28px;">FPS</span></div>
          </div>
          <div style="font-family:'JetBrains Mono',monospace; font-size:20px; font-weight:700; color:#D2D7E3;">FRAME-TIME: <span style="color:#00E676;">4.1ms</span></div>
          <p style="font-size:21px; color:#939BB0; margin-top:14px;">Resposta imediata e tela lisa o round inteiro.</p>
        </div>
      </div>

      <div style="margin-top:26px; padding:22px 26px; background:rgba(255,59,29,0.1); border-left:6px solid #FF3B1D; font-size:24px; font-weight:700; color:#F5F7FA;">
        Dois PCs com ~300 FPS médios podem parecer <span style="color:#FF3B1D;">duas máquinas completamente diferentes</span> na prática.
      </div>
    `),
  },

  // SLIDE 03 — MITO DOS PACKS DE FPS
  {
    file: 'slide_03_mito_packs.png',
    html: wrapSlide(3, 'QUEBRA DE MITO // SCRIPTS DA INTERNET', `
      <div class="eyebrow" style="color:#FF2A4B; border-color:rgba(255,42,75,0.5); background:rgba(255,42,75,0.1);"><span class="sq" style="background:#FF2A4B;"></span> CUIDADO COM ATALHOS</div>
      <div class="headline-md">
        POR QUE <span class="c-red">"PACKS DE FPS"</span><br />
        QUEBRAM SEU WINDOWS
      </div>

      <div style="display:flex; flex-direction:column; gap:20px; margin-top:34px;">
        <div class="hud-box" style="padding:26px 30px; display:flex; gap:22px; align-items:flex-start; border-color:rgba(255,42,75,0.35);">
          <div style="min-width:52px; height:52px; background:rgba(255,42,75,0.16); border:2px solid #FF2A4B; color:#FF2A4B; font-family:'JetBrains Mono',monospace; font-size:28px; font-weight:800; display:flex; align-items:center; justify-content:center;">✕</div>
          <div>
            <div style="font-family:'Barlow Condensed',sans-serif; font-size:38px; font-weight:800; text-transform:uppercase; line-height:1.05;">REGEDITS CEGOS E GENÉRICOS</div>
            <p style="font-size:23px; color:#B7C0D4; margin-top:8px;">Um script copiado do YouTube não sabe se sua CPU é Intel ou Ryzen, se usa SSD NVMe ou qual build do Windows está instalada.</p>
          </div>
        </div>

        <div class="hud-box" style="padding:26px 30px; display:flex; gap:22px; align-items:flex-start; border-color:rgba(255,42,75,0.35);">
          <div style="min-width:52px; height:52px; background:rgba(255,42,75,0.16); border:2px solid #FF2A4B; color:#FF2A4B; font-family:'JetBrains Mono',monospace; font-size:28px; font-weight:800; display:flex; align-items:center; justify-content:center;">✕</div>
          <div>
            <div style="font-family:'Barlow Condensed',sans-serif; font-size:38px; font-weight:800; text-transform:uppercase; line-height:1.05;">ANTI-CHEAT, REDE E TELA AZUL</div>
            <p style="font-size:23px; color:#B7C0D4; margin-top:8px;">Desativar serviços errados gera erro no Vanguard/FACEIT AC, perda de pacotes e travamentos aleatórios.</p>
          </div>
        </div>

        <div class="hud-box" style="padding:26px 30px; display:flex; gap:22px; align-items:flex-start; border-color:rgba(255,42,75,0.35);">
          <div style="min-width:52px; height:52px; background:rgba(255,42,75,0.16); border:2px solid #FF2A4B; color:#FF2A4B; font-family:'JetBrains Mono',monospace; font-size:28px; font-weight:800; display:flex; align-items:center; justify-content:center;">✕</div>
          <div>
            <div style="font-family:'Barlow Condensed',sans-serif; font-size:38px; font-weight:800; text-transform:uppercase; line-height:1.05;">ZERO BACKUP OU REVERSÃO</div>
            <p style="font-size:23px; color:#B7C0D4; margin-top:8px;">Quando o sistema instabiliza dias depois, você não sabe o que foi alterado e acaba formatando o PC.</p>
          </div>
        </div>
      </div>

      <div style="margin-top:26px; padding:22px 26px; background:rgba(0,230,118,0.1); border-left:6px solid #00E676; font-size:23px; font-weight:700; color:#F5F7FA;">
        <span style="color:#00E676;">PADRÃO VORTEX TUNE:</span> backup completo antes de começar + ajustes seguros, testados e 100% reversíveis.
      </div>
    `),
  },

  // SLIDE 04 — 4 GARGALOS OCULTOS
  {
    file: 'slide_04_4_gargalos.png',
    html: wrapSlide(4, 'DIAGNÓSTICO // ONDE O PC PERDE PERFORMANCE', `
      <div class="eyebrow"><span class="sq"></span> ENGENHARIA DE SISTEMA</div>
      <div class="headline-md">
        4 GARGALOS OCULTOS<br />
        <span class="c-orange">MATANDO SEU 1% LOW</span>
      </div>

      <div style="display:grid; grid-template-columns:1fr 1fr; gap:22px; margin-top:34px;">
        <div class="hud-box" style="padding:28px;">
          <div style="font-family:'JetBrains Mono',monospace; font-size:20px; font-weight:800; color:#FF3B1D; margin-bottom:10px;">01 // ENERGIA &amp; C-STATES</div>
          <div style="font-family:'Barlow Condensed',sans-serif; font-size:40px; font-weight:800; text-transform:uppercase; line-height:1.05;">CLOCK OSCILANDO</div>
          <p style="font-size:22px; color:#B7C0D4; margin-top:12px; line-height:1.42;">Economia de energia do Windows e estados profundos da CPU derrubam o clock em milissegundos no meio do combate.</p>
        </div>

        <div class="hud-box" style="padding:28px;">
          <div style="font-family:'JetBrains Mono',monospace; font-size:20px; font-weight:800; color:#FF3B1D; margin-bottom:10px;">02 // DPC LATENCY</div>
          <div style="font-family:'Barlow Condensed',sans-serif; font-size:40px; font-weight:800; text-transform:uppercase; line-height:1.05;">DRIVERS INCHADOS</div>
          <p style="font-size:22px; color:#B7C0D4; margin-top:12px; line-height:1.42;">Telemetria, overlays e drivers sujos criam filas de interrupção que deixam o mouse e o vídeo com atraso.</p>
        </div>

        <div class="hud-box" style="padding:28px;">
          <div style="font-family:'JetBrains Mono',monospace; font-size:20px; font-weight:800; color:#FF3B1D; margin-bottom:10px;">03 // BIOS &amp; RAM</div>
          <div style="font-family:'Barlow Condensed',sans-serif; font-size:40px; font-weight:800; text-transform:uppercase; line-height:1.05;">XMP/EXPO DESLIGADO</div>
          <p style="font-size:22px; color:#B7C0D4; margin-top:12px; line-height:1.42;">Memória rodando no padrão de fábrica (2133/2400MHz) estrangula diretamente o processador em jogos CPU-bound.</p>
        </div>

        <div class="hud-box" style="padding:28px;">
          <div style="font-family:'JetBrains Mono',monospace; font-size:20px; font-weight:800; color:#FF3B1D; margin-bottom:10px;">04 // 2º PLANO</div>
          <div style="font-family:'Barlow Condensed',sans-serif; font-size:40px; font-weight:800; text-transform:uppercase; line-height:1.05;">BLOAT INVISÍVEL</div>
          <p style="font-size:22px; color:#B7C0D4; margin-top:12px; line-height:1.42;">Dezenas de tarefas agendadas e apps ocultos disputam cache L3, RAM e ciclos de CPU enquanto você joga.</p>
        </div>
      </div>

      <div style="margin-top:26px; font-family:'JetBrains Mono',monospace; font-size:20px; font-weight:700; color:#939BB0; text-align:center;">
        SEU PC NÃO É FRACO. <span style="color:#F5F7FA;">ELE SÓ ESTÁ MAL CONFIGURADO.</span>
      </div>
    `),
  },

  // SLIDE 05 — PROVA REAL (CARD DE TELEMETRIA)
  {
    file: 'slide_05_prova_real.png',
    html: wrapSlide(5, 'BENCHMARK // ANTES VS. DEPOIS', `
      <div class="eyebrow"><span class="sq"></span> SEM TROCAR NENHUMA PEÇA</div>
      <div class="headline-md">
        MESMO HARDWARE.<br />
        <span class="c-green">OUTRO NÍVEL DE RESPOSTA.</span>
      </div>

      <div class="hud-box" style="margin-top:34px; padding:34px 36px; border-color:#343A4A;">
        <div style="display:flex; justify-content:space-between; align-items:center; border-bottom:2px solid #262A36; padding-bottom:20px; margin-bottom:24px;">
          <div>
            <div style="font-family:'JetBrains Mono',monospace; font-size:17px; color:#939BB0; letter-spacing:0.1em;">TELEMETRIA DE REFERÊNCIA // VORTEX TUNE</div>
            <div style="font-family:'Barlow Condensed',sans-serif; font-size:44px; font-weight:900; text-transform:uppercase; margin-top:4px;">CS2 — COMPETITIVO (1080P)</div>
          </div>
          <div style="font-family:'JetBrains Mono',monospace; font-size:18px; font-weight:800; background:#D9FF00; color:#0A0B0E; padding:8px 16px;">PRO + BIOS</div>
        </div>

        ${[
          { label: 'AVG FPS', before: '284', after: '446', delta: '+57%' },
          { label: '1% LOW', before: '112', after: '241', delta: '+115%' },
          { label: 'FRAME TIME', before: '11.4ms', after: '4.1ms', delta: '-64%' },
          { label: 'TEMP CPU', before: '83°C', after: '70°C', delta: '-13°C' },
        ].map(m => `
          <div style="display:grid; grid-template-columns:190px 1fr 48px 1.35fr; align-items:center; padding:20px 24px; background:#0D0F15; border:1.5px solid #262A36; margin-bottom:14px;">
            <span style="font-family:'JetBrains Mono',monospace; font-size:21px; font-weight:800; color:#939BB0;">${m.label}</span>
            <span style="font-family:'JetBrains Mono',monospace; font-size:34px; font-weight:800; color:#FF2A4B; text-align:right;">${m.before}</span>
            <span style="font-family:'JetBrains Mono',monospace; font-size:28px; color:#939BB0; text-align:center;">→</span>
            <span style="font-family:'JetBrains Mono',monospace; font-size:38px; font-weight:800; color:#00E676;">${m.after} <span style="font-size:22px; background:rgba(0,230,118,0.14); padding:4px 10px; margin-left:8px;">${m.delta}</span></span>
          </div>
        `).join('')}

        <div style="font-family:'JetBrains Mono',monospace; font-size:15px; color:#8B92A5; margin-top:16px;">
          * Ganhos reais variam conforme peças, temperatura e estado atual do Windows. Entregamos relatório Antes/Depois na sua máquina.
        </div>
      </div>
    `),
  },

  // SLIDE 06 — CTA AUTOMAÇÃO "FPS"
  {
    file: 'slide_06_cta_fps.png',
    html: wrapSlide(6, 'DIAGNÓSTICO GRATUITO // DIRECT', `
      <div class="eyebrow" style="color:#D9FF00; border-color:rgba(217,255,0,0.45); background:rgba(217,255,0,0.08);"><span class="sq" style="background:#D9FF00;"></span> ANÁLISE GRATUITA DA SUA CONFIG</div>
      <div class="headline" style="font-size:92px;">
        QUER SABER QUANTO<br />
        SEU PC ESTÁ<br />
        <span class="c-orange">DESPERDIÇANDO?</span>
      </div>

      <div class="hud-box" style="margin-top:36px; border:3px solid #FF3B1D; background:linear-gradient(135deg, rgba(255,59,29,0.16) 0%, #13151C 60%); text-align:center; padding:42px 34px;">
        <div style="font-family:'JetBrains Mono',monospace; font-size:24px; font-weight:800; color:#F5F7FA; letter-spacing:0.14em;">COMENTE AQUI EMBAIXO:</div>
        <div style="font-family:'Barlow Condensed',sans-serif; font-size:138px; font-weight:900; line-height:0.95; color:#FF3B1D; letter-spacing:0.06em; margin:12px 0; text-shadow:0 0 36px rgba(255,59,29,0.45);">"FPS"</div>
        <p style="font-size:26px; font-weight:600; color:#DDE3F0; max-width:740px; margin:0 auto; line-height:1.38;">
          Eu te mando uma mensagem no Direct para fazermos o <strong style="color:#00E676;">diagnóstico gratuito</strong> do seu PC no WhatsApp.
        </p>
      </div>

      <div style="display:grid; grid-template-columns:1fr 1fr; gap:18px; margin-top:26px;">
        <div style="background:#13151C; border:1.5px solid #262A36; padding:20px 22px;">
          <div style="font-family:'JetBrains Mono',monospace; font-size:16px; font-weight:800; color:#FF3B1D;">OPÇÃO 01 // ESCALA</div>
          <div style="font-size:23px; font-weight:800; margin-top:4px;">Software Guiado Vortex</div>
          <div style="font-size:18px; color:#939BB0; margin-top:4px;">Ajustes seguros com backup automático.</div>
        </div>
        <div style="background:#13151C; border:1.5px solid #262A36; padding:20px 22px;">
          <div style="font-family:'JetBrains Mono',monospace; font-size:16px; font-weight:800; color:#00E676;">OPÇÃO 02 // PRO 1 A 1</div>
          <div style="font-size:23px; font-weight:800; margin-top:4px;">Otimização Remota + BIOS</div>
          <div style="font-size:18px; color:#939BB0; margin-top:4px;">Ajuste manual completo ao vivo no seu PC.</div>
        </div>
      </div>
    `, 'COMENTE "FPS" ↓', true),
  },
];

function renderPng(htmlFile, pngFile, width, height) {
  const url = pathToFileURL(htmlFile).href;
  execFileSync(CHROME, [
    '--headless=new',
    '--disable-gpu',
    '--no-sandbox',
    '--hide-scrollbars',
    '--force-device-scale-factor=1',
    `--window-size=${width},${height}`,
    '--virtual-time-budget=4500',
    `--screenshot=${pngFile}`,
    url,
  ], { stdio: 'pipe' });
}

console.log('Exporting 5 highlight covers (1080x1080)...');
for (const h of highlights) {
  const htmlPath = path.join(SRC_DIR, h.file.replace('.png', '.html'));
  const pngPath = path.join(DESTAQUES_DIR, h.file);
  fs.writeFileSync(htmlPath, renderHighlightHtml(h), 'utf8');
  renderPng(htmlPath, pngPath, 1080, 1080);
  console.log('  OK:', pngPath);
}

console.log('Exporting 6 carousel slides (1080x1350)...');
for (const s of slides) {
  const htmlPath = path.join(SRC_DIR, s.file.replace('.png', '.html'));
  const pngPath = path.join(CARROSSEL_DIR, s.file);
  fs.writeFileSync(htmlPath, s.html, 'utf8');
  renderPng(htmlPath, pngPath, 1080, 1350);
  console.log('  OK:', pngPath);
}

console.log('ALL 11 PNGs EXPORTED SUCCESSFULLY!');
