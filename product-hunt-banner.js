#!/usr/bin/env node
// Product Hunt launch banners, for any product.
//
// The reference implementation of section 6 of
// product-hunt-media-assets-skill.md. Clean, minimal, high contrast:
//
//   - a near-black field tinted with the product's own hue, a fine grid that
//     fades out from the hero, and one soft glow of the product's colour
//     behind the Product Hunt badge;
//   - white type only, with one phrase in Product Hunt coral;
//   - the product's mark in its real brand colours, at the top;
//   - the Product Hunt badge as the hero object.
//
// Product colour is never used as text. It is used as light -- the glow and
// the tint of the field -- so it can never sink into its own background.
//
// Run it (Node 22+; on older Node rename it to .mjs):
//
//   npm i playwright && npx playwright install chromium      # once
//   node product-hunt-banner.js --config my-product.json --out ./assets
//
// my-product.json overrides any field of CONFIG below, for example:
//
//   { "name": "Lumen", "accent": "#7C3AED", "logo": { "file": "logo.png" },
//     "promise": "Notes that think in links, not folders.",
//     "link": "producthunt.com/posts/lumen", "date": "15 November 2026",
//     "votes": null }
//
// Three moments, three shapes each, nine files:
//
//   coming-soon   before the day
//   live          launch day
//   rank          after the result      (--only live renders one moment)
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { createRequire } from 'node:module';

const HERE = path.dirname(fileURLToPath(import.meta.url));

// Playwright from the PHListing repo when run there, otherwise from the folder
// it is run in. Anywhere else, once:  npm i playwright && npx playwright install chromium
const WEB_PKG = path.resolve(HERE, '..', '..', 'phlisting-web', 'package.json');
const anchor = fs.existsSync(WEB_PKG) ? WEB_PKG : path.join(process.cwd(), 'package.json');
let chromium;
try {
  ({ chromium } = createRequire(anchor)('playwright'));
} catch {
  console.error('Playwright is not installed here. Run:\n  npm i playwright && npx playwright install chromium');
  process.exit(1);
}

/* ────────────────────────────── the product ────────────────────────────── */

const CONFIG = {
  name: 'PHListing',
  // The product's brand colour. It tints the field and lights the glow;
  // it is never used for text.
  accent: '#FF6154',
  // The square mark, in its own colours. Inline SVG, or { file: 'logo.png' }.
  logo: '<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">'
    + '<rect width="100" height="100" rx="22" fill="#ff6154"/>'
    + '<path d="M22 57.2 50 32l28 25.2v17L50 49 22 74.2Z" fill="#fff"/></svg>',
  // One line, seven words or fewer. The live banner's sub-line.
  promise: 'Write the listing. Launch through the API.',
  // Where the reader should go. Shown small at the foot.
  link: 'producthunt.com/posts/phlisting',
  date: '15 November 2026',
  time: '12:01 AM PT',
  // Real numbers only. null before there are any.
  votes: 948,
  rank: 10,
  // Optional overrides for the three headlines. [Brackets] mark the one
  // phrase set in Product Hunt coral.
  headlines: {},
};

/* ─────────────────────────────── the system ─────────────────────────────── */

// Product Hunt's colours. Identical for every product.
const PH = {
  coral: '#FF6154',
  tint: '#FFF1EF',
  tintLine: '#F6D9D4',
  ink: '#0B0F19',
  label: '#8A90A0',
};

function hslOf(hex) {
  const n = hex.replace('#', '');
  const [r, g, b] = [0, 2, 4].map((i) => parseInt(n.slice(i, i + 2), 16) / 255);
  const max = Math.max(r, g, b);
  const min = Math.min(r, g, b);
  const l = (max + min) / 2;
  const d = max - min;
  if (!d) return { h: 0, s: 0, l };
  const s = d / (1 - Math.abs(2 * l - 1));
  const h = max === r ? ((g - b) / d) % 6 : max === g ? (b - r) / d + 2 : (r - g) / d + 4;
  return { h: (h * 60 + 360) % 360, s, l };
}

/**
 * The field, from the product's colour. Near-black with only a hint of the
 * hue, so white type always clears 15:1; the colour shows up as light, not
 * as paint. A grey or black mark has no hue to give, so it gets a cool slate.
 */
function fieldOf(accent) {
  let { h, s } = hslOf(accent);
  if (s < 0.15) { h = 228; s = 0.2; }
  h = Math.round(h);
  const sat = Math.round(Math.min(s * 100, 42));
  return {
    base: `hsl(${h} ${sat}% 5%)`,
    lift: `hsl(${h} ${Math.min(sat + 6, 48)}% 9%)`,
    glow: `hsla(${h} 88% 58% / .34)`,
    glowSoft: `hsla(${h} 88% 58% / .12)`,
  };
}

/** Grain, so the gradients do not band on a phone screen. */
const NOISE = `url("data:image/svg+xml,${encodeURIComponent(
  '<svg xmlns="http://www.w3.org/2000/svg" width="160" height="160">'
  + '<filter id="n"><feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves="3"/>'
  + '<feColorMatrix type="saturate" values="0"/></filter>'
  + '<rect width="160" height="160" filter="url(#n)"/></svg>',
)}")`;

/** The Product Hunt mark: a coral disc and a white P, optically centred. */
const PH_MARK = `<svg viewBox="0 0 40 40" aria-hidden="true">
  <circle cx="20" cy="20" r="20" fill="${PH.coral}"/>
  <path d="M16.6 11.2h6.6a6.4 6.4 0 0 1 0 12.8h-2.6v5H16.6Zm4 3.8v5.2h2.5a2.6 2.6 0 0 0 0-5.2Z" fill="#fff"/>
</svg>`;

/** Product Hunt's upvote triangle, with softened corners like the real button. */
const TRIANGLE = `<svg viewBox="0 0 26 22" aria-hidden="true">
  <path d="M11.3 1.6a2 2 0 0 1 3.4 0l10 16.8A2 2 0 0 1 23 21.4H3a2 2 0 0 1-1.7-3Z" fill="${PH.coral}"/>
</svg>`;

/* ───────────────────────────────── shapes ───────────────────────────────── */

// Each shape is laid out, never cropped from another. `s` scales every
// length from the 1080 square. `padY` on the vertical keeps the name and the
// link out of the top 250 px and bottom 340 px that Stories, Reels and TikTok
// cover with their own interface.
const SHAPES = {
  '1x1': { w: 1080, h: 1080, s: 1, layout: 'stack' },
  '16x9': { w: 1600, h: 900, s: 1, layout: 'split' },
  '9x16': { w: 1080, h: 1920, s: 1.3, layout: 'stack', padY: [270, 360] },
};

/* ─────────────────────────────── content ─────────────────────────────────── */

const esc = (t) => String(t).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
/** "[phrase]" becomes the one coral highlight; everything else stays white. */
const mark = (t) => esc(t).replace(/\[([^\]]+)\]/g, '<span class="hl">$1</span>');

function dateParts(date) {
  const [day, month] = String(date).trim().split(/\s+/);
  return { day: day ?? '', month: (month ?? '').slice(0, 3).toUpperCase() };
}

const MOMENTS = {
  'coming-soon': (c) => ({
    status: 'Coming soon',
    headline: c.headlines.comingSoon ?? 'Launching on [Product Hunt]',
    sub: `${c.date} · ${c.time}`,
    badge: { label: 'Get notified on', right: 'date' },
  }),
  live: (c) => ({
    status: 'Launch day',
    headline: c.headlines.live ?? 'We’re live on [Product Hunt]',
    sub: c.promise,
    badge: { label: 'Upvote us on', right: 'votes' },
  }),
  rank: (c) => ({
    status: 'Final results',
    headline: c.headlines.rank ?? `[#${c.rank}] Product of the Day`,
    sub: `Thank you to everyone who upvoted ${c.name}.`,
    badge: { label: 'Featured on', right: 'votes' },
  }),
};

/* ──────────────────────────────── the page ──────────────────────────────── */

function logoTag(cfg) {
  if (typeof cfg.logo === 'object' && cfg.logo.file) {
    const b64 = fs.readFileSync(path.resolve(cfg.logo.file)).toString('base64');
    const ext = path.extname(cfg.logo.file).slice(1).toLowerCase();
    return `<img alt="" src="data:image/${ext === 'svg' ? 'svg+xml' : ext};base64,${b64}">`;
  }
  return cfg.logo;
}

function html(cfg, moment, shapeName) {
  const { w, h, s, layout, padY } = SHAPES[shapeName];
  const m = MOMENTS[moment](cfg);
  const F = fieldOf(cfg.accent);
  const u = (n) => `${Math.round(n * s * 100) / 100}px`;
  const split = layout === 'split';
  const { day, month } = dateParts(cfg.date);

  const right = m.badge.right === 'date'
    ? `<div class="ph-right"><span class="ph-month">${esc(month)}</span><span class="ph-day">${esc(day)}</span></div>`
    : `<div class="ph-right"><i class="ph-tri">${TRIANGLE}</i>
        <span class="ph-count">${cfg.votes == null ? '—' : esc(cfg.votes)}</span></div>`;

  const glowAt = split ? '75% 52%' : '50% 66%';

  return `<!doctype html><html><head><meta charset="utf-8">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&display=block" rel="stylesheet">
<style>
  *{box-sizing:border-box;margin:0;padding:0}
  #banner{
    position:relative; width:${w}px; height:${h}px; overflow:hidden; color:#fff;
    font-family:Inter,"Segoe UI",system-ui,sans-serif;
    font-feature-settings:"ss01","cv11"; -webkit-font-smoothing:antialiased;
    background:
      radial-gradient(ellipse ${u(860)} ${u(600)} at ${glowAt}, ${F.glow}, transparent 70%),
      radial-gradient(ellipse 130% 85% at 50% 0%, ${F.lift}, ${F.base} 72%);
  }
  /* A fine grid, fading out from the centre: structure without noise. */
  .grid{position:absolute;inset:0;pointer-events:none;
    background-image:
      linear-gradient(rgba(255,255,255,.055) 1px, transparent 1px),
      linear-gradient(90deg, rgba(255,255,255,.055) 1px, transparent 1px);
    background-size:${u(64)} ${u(64)}; background-position:center center;
    -webkit-mask-image:radial-gradient(ellipse 62% 58% at ${glowAt}, #000 10%, transparent 78%);
            mask-image:radial-gradient(ellipse 62% 58% at ${glowAt}, #000 10%, transparent 78%)}
  .grain{position:absolute;inset:0;pointer-events:none;background-image:${NOISE};
    background-size:${u(160)} ${u(160)};opacity:.06;mix-blend-mode:overlay}

  .frame{position:relative;height:100%;
    ${split
    ? `display:grid;grid-template-columns:1fr auto;grid-template-rows:auto 1fr auto;
       column-gap:${u(72)};padding:${u(88)} ${u(104)};`
    : `display:flex;flex-direction:column;align-items:center;text-align:center;
       padding:${padY ? `${padY[0]}px ${u(80)} ${padY[1]}px` : `${u(84)} ${u(80)}`};`}
  }
  .lockup{display:flex;align-items:center;gap:${u(16)};
    ${split ? 'grid-column:1;grid-row:1;' : ''}}
  .lockup .mark{width:${u(56)};height:${u(56)};flex:none;display:block}
  .lockup .mark svg,.lockup .mark img{width:100%;height:100%;display:block;border-radius:${u(13)}}
  .lockup .name{font-size:${u(34)};font-weight:700;letter-spacing:-.02em}

  .body{display:flex;flex-direction:column;justify-content:center;
    ${split ? 'grid-column:1;grid-row:2;align-items:flex-start;' : 'flex:1;align-items:center;'}}
  .status{display:inline-flex;align-items:center;gap:${u(12)};
    padding:${u(10)} ${u(20)} ${u(10)} ${u(16)};border-radius:999px;
    background:rgba(255,255,255,.07);border:1px solid rgba(255,255,255,.14);
    font-size:${u(19)};font-weight:600;letter-spacing:.16em;text-transform:uppercase;
    color:rgba(255,255,255,.9);margin-bottom:${u(30)}}
  .status i{width:${u(10)};height:${u(10)};border-radius:50%;background:${PH.coral};
    box-shadow:0 0 0 ${u(5)} rgba(255,97,84,.22),0 0 ${u(16)} rgba(255,97,84,.9)}
  .headline{font-size:${u(split ? 80 : 84)};font-weight:800;line-height:1.05;
    letter-spacing:-.03em;text-wrap:balance;max-width:${u(split ? 620 : 780)}}
  .headline .hl{color:${PH.coral}}
  .sub{font-size:${u(28)};font-weight:400;line-height:1.4;color:rgba(255,255,255,.64);text-wrap:balance;
    margin-top:${u(20)};max-width:${u(760)}}

  .hero{display:flex;justify-content:center;
    ${split ? 'grid-column:2;grid-row:1/4;align-items:center;' : `margin-top:${u(56)};`}}
  .ph{display:flex;align-items:stretch;height:${u(150)};width:${u(700)};
    max-width:100%;background:#fff;border-radius:${u(22)};overflow:hidden;
    box-shadow:0 0 0 1px rgba(255,255,255,.10),0 ${u(30)} ${u(70)} ${u(-8)} rgba(0,0,0,.7),
      0 0 ${u(120)} ${F.glowSoft}}
  .ph-left{flex:1;display:flex;align-items:center;gap:${u(20)};padding:0 ${u(34)}}
  .ph-mark{width:${u(78)};height:${u(78)};flex:none;display:block}
  .ph-mark svg{width:100%;height:100%;display:block}
  .ph-text{display:flex;flex-direction:column;align-items:flex-start;gap:${u(6)};text-align:left}
  .ph-label{font-size:${u(15)};font-weight:700;letter-spacing:.16em;text-transform:uppercase;color:${PH.label}}
  .ph-name{font-size:${u(42)};font-weight:800;letter-spacing:-.025em;line-height:1;color:${PH.ink}}
  .ph-right{width:${u(168)};flex:none;display:flex;flex-direction:column;align-items:center;
    justify-content:center;gap:${u(8)};background:${PH.tint};border-left:1px solid ${PH.tintLine}}
  .ph-tri{width:${u(30)};height:${u(26)};display:block}
  .ph-tri svg{width:100%;height:100%;display:block}
  .ph-count{font-size:${u(42)};font-weight:800;letter-spacing:-.02em;line-height:1;color:${PH.ink}}
  .ph-month{font-size:${u(17)};font-weight:700;letter-spacing:.16em;color:${PH.coral};line-height:1}
  .ph-day{font-size:${u(48)};font-weight:800;letter-spacing:-.02em;line-height:1;color:${PH.ink}}

  .foot{font-size:${u(22)};font-weight:500;letter-spacing:.01em;color:rgba(255,255,255,.5);
    ${split ? 'grid-column:1;grid-row:3;' : ''}}
</style></head><body>
<div id="banner">
  <div class="grid"></div>
  <div class="grain"></div>
  <div class="frame">
    <div class="lockup"><span class="mark">${logoTag(cfg)}</span><span class="name">${esc(cfg.name)}</span></div>
    <div class="body">
      <span class="status"><i></i>${esc(m.status)}</span>
      <h1 class="headline">${mark(m.headline)}</h1>
      ${m.sub ? `<p class="sub">${esc(m.sub)}</p>` : ''}
      ${split ? '' : `<div class="hero">${badge()}</div>`}
    </div>
    ${split ? `<div class="hero">${badge()}</div>` : ''}
    <p class="foot">${esc(cfg.link)}</p>
  </div>
</div></body></html>`;

  function badge() {
    return `<div class="ph">
      <div class="ph-left"><i class="ph-mark">${PH_MARK}</i>
        <div class="ph-text"><span class="ph-label">${esc(m.badge.label)}</span>
          <span class="ph-name">Product Hunt</span></div></div>
      ${right}
    </div>`;
  }
}

/* ──────────────────────────────── rendering ─────────────────────────────── */

const args = process.argv.slice(2);
const argOf = (flag, fallback) => {
  const i = args.indexOf(flag);
  return i === -1 ? fallback : args[i + 1];
};

const fromFile = argOf('--config') ? JSON.parse(fs.readFileSync(argOf('--config'), 'utf8')) : {};
const cfg = { ...CONFIG, ...fromFile, headlines: { ...CONFIG.headlines, ...(fromFile.headlines ?? {}) } };
const OUT = path.resolve(argOf('--out', path.join(HERE, 'out')));
const only = argOf('--only');

fs.mkdirSync(OUT, { recursive: true });

const browser = await chromium.launch();
const written = [];

for (const moment of Object.keys(MOMENTS)) {
  if (only && only !== moment) continue;
  for (const [shapeName, shape] of Object.entries(SHAPES)) {
    const page = await browser.newPage({ viewport: { width: shape.w, height: shape.h } });
    await page.setContent(html(cfg, moment, shapeName), { waitUntil: 'networkidle' });
    // Never shoot mid font-swap: a fallback face ships unnoticed.
    await page.evaluate(() => document.fonts.ready).catch(() => {});
    const file = path.join(OUT, `social-${moment}-${shapeName}.png`);
    await page.locator('#banner').screenshot({ path: file });
    written.push(file);
    await page.close();
  }
}

await browser.close();
for (const f of written) console.log(`${path.basename(f).padEnd(32)} ${(fs.statSync(f).size / 1024).toFixed(0)} KB`);
console.log(`\n${written.length} banners in ${OUT}`);
