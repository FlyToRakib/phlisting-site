---
name: product-hunt-media-assets
description: Produce every image a Product Hunt launch of any product needs — the required 240x240 square logo, the 1270x760 gallery images, the video and demo links, and the two social share banners ("launching soon" and "we're live, upvote it") in 16:9, square and vertical. Use when preparing, regenerating or checking Product Hunt launch media, when asked what size a Product Hunt logo, thumbnail, screenshot, gallery image or launch-day share banner has to be, or when a launch needs its screenshots or promo graphics made.
---

# Product Hunt Media Assets Skill

**Reusable workflow for producing the logo, the gallery images, the video
and demo links, and the two launch-day share banners — for any product.**

> **Purpose:** media only. This skill covers the pictures: the square logo,
> the gallery images, the two link fields beside them, and the two social
> share banners that carry the launch off Product Hunt — *launching soon*
> and *we're live, upvote it*. It does not write the name, tagline,
> description, launch tags or the maker comment.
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
- The two **social share banners** are not Product Hunt fields and nothing
  above applies to them. Their sizes and rules are in §6.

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
8. For the share banners: the launch date if it is fixed, the upcoming-page
   link, and the launch link — or a clear note that one of them does not
   exist yet, so no banner goes out carrying a dead URL.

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
  social-coming-soon-16x9.png
  social-coming-soon-1x1.png
  social-live-16x9.png
  social-live-1x1.png
  MEDIA-MANIFEST.md
```

The number prefix is the upload order, and the upload order is the story
order. Do not shuffle them at the last minute. The `social-*` files are the
share banners from §6; add `-9x16` versions of either when the launch needs
stories.

---

## 6. The two social share banners

Two pictures that are not Product Hunt fields and are never uploaded to the
launch page: one before the day, one on the day. They go on X, LinkedIn,
Instagram, Slack, Discord and in email, and they are what most people will
actually see.

| Banner | When it posts | Its one job |
|---|---|---|
| **A — Coming soon** | the week before, up to launch eve | make people want to be told the moment it is live |
| **B — We are live** | launch morning, re-shared through the day | make the upvote the obvious next click |

### 6.1 Sizes

| Shape | Pixels | Where it goes | Required? |
|---|---|---|---|
| **16:9 master** | **1600 × 900** | X, LinkedIn, Slack, Discord, email, blog | **Yes — both banners** |
| Link preview | 1200 × 630 | `og:image` / `twitter:image` on your own page | If the banner is also the link preview |
| Square | 1080 × 1080 | Instagram and LinkedIn feed | Optional |
| Vertical | 1080 × 1920 | Stories, Reels, Shorts | Optional |

- Export PNG. JPG at quality 90 only if a file has to come under 1 MB.
- Lay out the 16:9 first, then **re-lay** the other shapes. Never crop one
  shape out of another: the type ends up the wrong size and the screenshot
  gets sliced in half.
- Keep everything that matters inside the **centre 1200 × 628** of the 16:9
  master. Timelines crop the edges, and some apps drop an avatar over the
  bottom-left corner.

### 6.2 What goes on each one

Bold, modern, and almost empty. One sentence, one image, one ask. If a
reader has to work out what they are looking at, the banner has failed.

**Banner A — coming soon**

- The product icon — the same mark as the 240 × 240 logo, set large.
- The product name, big.
- **Launching soon on Product Hunt**, and the date if it is fixed.
- One line of what the product does. Seven words or fewer.
- One screenshot, bled off the right or bottom edge. Straight, never tilted.
- Optional: *Get notified*, with the short link to the upcoming page.
- Nothing else. No feature list, no team photo, no logos of the tools you
  built it with, no countdown clock that will be wrong by the time it is
  seen.

**Banner B — we are live**

- **We're live on Product Hunt** as the headline, in the heaviest weight on
  the image.
- The product name and the same one-line promise as banner A.
- The ask, said plainly: **Upvote it**, with the short launch link beneath.
- The same icon and the same screenshot treatment as A, so the two read as
  a pair rather than as two designs.
- A Product Hunt badge only if it is **the official one from your own
  launch page, used unmodified**. Never draw your own.

Claim "#1 Product of the Day" only once you have actually won it, and then
on a third banner — not on this one, written in advance and hoping.

### 6.3 The look

A clean Product Hunt theme, used with restraint:

| Role | Colour |
|---|---|
| Accent — **one** element only | **#FF6154** (Product Hunt orange) |
| Ink, headline | **#21293C** |
| Canvas | **#FFFFFF**, or **#F6F7F9** for a softer card |
| Dark variant | canvas **#0C0E12**, ink **#E8EBF0** |

*(These are the values this repository's own site uses for a Product Hunt
theme. If an exact brand match matters, take the current colours from
Product Hunt's own brand page rather than from here.)*

- Orange is the accent, never the background. **One** orange thing per
  banner: the badge, the button, or the underline — not all three.
- One typeface, two weights: headline at 700, everything else at 400.
- Both banners share one layout. Only the headline, the ask and the badge
  change between them.
- No gradient mesh, no drop shadow on type, no emoji in the headline, no
  confetti, no stock rocket.

Geometry for the 1600 × 900 master:

| Element | Value |
|---|---|
| Safe margin | 80 px |
| Headline | 84 px / 1.05, weight 700, letter-spacing −0.03em |
| Supporting line | 34 px / 1.4, muted |
| Product icon | 96 × 96 px, corner radius 22 |
| Ask or link line | 30 px, weight 600 |
| Screenshot panel | 820–900 px wide, radius 16, 1 px border, soft shadow, bled off one edge |

For the 1:1 and 9:16 versions: stack it — icon and headline on top, the
screenshot below, the ask last. Headline 72 px at 1080 × 1080, 80 px at
1080 × 1920.

### 6.4 Producing them

Same method as §5 — one HTML template, composed at the exact pixel size and
screenshotted by the element, so the whole set rebuilds from one command:

```js
const SHAPES = [
  { name: '16x9', w: 1600, h: 900 },
  { name: '1x1',  w: 1080, h: 1080 },
  { name: '9x16', w: 1080, h: 1920 },
];

for (const kind of ['coming-soon', 'live']) {
  for (const shape of SHAPES) {
    const page = await browser.newPage({ viewport: { width: shape.w, height: shape.h } });
    await page.setContent(banner(kind, shape));   // one template, three layouts
    await page.locator('#banner').screenshot({ path: `${OUT}/social-${kind}-${shape.name}.png` });
    await page.close();
  }
}
```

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
- [ ] Both share banners exist at 1600 × 900, plus any extra shape you
      promised, each laid out rather than cropped from another.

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
- [ ] The two banners read as a pair: one layout, one type scale, one
      accent — only the headline and the ask differ.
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
| *(nowhere — they are for posting)* | `social-coming-soon-*`, `social-live-*` |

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
