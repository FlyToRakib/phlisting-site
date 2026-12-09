#!/usr/bin/env node
// Product Hunt launch banners, for any product.
//
// The reference implementation of section 6 of
// product-hunt-media-assets-skill.md: a deep-navy canvas lit by two radial
// glows, a gradient display headline, the Product Hunt upvote widget, the
// product's own logo on a white pill, and a ghosted icon layer underneath
// that gives the thing depth instead of leaving it flat.
//
//   node docs/product-hunt-media/banner.js
//   node docs/product-hunt-media/banner.js --out ./assets --config ./my-product.json
//
// Three moments, three shapes each:
//
//   coming-soon   before the day      "Live soon on Product Hunt"
//   live          launch morning      "Give an upvote on Product Hunt"
//   rank          after the result    "Day Rank #N -- thank you"
//
// Everything a product needs to change lives in CONFIG below, or in the JSON
// file passed with --config. Nothing else in this file is product-specific.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { createRequire } from 'node:module';

const HERE = path.dirname(fileURLToPath(import.meta.url));
const WEB_DIR = path.resolve(HERE, '..', '..', 'phlisting-web');
const { chromium } = createRequire(path.join(WEB_DIR, 'package.json'))('playwright');

/* ────────────────────────────── the product ────────────────────────────── */

const CONFIG = {
  name: 'PHListing',
  // The product's own accent, used for its wordmark and the "live" flash.
  // Everything else on the banner is Product Hunt's palette.
  accent: '#FF6154',
  // The square mark. An inline SVG string, or { file: 'path/to/logo.png' }.
  logo: '<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">'
    + '<rect width="100" height="100" rx="22" fill="#ff6154"/>'
    + '<path d="M22 57.2 50 32l28 25.2v17L50 49 22 74.2Z" fill="#fff"/></svg>',
  // Seven words or fewer. Shown on the coming-soon banner.
  promise: 'Write the listing. Launch through the API.',
  url: 'phlisting.app',
  date: '15 November 2026',
  time: '08:00 AM PT',
  // Real numbers only. Leave votes null before there are any.
  votes: 948,
  rank: 10,
};

/* ─────────────────────────────── the system ─────────────────────────────── */

// Product Hunt's own colours, fixed for every product. Sampled, not guessed.
const T = {
  coral: '#FF6154',
  coralDeep: '#E8412F',
  tint: '#FFF1EF',
  ink: '#0F1424',
  white: '#FFFFFF',
  muted: '#A1AAB7',
};

/**
 * The canvas is built from the product's own accent, not from a fixed navy.
 * Ten launches rendered with one hardcoded background look like ten copies of
 * the same poster; derived this way, a blue product gets a navy field, a green
 * one a deep forest, a purple one a deep violet -- same depth, same structure,
 * same Product Hunt coral on top, but unmistakably that product's banner.
 */
function hueOf(hex) {
  const n = hex.replace('#', '');
  const [r, g, b] = [0, 2, 4].map((i) => parseInt(n.slice(i, i + 2), 16) / 255);
  const max = Math.max(r, g, b);
  const d = max - Math.min(r, g, b);
  if (!d) return 222;                                   // a grey mark: fall back to navy
  const h = max === r ? ((g - b) / d) % 6 : max === g ? (b - r) / d + 2 : (r - g) / d + 4;
  return (h * 60 + 360) % 360;
}

function canvasOf(accent) {
  const h = Math.round(hueOf(accent));
  const alt = Math.round((h + 32) % 360);               // the second light, a shade along
  return {
    base: `hsl(${h} 78% 8%)`,
    deep: `hsl(${h} 86% 5%)`,
    third: `hsl(${alt} 74% 7%)`,
    glowA: `hsla(${h} 76% 30% / .58)`,
    glowB: `hsla(${alt} 80% 31% / .60)`,
    glowCore: `hsla(${h} 68% 22% / .50)`,
  };
}

/** Grain, so a large flat gradient does not band on a phone screen. */
const NOISE = `url("data:image/svg+xml,${encodeURIComponent(
  '<svg xmlns="http://www.w3.org/2000/svg" width="180" height="180">'
  + '<filter id="n"><feTurbulence type="fractalNoise" baseFrequency="0.85" numOctaves="3"/>'
  + '<feColorMatrix type="saturate" values="0"/></filter>'
  + '<rect width="180" height="180" filter="url(#n)" opacity="0.5"/></svg>',
)}")`;

const ICON = {
  // Outlined, so the ghost layer reads as texture rather than as a sticker.
  thumb: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.1"'
    + ' stroke-linejoin="round"><path d="M7 22V10l5-8a2.5 2.5 0 0 1 2.4 3.2L13.2 9H19a2.5 2.5 0'
    + ' 0 1 2.4 3.1l-1.8 7A2.5 2.5 0 0 1 17.2 21H7Z"/><rect x="2" y="10" width="5" height="12"'
    + ' rx="1.4"/></svg>',
  arrow: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4"'
    + ' stroke-linecap="round" stroke-linejoin="round"><path d="M12 3v16M5 13l7 7 7-7"/></svg>',
  spark: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 0c.6 6.3 5.1 10.8 12 12'
    + '-6.9 1.2-11.4 5.7-12 12-.6-6.3-5.1-10.8-12-12C6.9 10.8 11.4 6.3 12 0Z"/></svg>',
  heart: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 21s-8.5-5.2-8.5-11A4.9 4.9 0'
    + ' 0 1 12 7a4.9 4.9 0 0 1 8.5 3c0 5.8-8.5 11-8.5 11Z"/></svg>',
  wifi: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4"'
    + ' stroke-linecap="round"><circle cx="5" cy="12" r="2.1" fill="currentColor" stroke="none"/>'
    + '<path d="M10.2 7.6A6.6 6.6 0 0 1 12.6 12a6.6 6.6 0 0 1-2.4 4.4"/>'
    + '<path d="M15.1 4.2A11 11 0 0 1 19 12a11 11 0 0 1-3.9 7.8"/></svg>',
  clock: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"'
    + ' stroke-linecap="round"><circle cx="12" cy="13" r="8"/><path d="M12 9v4l2.5 2M5 4 2 7M19 4l3 3"/></svg>',
  arrowRight: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"'
    + ' stroke-linecap="round" stroke-linejoin="round"><path d="M4 12h15M13 6l6 6-6 6"/></svg>',
};

/** The Product Hunt mark: a coral disc with the cat-ear P, drawn to their shape. */
const PH_MARK = (size) => `
  <span class="ph-mark" style="width:${size}px;height:${size}px">
    <svg viewBox="0 0 40 40"><circle cx="20" cy="20" r="20" fill="${T.coral}"/>
      <path d="M22.5 11H15v18h4.2v-5.4h3.3a6.3 6.3 0 0 0 0-12.6Zm0 8.8h-3.3v-5h3.3a2.5 2.5 0 0 1 0 5Z"
        fill="#fff"/></svg>
  </span>`;

/* ───────────────────────────────── shapes ───────────────────────────────── */

// One design, three frames. `s` scales every length from the 1080 square, so
// nothing is ever cropped out of another shape -- each one is laid out.
const SHAPES = {
  '1x1': { w: 1080, h: 1080, s: 1, stack: 'column' },
  '16x9': { w: 1600, h: 900, s: 0.92, stack: 'split' },
  '9x16': { w: 1080, h: 1920, s: 1.08, stack: 'column' },
};

/* ─────────────────────────────── components ─────────────────────────────── */

const px = (n, s) => `${Math.round(n * s)}px`;

function logoMark(cfg, size, s) {
  if (typeof cfg.logo === 'object' && cfg.logo.file) {
    const b64 = fs.readFileSync(path.resolve(cfg.logo.file)).toString('base64');
    const ext = path.extname(cfg.logo.file).slice(1).toLowerCase();
    return `<img src="data:image/${ext === 'svg' ? 'svg+xml' : ext};base64,${b64}"
      style="width:${px(size, s)};height:${px(size, s)};border-radius:${px(size * 0.22, s)}">`;
  }
  return `<span style="width:${px(size, s)};height:${px(size, s)};display:block">${cfg.logo}</span>`;
}

/** The product's own badge: white pill, its mark, its wordmark in its colour. */
function productPill(cfg, s, scale = 1) {
  return `
  <div class="pill" style="
    height:${px(132 * scale, s)}; border-radius:999px; padding:0 ${px(52 * scale, s)};
    gap:${px(24 * scale, s)}; box-shadow:0 ${px(9 * scale, s)} 0 rgba(104,26,20,.85),
      0 ${px(30 * scale, s)} ${px(60 * scale, s)} rgba(0,0,0,.45);">
    ${logoMark(cfg, 60 * scale, s)}
    <span style="font-size:${px(60 * scale, s)}; font-weight:700; letter-spacing:-.025em;
      color:${cfg.accent}">${cfg.name}</span>
  </div>`;
}

/**
 * The Product Hunt upvote widget. This is the shape everyone recognises, and
 * the only number on the banner: it must be the real one. Where Product Hunt
 * gives you an official embed for your launch, prefer that over this.
 */
function upvoteCard(cfg, s, { votes = cfg.votes, scale = 1 } = {}) {
  const count = votes == null ? '&#9679;&#9679;&#9679;' : votes;
  return `
  <div class="upvote" style="
    height:${px(212 * scale, s)}; border-radius:${px(26 * scale, s)};
    box-shadow:0 ${px(34 * scale, s)} ${px(70 * scale, s)} rgba(0,0,0,.42);">
    <div class="upvote-main" style="padding:0 ${px(54 * scale, s)}; gap:${px(30 * scale, s)}">
      ${PH_MARK(Math.round(96 * scale * s))}
      <span style="font-size:${px(58 * scale, s)}; font-weight:800; letter-spacing:-.02em;
        color:${T.ink}">Product Hunt</span>
    </div>
    <div class="upvote-count" style="width:${px(250 * scale, s)}; gap:${px(6 * scale, s)}">
      <span style="
        width:0;height:0;
        border-left:${px(31 * scale, s)} solid transparent;
        border-right:${px(31 * scale, s)} solid transparent;
        border-bottom:${px(34 * scale, s)} solid ${T.coral};
        border-radius:${px(5 * scale, s)};"></span>
      <span style="font-size:${px(62 * scale, s)}; font-weight:800; letter-spacing:-.01em;
        color:${T.ink}">${count}</span>
    </div>
  </div>`;
}

/** Two-up row: the product's site on its own colour, Product Hunt on white. */
function splitCard(cfg, s) {
  return `
  <div class="split" style="height:${px(236, s)}; border-radius:${px(26, s)};
    box-shadow:0 ${px(34, s)} ${px(70, s)} rgba(0,0,0,.42)">
    <div class="split-a" style="background:${cfg.accent}; gap:${px(22, s)}">
      <span class="ring" style="width:${px(66, s)};height:${px(66, s)}">
        <i style="width:${px(34, s)};height:${px(34, s)};color:#fff">${ICON.arrowRight}</i>
      </span>
      <span style="font-size:${px(46, s)};font-weight:600;color:#fff">${cfg.url}</span>
    </div>
    <div class="split-b" style="gap:${px(22, s)}">
      ${PH_MARK(Math.round(78 * s))}
      <span style="font-size:${px(46, s)};font-weight:800;color:${T.ink};letter-spacing:-.02em">Product Hunt</span>
    </div>
  </div>`;
}

/** The layer that stops a banner looking like a slide: ghosts, sparks, hearts. */
function decor(s, { confetti = false } = {}) {
  const ghost = (left, top, size, rot, op) => `
    <i class="ghost" style="left:${left}%;top:${top}%;width:${px(size, s)};height:${px(size, s)};
      transform:rotate(${rot}deg);opacity:${op}">${ICON.thumb}</i>`;
  const spark = (left, top, size, op, color) => `
    <i class="spark" style="left:${left}%;top:${top}%;width:${px(size, s)};height:${px(size, s)};
      opacity:${op};color:${color}">${ICON.spark}</i>`;
  const heart = (left, top, size, op, color) => `
    <i class="spark" style="left:${left}%;top:${top}%;width:${px(size, s)};height:${px(size, s)};
      opacity:${op};color:${color}">${ICON.heart}</i>`;
  const streamer = (left, top, rot, len, color) => `
    <i class="streamer" style="left:${left}%;top:${top}%;height:${px(len, s)};
      transform:rotate(${rot}deg);background:${color}"></i>`;

  return `
  <div class="decor">
    ${ghost(6, 56, 190, -14, 0.05)}
    ${ghost(79, 66, 240, 12, 0.05)}
    ${ghost(42, 83, 150, -6, 0.04)}
    ${spark(79, 54.5, 60, 0.95, '#fff')}
    ${spark(85.5, 59, 32, 0.9, T.coral)}
    ${spark(13.5, 29, 26, 0.5, '#fff')}
    ${heart(70, 7.5, 28, 0.9, T.coral)}
    ${heart(83.4, 3.4, 44, 1, '#fff')}
    ${heart(89, 10.5, 21, 0.75, '#fff')}
    <span class="blob" style="left:83%;top:5.6%;width:${px(48, s)};height:${px(138, s)}"></span>
    ${confetti ? [
    // Corners only. A streamer across a headline is confetti on the reader's face.
    streamer(4.5, 4, 18, 140, '#5ad1ff'), streamer(9.5, 1.5, -22, 112, '#ffd166'),
    streamer(2.5, 12, 34, 86, '#c084fc'),
    streamer(93, 3, 20, 150, '#4ade80'), streamer(96.5, 11, -16, 104, '#ff9f68'),
  ].join('') : ''}
  </div>`;
}

/* ──────────────────────────────── variants ──────────────────────────────── */

const VARIANTS = {
  'coming-soon': (cfg, s, shape) => ({
    confetti: true,
    caption: null,
    body: `
      ${productPill(cfg, s)}
      <h1 class="display" style="font-size:${px(shape === 'split' ? 104 : 112, s)}">
        Live soon on <i class="wifi" style="width:${px(72, s)};height:${px(72, s)}">${ICON.wifi}</i>
      </h1>
      ${splitCard(cfg, s)}
      <div class="rule" style="width:${px(74, s)};height:${px(6, s)}"></div>
      <p class="meta" style="font-size:${px(50, s)}">${cfg.date}</p>
      <p class="meta strong" style="font-size:${px(54, s)}">
        <i style="width:${px(50, s)};height:${px(50, s)};color:${T.muted}">${ICON.clock}</i> ${cfg.time}
      </p>`,
  }),

  live: (cfg, s) => ({
    caption: 'Show your love for',
    body: `
      ${productPill(cfg, s)}
      <h1 class="display" style="font-size:${px(97, s)};white-space:nowrap">Give an Upvote on</h1>
      <div class="rule" style="width:${px(100, s)};height:${px(7, s)}"></div>
      ${upvoteCard(cfg, s)}
      <p class="flash" style="font-size:${px(96, s)};color:${cfg.accent}">
        Live Now <i class="wifi" style="width:${px(74, s)};height:${px(74, s)}">${ICON.wifi}</i>
      </p>`,
  }),

  rank: (cfg, s) => ({
    confetti: true,
    caption: 'Thank You, We Made It!',
    body: `
      <h1 class="display" style="font-size:${px(150, s)};line-height:.98;white-space:nowrap">Day Rank #${cfg.rank}</h1>
      ${upvoteCard(cfg, s)}
      <p class="sub" style="font-size:${px(66, s)}">Vote for Us to Go #1</p>
      ${productPill(cfg, s, 0.86)}`,
  }),
};

/* ──────────────────────────────── the page ──────────────────────────────── */

function html(cfg, variant, shapeName) {
  const { w, h, s, stack } = SHAPES[shapeName];
  const v = VARIANTS[variant](cfg, s, stack);
  const gap = stack === 'split' ? 34 : 46;
  const C = canvasOf(cfg.accent);

  return `<!doctype html><html><head><meta charset="utf-8">
<link href="https://fonts.googleapis.com/css2?family=Poppins:wght@400;600;700;800&display=swap" rel="stylesheet">
<style>
  *{box-sizing:border-box;margin:0;padding:0}
  body{background:#000}
  #banner{
    position:relative; width:${w}px; height:${h}px; overflow:hidden;
    font-family:Poppins,"Segoe UI",system-ui,sans-serif; color:#fff;
    display:flex; flex-direction:column; align-items:center; justify-content:center;
    gap:${px(gap, s)}; padding:${px(76, s)} ${px(72, s)} ${px(88, s)};
    background:
      radial-gradient(${px(1250, s)} ${px(980, s)} at 6% 16%,  ${C.glowA}, transparent 62%),
      radial-gradient(${px(1150, s)} ${px(950, s)} at 94% 90%, ${C.glowB}, transparent 60%),
      radial-gradient(${px(980, s)}  ${px(760, s)} at 50% 46%, ${C.glowCore}, transparent 72%),
      linear-gradient(162deg, ${C.base} 0%, ${C.deep} 56%, ${C.third} 100%);
  }
  /* Grain first, vignette over it: flat navy bands badly on a phone. */
  #banner::before{content:"";position:absolute;inset:0;background-image:${NOISE};
    background-size:${px(180, s)} ${px(180, s)};opacity:.05;mix-blend-mode:overlay;pointer-events:none}
  #banner::after{content:"";position:absolute;inset:0;pointer-events:none;
    background:radial-gradient(125% 125% at 50% 48%, transparent 52%, rgba(0,0,0,.52) 100%)}
  .decor{position:absolute;inset:0;pointer-events:none}
  .decor i{position:absolute;display:block}
  .decor svg{width:100%;height:100%;display:block}
  .ghost{color:#9fb4ff}
  .spark{filter:drop-shadow(0 0 ${px(18, s)} rgba(255,255,255,.35))}
  .blob{position:absolute;display:block;border-radius:50% 50% 50% 50%/42% 42% 58% 58%;
    background:linear-gradient(168deg,#ffb4a6 0%,${T.coral} 34%,#9c2433 72%,rgba(60,12,24,0) 100%);
    filter:blur(${px(1, s)});opacity:.95;transform:rotate(14deg) scaleX(.86)}
  .streamer{position:absolute;display:block;width:${px(7, s)};border-radius:999px;opacity:.85}
  /* In flow, not absolute: it must never land on the caption behind it. */
  .top-arrow{display:block;flex:none;width:${px(92, s)};height:${px(92, s)};
    color:#2f3c6b;opacity:.95;margin-bottom:${px(-14, s)}}
  .top-arrow svg{width:100%;height:100%;display:block}
  .content{position:relative;display:flex;flex-direction:column;align-items:center;
    gap:${px(gap, s)};width:100%;max-width:${px(1010, s)}}
  .caption{font-size:${px(56, s)};font-weight:600;color:#dbe2ef;letter-spacing:-.01em;text-align:center}
  .display{
    font-weight:800;letter-spacing:-.035em;line-height:1.02;text-align:center;
    background:linear-gradient(97deg,#FFFFFF 0%,#FFE4DE 34%,${T.coral} 74%,${T.coralDeep} 100%);
    -webkit-background-clip:text;background-clip:text;color:transparent;
    display:flex;align-items:center;justify-content:center;gap:${px(22, s)};flex-wrap:wrap}
  .display .wifi{color:${T.coral};-webkit-text-fill-color:initial}
  .rule{background:${T.coral};border-radius:999px;opacity:.9}
  .sub{font-weight:500;color:#e7ecf6;text-align:center;letter-spacing:-.015em}
  .meta{color:${T.muted};font-weight:500;display:flex;align-items:center;gap:${px(16, s)}}
  .meta.strong{color:#dbe2ef;font-weight:600}
  .flash{font-weight:800;letter-spacing:-.03em;display:flex;align-items:center;gap:${px(20, s)}}
  .pill{display:inline-flex;align-items:center;background:#fff}
  .upvote{display:flex;align-items:stretch;background:#fff;overflow:hidden;width:100%;
    max-width:${px(880, s)}}
  .upvote-main{flex:1;display:flex;align-items:center}
  .upvote-count{background:${T.tint};display:flex;flex-direction:column;
    align-items:center;justify-content:center}
  .ph-mark{display:block;flex:none}
  .ph-mark svg{width:100%;height:100%;display:block}
  .split{display:flex;align-items:stretch;overflow:hidden;width:100%;max-width:${px(940, s)}}
  .split-a,.split-b{flex:1;display:flex;align-items:center;justify-content:center}
  .split-b{background:#fff}
  .ring{display:inline-flex;align-items:center;justify-content:center;border-radius:999px;
    border:${px(3, s)} solid rgba(255,255,255,.75)}
  .ring i{display:block}
  .ring svg{width:100%;height:100%}
</style></head><body>
<div id="banner">
  ${decor(s, { confetti: Boolean(v.confetti) })}
  <div class="content">
    <i class="top-arrow">${ICON.arrow}</i>
    ${v.caption ? `<p class="caption">${v.caption}</p>` : ''}
    ${v.body}
  </div>
</div></body></html>`;
}

/* ──────────────────────────────── rendering ─────────────────────────────── */

const args = process.argv.slice(2);
const argOf = (flag, fallback) => {
  const i = args.indexOf(flag);
  return i === -1 ? fallback : args[i + 1];
};

const cfg = { ...CONFIG, ...(argOf('--config') ? JSON.parse(fs.readFileSync(argOf('--config'), 'utf8')) : {}) };
const OUT = path.resolve(argOf('--out', path.join(HERE, 'samples')));
const only = argOf('--only');
// Half-size JPEGs of the squares, for putting the set on a web page.
const previews = args.includes('--previews') ? path.resolve(argOf('--previews-out', OUT)) : null;

fs.mkdirSync(OUT, { recursive: true });
if (previews) fs.mkdirSync(previews, { recursive: true });

const browser = await chromium.launch();
const written = [];

for (const variant of Object.keys(VARIANTS)) {
  if (only && only !== variant) continue;
  for (const [shapeName, shape] of Object.entries(SHAPES)) {
    const page = await browser.newPage({
      viewport: { width: shape.w, height: shape.h },
      deviceScaleFactor: 1,
    });
    await page.setContent(html(cfg, variant, shapeName), { waitUntil: 'load' });
    // Give the webfont a moment; fall back silently if there is no network.
    await page.evaluate(() => document.fonts.ready).catch(() => {});
    const file = path.join(OUT, `social-${variant}-${shapeName}.png`);
    await page.locator('#banner').screenshot({ path: file });
    written.push(file);
    await page.close();

    // A half-size JPEG of the square, light enough to put on a web page.
    if (previews && shapeName === '1x1') {
      const small = await browser.newPage({
        viewport: { width: shape.w, height: shape.h },
        deviceScaleFactor: 0.5,
      });
      await small.setContent(html(cfg, variant, shapeName), { waitUntil: 'load' });
      await small.evaluate(() => document.fonts.ready).catch(() => {});
      const thumb = path.join(previews, `preview-${variant}.jpg`);
      await small.locator('#banner').screenshot({ path: thumb, type: 'jpeg', quality: 82 });
      written.push(thumb);
      await small.close();
    }
  }
}

await browser.close();

for (const f of written) {
  console.log(`${path.basename(f).padEnd(34)} ${(fs.statSync(f).size / 1024).toFixed(0)} KB`);
}
console.log(`\n${written.length} banners in ${OUT}`);
