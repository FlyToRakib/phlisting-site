---
name: product-hunt-media-assets
description: Produce every image a Product Hunt launch of any product needs — the required 240x240 square logo, the 1270x760 gallery images, the video and demo links, and the three launch banners (coming soon, live now, day rank) in square, landscape and vertical, built on a specified Product Hunt design system rather than improvised. Use when preparing, regenerating or checking Product Hunt launch media, when asked what size a Product Hunt logo, thumbnail, screenshot, gallery image or launch-day share banner has to be, or when a launch needs its screenshots, promo graphics or upvote banners made.
---

# Product Hunt Media Assets Skill

**Reusable workflow for producing the logo, the gallery images, the video
and demo links, and the three launch banners — for any product.**

> **Purpose:** media only. This skill covers the pictures: the square logo,
> the gallery images, the two link fields beside them, and the three launch
> banners that carry the launch off Product Hunt — *coming soon*, *live now*
> and *day rank*. It does not write the name, tagline, description, launch
> tags or the maker comment.
>
> **Important:** this is a process, not a template pack. Never carry a
> headline, a claim, a screenshot, a metric or a brand colour over from
> another product. Every asset must come from the target product's own
> shipped interface and its own verified facts.

---

## 1. The specification

Verified on **2026-12-09** against Product Hunt's own help article
*"4. Build your product page"* (written 2026-11-01) and against the live
submission form's own `accept` list.

| Asset | Required? | Size | Formats | Max file size |
|---|---|---|---|---|
| **Logo** | **Required** | **240 × 240 px**, square | JPG, PNG, GIF (animated allowed) | **2 MB** |
| **Gallery images** | **At least 1 required**, 3 or more recommended | **1270 × 760 px** (≈ 5:3) | PNG, JPG, GIF, WebP — **no SVG** | not published; keep each under 2 MB |
| **Video** | Optional, recommended | — | a link (YouTube or Loom) | — |
| **Demo** | Optional, recommended | — | a link to a clickable walkthrough | — |

Facts worth knowing before you design anything:

- The logo is what people see **next to your launch on the leaderboard**, at
  a fraction of 240 px. It is the one image that decides whether anyone
  clicks.
- An **animated GIF logo only plays on hover**, so its first frame has to
  work as a still on its own.
- Gallery images must **show the product in use** — Product Hunt says so in
  as many words: screenshots of the core flow, a before-and-after, or a
  short GIF of the key moment. A gallery of logo variations is a wasted
  gallery.
- The **first gallery image is the one that travels** — it is what appears
  in the link preview when the launch is shared. Make slide 1 stand alone
  with no other slide beside it. *(Observed on live launches, not stated in
  Product Hunt's help article — check it on the day.)*
- The launch editor accepts up to **8 gallery images**. *(Observed in the
  editor; not a published number.)*
- Product Hunt's own "make it stand out" list asks for **3 or more images**
  and **a video or a demo**. Required gets you live; this gets you read.
- These numbers move. Re-check §11 before a launch you care about.
- The three **launch banners** are not Product Hunt fields and nothing above
  applies to them. Their sizes, palette and full design system are in §6.

### 1.1 Inputs this skill needs before it can start

Ask for whatever is missing, and do not invent any of it:

1. Product name, and the URL people will actually use.
2. Where the interface runs — a local dev server, a staging URL, a desktop
   build, a CLI, or a physical product with photographs.
3. Brand colours (hex), the typeface, and the logo source file at the
   highest resolution available.
4. The three true things the product does, in the maker's own words.
5. Whether anything in the product is beta, paid, planned or waitlisted.
6. Safe demo data: fictional names, fictional companies, fictional numbers.
7. Whether light or dark is the product's primary appearance.
8. For the launch banners: the launch date and time if they are fixed, the
   upcoming-page link, and the launch link — or a clear note that one of them
   does not exist yet, so no banner goes out carrying a dead URL.

---

## 2. Operating principles

1. **Capture the shipped interface.** Every pixel of product UI in the
   gallery must come from a real, running build — the one people will get.
   Never mock up a screen that does not exist, never add a button, a chart
   or a result the product cannot produce.
2. **Demo data is fictional and obviously harmless.** No real customer
   names, no real emails, no API keys, no tokens, no private URLs, no
   internal hostnames, no real revenue. Seed it deliberately and keep the
   seed in the repository so every re-run looks the same.
3. **No claim on an image that is not true in the product.** That includes
   "#1", "the best", star ratings, user counts, press logos, testimonials
   and award badges.
4. **No borrowed marks.** No competitor logos, no Product Hunt logo, cat or
   wordmark arranged to suggest endorsement, no stock photo you do not have
   a licence for, no icon set outside its licence.
5. **One idea per image.** A gallery slide that needs a paragraph has
   failed.
6. **Legible at the size it is shown.** The logo gets checked at 40 px, a
   gallery slide at phone width. Check at those sizes, not at 100%.
7. **Deterministic production.** Assets come out of a script that can be
   run again and produce the same files. A hand-edited asset is an asset
   nobody can rebuild when the UI changes.
8. **Say what is unverified.** Anything you could not confirm gets labelled
   *Needs confirmation* and goes to the maker as a question, not a guess.
9. **Follow the design system, do not improvise one.** §6 specifies the
   canvas, the palette, the layer order and every component down to the
   shadow. Taste is for what goes on the banner, not for whether it has
   depth. A flat rectangle with a logo centred on it is a failed asset, not
   a minimal one.

---

## 3. The logo

**Canvas: 240 × 240 px, square. Export: 24-bit PNG. Budget: under 2 MB
(a real one lands near 10 KB).**

Design brief:

- Use the product's actual mark. If there is only a wordmark, build a
  square lock-up from its first letter or its symbol — do not squash the
  wordmark into a square.
- Put the mark on an **opaque** tile in a brand colour. A transparent logo
  disappears against one of the two card backgrounds a reader might have.
- Give the mark **10–15% padding** on all sides so it is not clipped by the
  rounded corner Product Hunt draws over it.
- Strong contrast, flat shapes, no gradients that turn to mud at 40 px, no
  thin strokes under 3 px at 240 px.
- **No screenshot, no dense text, no tagline, no browser chrome, no fake
  badge** in the logo.

Verification, every time:

- Exactly 240 × 240, square, not 239 or 241.
- Downscale a copy to 40 × 40 and look at it. If you cannot tell what it
  is, it is not finished.
- View it on `#ffffff` and on `#0c0e12`.
- If animated: the first frame alone has to read, because that is the frame
  almost everyone sees.

---

## 4. The gallery

**Canvas: 1270 × 760 px each. Aim for 5 or 6 images. Order matters.**

A gallery is a sequence, not an album. Each slide earns the next one.

| # | Slide | What it carries |
|---|---|---|
| 1 | **The hook** | What this is, in one line, over the one screen that proves it. This is also the social preview — it must stand alone. |
| 2 | **The core flow** | The main job, mid-action. The real screen where the work happens. |
| 3 | **The payoff** | The finished result the product produces. The after, not the before. |
| 4 | **The difference** | The one thing competitors do not do — shown, not asserted. |
| 5 | **Control and trust** | Settings, keys, privacy, where the data lives, what the user approves. |
| 6 | **How to start** | What is needed to use it, and what it costs, truthfully. |

Drop slides rather than pad: 4 strong slides beat 8 with filler. If a slide
cannot be made from a real screen, cut it.

### 4.1 Rules for every slide

- Headline: **7 words or fewer**, sentence case, no full stop.
- Supporting line: **15 words or fewer**, one line. Optional.
- Smallest type on the slide: **28 px** at 1270 × 760. Below that it is
  gone on a phone.
- **64 px safe margin** on all four sides. Nothing meaningful inside it.
- One background treatment, one type scale, one accent colour across the
  whole set. A gallery that changes style per slide reads as borrowed.
- Product UI goes in at its **real aspect ratio**. Never stretch, rotate,
  skew or blur a screenshot to fill a gap.
- No arrows, circles or callouts unless one is doing real explanatory work.
- Every slide readable in light and dark surroundings — the image is fixed,
  the page around it is not.

### 4.2 Geometry for a 1270 × 760 slide

A set of numbers that works, if you need somewhere to start:

| Element | Value |
|---|---|
| Canvas | 1270 × 760 px |
| Capture and compose at | 2540 × 1520 px, then downscale (device scale factor 2) |
| Safe margin | 64 px |
| Headline | 56 px / 1.1, weight 700, letter-spacing −0.02em |
| Supporting line | 28 px / 1.45, muted colour |
| Gap, headline block to UI panel | 40 px |
| UI panel | max 1142 px wide, corner radius 14 px, 1 px border, soft shadow |
| Panel offset | bleed the panel off one edge instead of shrinking it, when the UI is dense |

### 4.3 The gallery's visual system

A screenshot pasted on a grey rectangle is not a gallery slide. Use the same
lit canvas as the launch banners in §6, so the gallery, the banners and the
launch read as one piece of work:

- **Background**: the §6.3 canvas, with the glow radii scaled to 1270 × 760.
  Where the product is light rather than dark, invert it — `#F6F7F9` base,
  one soft accent glow top-left, one cool grey bottom-right — and keep the
  same geometry.
- **Grain and vignette**: both, at the same strengths. A 1270 × 760 flat fill
  bands on a phone exactly like a banner does.
- **Headline**: the same gradient display treatment, at 56 px, one line.
- **The UI panel** is the subject, so give it the full lift:
  `border-radius: 14px`, a 1 px border at 8% white, and
  `box-shadow: 0 28px 60px rgba(0,0,0,.45)`.
- **One ornament per slide at most** — a single spark near a corner, or the
  faint ghost icon behind the panel. Decoration in the gallery competes with
  the product; on a banner it does the carrying.
- **Slide numbers**: a small `02 / 06` in the top-right corner in `muted`
  gives the set a spine and tells a reader there is more to swipe.

The one rule that outranks the rest: **the screenshot keeps its real pixels.**
The design happens around the capture, never on top of it.

---

## 5. How to actually produce them

Compose the slides **in HTML and CSS at the exact pixel size and screenshot
them with a headless browser**. No image editor, no manual export, and the
whole set rebuilds in seconds when the UI changes.

1. **Seed the product** with the fictional demo data, through its normal
   interface or a fixtures file. Commit the seed.
2. **Capture the real screens** with Playwright at a fixed viewport and
   `deviceScaleFactor: 2`, one PNG per screen, into a temp folder.
3. **Compose each slide** as a small HTML page: background, headline,
   supporting line, and the captured screen inside the panel. Pull colours
   and type from the product's own design tokens so the slides and the
   product cannot argue.
4. **Screenshot the composition** at exactly 1270 × 760 (clip to the
   element, not the viewport).
5. **Render the logo** the same way, at 240 × 240.
6. **Verify every file** with a script, not with your eyes: dimensions,
   format, byte size, and that nothing is 0 bytes.
7. **Write the manifest** — one table of file, what it shows, which field
   it goes in, and what was verified.

A starting point for steps 2 and 4:

```js
// node assets.js  —  produces every launch asset into ./assets
import { chromium } from 'playwright';
import fs from 'node:fs';

const OUT = 'assets';
const SCREENS = [
  { file: 'app-main.png',     url: 'http://localhost:3000/' },
  { file: 'app-settings.png', url: 'http://localhost:3000/settings' },
];

fs.mkdirSync(OUT, { recursive: true });
const browser = await chromium.launch();

// 1. Real UI, captured at 2x so it survives the downscale.
const page = await browser.newPage({
  viewport: { width: 1280, height: 800 },
  deviceScaleFactor: 2,
});
for (const s of SCREENS) {
  await page.goto(s.url, { waitUntil: 'networkidle' });
  await page.screenshot({ path: `${OUT}/${s.file}` });
}

// 2. Compose a 1270x760 slide around one of those captures.
const slide = (headline, sub, shot) => `
  <div id="slide" style="
    width:1270px; height:760px; box-sizing:border-box; padding:64px;
    display:flex; flex-direction:column; gap:40px; overflow:hidden;
    background:#f6f7f9; color:#111725;
    font:16px/1.5 ui-sans-serif, system-ui, 'Segoe UI', Roboto, Arial, sans-serif;">
    <div>
      <div style="font-size:56px; line-height:1.1; font-weight:700; letter-spacing:-.02em">${headline}</div>
      <div style="font-size:28px; line-height:1.45; color:#5b6675; margin-top:12px">${sub}</div>
    </div>
    <img src="${shot}" style="
      width:1142px; border:1px solid #e3e7ee; border-radius:14px;
      box-shadow:0 18px 44px rgba(17,23,37,.14)">
  </div>`;

const compose = await browser.newPage({ viewport: { width: 1270, height: 760 } });
await compose.setContent(slide('Your headline here', 'One supporting line, fifteen words at most.', `file://${process.cwd()}/${OUT}/app-main.png`));
await compose.locator('#slide').screenshot({ path: `${OUT}/gallery-01-hook-1270x760.png` });

await browser.close();
```

Keep the same script honest about its output — re-running it must overwrite
the same filenames, never accumulate `final-v3-new.png`.

The launch banners in §6 are produced the same way, and a working
implementation of them ships beside this file as **`banner.js`**: change the
four values in its `CONFIG` — name, accent, mark, URL — and it writes all
nine banners. Read it before building your own; it is the design system in
executable form, and it already solves the parts that are easy to get wrong
(the font swap, the one-line headline, ornaments colliding with type).

### 5.1 Filenames to deliver

```
assets/
  logo-240x240.png
  gallery-01-hook-1270x760.png
  gallery-02-core-flow-1270x760.png
  gallery-03-payoff-1270x760.png
  gallery-04-difference-1270x760.png
  gallery-05-control-1270x760.png
  gallery-06-start-1270x760.png
  social-coming-soon-1x1.png
  social-coming-soon-16x9.png
  social-live-1x1.png
  social-live-16x9.png
  social-rank-1x1.png
  social-rank-16x9.png
  MEDIA-MANIFEST.md
```

The number prefix is the upload order, and the upload order is the story
order. Do not shuffle them at the last minute. The `social-*` files are the
launch banners from §6; add `-9x16` versions of any of them when the launch
needs stories.

---

## 6. The launch banners

Three pictures that are not Product Hunt fields and are never uploaded to the
launch page. They go on X, LinkedIn, Instagram, Slack, Discord and in email,
and they are what most people will actually see of the launch.

| Banner | When it posts | Its one job |
|---|---|---|
| **Coming soon** | the week before, up to launch eve | make people want to be told the moment it is live |
| **Live now** | launch morning, re-shared through the day | make the upvote the obvious next click |
| **Day rank** | once the result is in | thank the people who voted, and ask the next ones |

These are **not** minimal posters with a logo on a flat colour. A launch
banner competes in a timeline against everything else a person is scrolling
past, and a flat one loses. It needs depth, a lit background, display type
with a gradient through it, the Product Hunt widget everybody recognises, and
a decorative layer underneath that gives the composition somewhere to breathe.
What follows is that design, specified tightly enough to rebuild for any
product without inventing anything.

A runnable reference implementation ships beside this file as `banner.js`:
one config object at the top, nine PNGs out (three moments × three shapes).

### 6.1 Sizes

| Shape | Pixels | Where it goes | Required? |
|---|---|---|---|
| **Square master** | **1080 × 1080** | Instagram, LinkedIn, the one most people repost | **Yes** |
| Landscape | 1600 × 900 | X, Slack, Discord, email, blog, `og:image` | **Yes** |
| Vertical | 1080 × 1920 | Stories, Reels, Shorts | Optional |

- Export PNG. JPG at quality 90 only if a file must come under 1 MB.
- **Lay each shape out. Never crop one out of another.** Crop a square from a
  landscape and the type lands at the wrong size and the widget gets sliced.
  The reference implementation scales every length from the square master and
  re-flows the landscape into two columns, which is the cheap way to do this
  properly.
- On the landscape, keep everything that matters inside the centre
  1200 × 628: timelines crop the edges and some apps drop an avatar over the
  bottom-left corner.

### 6.2 The palette

Product Hunt's colours carry the banner; the product supplies exactly one
accent. These are sampled values, not approximations of a memory of them.

**The canvas is derived from the product, never hardcoded.** Ten launches
rendered on one fixed navy look like ten copies of the same poster. Take the
hue of the product's own mark and build the field from it, so a blue product
gets a navy field, a green one a deep forest, a purple one a deep violet —
same depth, same structure, same Product Hunt coral on top, but unmistakably
that product's banner.

| Token | Value | What it is for |
|---|---|---|
| `base` | `hsl(H 78% 8%)` | most of the field, at the product's hue **H** |
| `deep` | `hsl(H 86% 5%)` | the darkest stop, the corners |
| `third` | `hsl(H+32 74% 7%)` | a shade along, so the gradient is not symmetrical |
| `glow-a` | `hsla(H 76% 30% / .58)` | the top-left light |
| `glow-b` | `hsla(H+32 80% 31% / .60)` | the bottom-right light |
| `glow-core` | `hsla(H 68% 22% / .50)` | a soft lift behind the content |
| `coral` | **#FF6154** | Product Hunt's orange: the widget, the gradient, one rule. **Fixed for every product.** |
| `coral-deep` | **#E8412F** | the far end of the headline gradient |
| `tint` | **#FFF1EF** | the upvote panel behind the count |
| `ink` | **#0F1424** | text on white cards |
| `muted` | **#A1AAB7** | captions and dates |
| `accent` | **the product's own** | its wordmark, and the "Live now" flash. Nothing else. |

If the product's own accent is itself a coral or red, let it be — the pill and
the widget will simply agree. If it is a colour that fights coral (a hot pink,
an orange), use the product's darker shade for the wordmark and leave every
coral element to Product Hunt.

### 6.3 The canvas

Deep navy lit from two corners, grained, then vignetted. Every number here is
in square-master pixels; scale them with the shape.

```css
/* H is the hue of the product's own mark. A navy field like the one below is
   what H = 222 gives you; a green product gets the same structure in green. */
background:
  radial-gradient(1250px 980px at  6% 16%, hsla(H       76% 30% / .58), transparent 62%),
  radial-gradient(1150px 950px at 94% 90%, hsla(H + 32  80% 31% / .60), transparent 60%),
  radial-gradient( 980px 760px at 50% 46%, hsla(H       68% 22% / .50), transparent 72%),
  linear-gradient(162deg, hsl(H 78% 8%) 0%, hsl(H 86% 5%) 56%, hsl(H + 32 74% 7%) 100%);
```

The product's mark, its wordmark and the "Live Now" line keep the product's
**real** brand colour — purple stays purple, green stays green. Only the
field beneath them is derived, and only Product Hunt's coral sits on top.

Then, in this order and nothing out of it:

1. **Grain** — an SVG `feTurbulence` tile at **5% opacity**, `mix-blend-mode:
   overlay`. Skip it and a field this large bands visibly on a phone.
2. **Vignette** — `radial-gradient(125% 125% at 50% 48%, transparent 52%,
   rgba(0,0,0,.52))`. It is what makes the centre feel lit rather than flat.
3. **Ghost layer** — two or three large outlined icons (a thumbs-up reads
   instantly) at **4–5% white-blue**, 150–240 px, rotated 6–14°, bleeding off
   the bottom corners. Outlined, never filled: filled reads as a sticker.
4. **Sparks and hearts** — a 4-point star at 60 px with a soft white glow, a
   smaller coral one beside it, one faint star on the opposite side. Two or
   three hearts, one coral, one white.
5. **The heart trail** — a tapered coral-to-maroon teardrop, about 48 × 138,
   rotated 14° and squashed to 86% width, fading to nothing at its tail, with
   a white heart riding its tip. This is the one flourish that makes the set
   look authored rather than generated.
6. **Confetti**, on the coming-soon and day-rank banners only — five 7 px
   streamers, 86–150 px long, in blue, amber, violet, green and orange.

**Decoration never touches type.** Keep every ornament in the outer 15% of
the frame or in a gap between blocks. A sparkle on a headline is a defect, not
a decoration. Confetti belongs in the top corners — inside `x < 12%` or
`x > 86%` — never across the middle.

### 6.4 The components

**Display headline** — the one thing that carries the banner.

```css
font-weight: 800;
letter-spacing: -.035em;
line-height: 1.02;
background: linear-gradient(97deg, #FFFFFF 0%, #FFE4DE 34%, #FF6154 74%, #E8412F 100%);
-webkit-background-clip: text; background-clip: text; color: transparent;
```

Sizes on the square master: 150 px for a two-word rank line, 97–104 px for a
sentence. **Set it `white-space: nowrap` and size it to fit on one line.** A
display headline that wraps loses all of its force.

**Product pill** — white, `border-radius: 999px`, height 132, padding 0 52,
gap 24, the product mark at 60 and its name at 60/700 in the product's accent.
Two shadows: `0 9px 0 rgba(104,26,20,.85)` for the offset lip, and
`0 30px 60px rgba(0,0,0,.45)` for the lift off the canvas.

**The Product Hunt upvote widget** — the shape every reader recognises.

- White card, radius 26, height 212, max width 880, shadow `0 34px 70px
  rgba(0,0,0,.42)`.
- Left, filling the space: the coral Product Hunt disc at 96, then
  **Product Hunt** at 58/800 in `ink`.
- Right, a 250-wide panel in `tint`: a coral triangle, 62 wide and 34 tall,
  above the count at 62/800 in `ink`.
- **The count is the real one.** No number before the launch has votes — show
  three dots instead. Never invent, round up or pre-write it.
- Where Product Hunt gives you an official embed or badge for your launch,
  prefer that over a drawn one.

**Split card**, for the coming-soon banner — one row, radius 26, height 236:
the product's URL on its own accent with an outlined arrow ring, Product Hunt
on white beside it.

**Caption** 56/600 in `#DBE2EF`. **Sub-line** 66/500 in `#E7ECF6`.
**Meta** 50/500 in `muted`. **Rule** a 74–100 × 6–7 coral bar, radius 999.
**Flash** ("Live Now") 96/800 in the product accent with the broadcast mark
beside it.

**The down arrow** at the top, 92 px in `#2F3C6B`: put it *in the layout* as
the first child, never absolutely positioned. Positioned absolutely it lands
on the caption in whichever shape you did not check.

### 6.5 The three banners

Content is almost nothing. One caption, one headline, one widget, one ask.

**Coming soon** — product pill, `Live soon on` with the broadcast mark, the
split card carrying the site and Product Hunt, a coral rule, then the date and
the time with a clock. Confetti on. No vote count: there are none yet.

**Live now** — caption `Show your love for`, the product pill, `Give an Upvote
on`, a coral rule, the upvote widget with the real count, and `Live Now` in
the product's accent.

**Day rank** — caption `Thank You, We Made It!`, `Day Rank #N` as the display
line, the widget with the final count, `Vote for Us to Go #1` as the sub-line,
and the product pill, smaller, at the foot. Confetti on.

Claim a rank only once Product Hunt has given it, and claim "#1 Product of the
Day" only if you actually won it.

### 6.6 Type

A geometric sans with a true 800 weight — Poppins, Outfit, Gilroy or the
product's own display face. Load it as a webfont and wait for
`document.fonts.ready` before the screenshot; a banner rendered mid-swap ships
with the wrong face and nobody notices until it is posted.

### 6.7 Producing them

Same method as §5: compose in HTML and CSS at the exact pixel size, screenshot
the element, never the viewport. One command rebuilds all nine files.

```js
for (const moment of ['coming-soon', 'live', 'rank']) {
  for (const [name, shape] of Object.entries(SHAPES)) {
    const page = await browser.newPage({ viewport: { width: shape.w, height: shape.h } });
    await page.setContent(banner(config, moment, name));   // one template, three layouts
    await page.evaluate(() => document.fonts.ready);       // never shoot mid font-swap
    await page.locator('#banner').screenshot({ path: `${OUT}/social-${moment}-${name}.png` });
    await page.close();
  }
}
```

Adapting it to a product is four values: its name, its accent, its mark, and
its URL. Everything else in the system is Product Hunt's and stays put —
which is exactly why a set made this way looks consistent from one launch to
the next.

---

## 7. Video and demo

Both are optional and both move a launch more than a sixth gallery slide.

- **Video** — a link, not an upload. 30 to 90 seconds, the product doing
  the thing in the first 10. A clean screen recording with a human voice
  beats a produced trailer. No intro bumper. Captions, because most people
  watch it muted.
- **Demo** — a link to a clickable walkthrough, so someone can try the
  interface without signing up.

Check both links in a signed-out, cookie-free window before launch day. A
video set to Unlisted is fine; one set to Private is a dead field.

---

## 8. Quality control, before anything is uploaded

Dimensions and files

- [ ] Logo is exactly 240 × 240, square, under 2 MB, JPG/PNG/GIF.
- [ ] Every gallery image is exactly 1270 × 760.
- [ ] No SVG anywhere. No PDF. No 0-byte or truncated file.
- [ ] At least 1 gallery image, 3 or more if you want the strong page.
- [ ] 8 gallery images or fewer.
- [ ] Each banner exists at 1080 × 1080 and 1600 × 900, laid out rather than
      cropped from another, with the vertical where stories are planned.

Content

- [ ] Every screen is from the shipped build, at its true aspect ratio.
- [ ] Every claim on every image is true of the product today.
- [ ] Beta, paid or planned features are labelled as such.
- [ ] No real personal data, customer data, email addresses, API keys,
      tokens or internal URLs in any capture.
- [ ] No competitor marks, no borrowed stock art, no invented badges or
      ratings. Any Product Hunt badge is the official one, unmodified, and
      no award is claimed that has not been won.
- [ ] Slide 1 makes sense entirely on its own.
- [ ] The banners read as one set: same canvas, same type scale, same widget
      — only the headline, the ask and the count differ.
- [ ] No ornament touches type, and no confetti crosses the middle.
- [ ] Every display headline sits on one line, in every shape.
- [ ] The vote count and the rank are the real ones, or absent.
- [ ] The live banner's link opens the launch page in a signed-out window,
      and the coming-soon banner carries no link that is still a 404.

Legibility

- [ ] Logo still readable at 40 × 40, on white and on near-black.
- [ ] Smallest type on any slide is 28 px or larger.
- [ ] Every slide checked at phone width, not only at full size.
- [ ] Banner headlines readable in a phone timeline, around 380 px wide,
      and nothing that matters sits outside the centre 1200 × 628.
- [ ] Spelling and the product's own capitalisation checked on every image.

Rebuildability

- [ ] One command regenerates every asset.
- [ ] Demo-data seed is committed.
- [ ] `MEDIA-MANIFEST.md` lists each file, what it shows and where it goes.

---

## 9. Where each file goes in the launch editor

| Field in the editor | File |
|---|---|
| **Logo** box, next to the product name | `logo-240x240.png` |
| **Add images** (launch media) | `gallery-01…` through `gallery-06…`, **in that order** |
| **Add video** | the video link |
| **Add demo** | the demo link |
| *(nowhere — they are for posting)* | `social-coming-soon-*`, `social-live-*`, `social-rank-*` |

Product Hunt will not let a launch be scheduled until the logo and at least
one gallery image are in place, along with the name, tagline, description,
launch tags and your maker/hunter role.

If you are uploading through automation rather than by hand: in the live
form both uploaders are unnamed `input[type="file"]` elements, and the only
thing separating them is `multiple` — the gallery input has it, the logo
input does not. Match on that, set the files on the input directly, and
never click the upload area: the whole region sits under an invisible file
input and a click opens a native file dialog that blocks the page.

---

## 10. What this skill will not do

- Invent a feature, a screen, a metric, a rating or a testimonial.
- Reuse another product's assets, headlines or screenshots.
- Dress a mock-up as a real interface.
- Put a competitor's mark into an asset, or arrange Product Hunt's branding
  to suggest an endorsement, a ranking or an award that was not given. The
  official badge from your own launch page, used unmodified on a share
  banner, is the one legitimate use.
- Claim an asset was verified when it was not.

---

## 11. Re-check these before a launch you care about

Product Hunt changes the editor and these numbers with it. Before trusting
the table in §1, open:

- Product Hunt Help Center, *Launch Guide* → **"4. Build your product
  page"** — the logo and gallery sizes, the required list and the
  "make it stand out" list come from here.
- The **live submission editor itself** — the one source that cannot be out
  of date. The uploader's own `accept` attribute is the real format list.

Then change §1, change the date on it, and say in your handover which
numbers you confirmed and when.
