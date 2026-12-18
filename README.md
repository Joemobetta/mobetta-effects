# MoBetta Effects

A small, free special effects library for small business websites, made by [Joegetta MoBetta LLC](https://joemobetta.com) in Gladstone, Missouri.

Open the gallery, try an effect live, press **Copy code**, and paste one block of HTML, CSS, and vanilla JavaScript into any page. No frameworks, no build step, no external files to upload.

---

## Run it locally

The site is plain static files. Any static server works.

```bash
# from the project folder
python3 -m http.server 8080
# then open http://localhost:8080
```

or

```bash
npx serve .
```

> Open the gallery through `http://`, not by double-clicking `index.html`. The **Copy code** buttons load each effect's files with `fetch`, which browsers block on `file://` pages. The full demo pages still open fine from disk.

### Files at a glance

```text
.
├── index.html                  # Gallery: live cards, copy buttons, how-it-works
├── README.md
├── wrangler.toml               # Cloudflare Pages config: repo root, no build step
├── assets/
│   ├── favicon.svg
│   ├── css/gallery.css         # Gallery styles only
│   ├── css/demo.css            # Shared shell for full-page demos (not copied)
│   └── js/gallery.js           # Effect list, card renderer, snippet builder, copy logic
└── effects/
    ├── _template/              # Copy this folder to start a new effect
    ├── scroll-words/           # 01 Scroll Swap
    │   ├── demo.html           # Full-page test page (also used in the live card)
    │   ├── snippet.html        # Only the markup that gets copied
    │   ├── effect.css          # Effect styles (scoped to .fx-sw)
    │   ├── effect.js           # Effect behavior (vanilla JS)
    │   └── assets/             # Optional local artwork (inlined when copied)
    ├── sticky-story/           # 02 Sticky Story
    ├── before-after-slider/    # 03 Before / After Wipe
    ├── hover-reveal/           # 04 Hover Reveal
    ├── section-reveal/         # 05 Reveal on Scroll
    ├── number-counter/         # 06 Count Up Stats
    ├── headline-reveal/        # 07 Staggered Headline
    └── marquee-ticker/         # 08 Service Ticker
```

---

## The effects

| # | Effect | Folder | What it does | Best for |
|---|--------|--------|--------------|----------|
| 01 | **Scroll Swap** | `scroll-words` | Pins a headline and swaps the phrase as you scroll. | Hero, about, service intro |
| 02 | **Sticky Story** | `sticky-story` | Keeps text pinned on one side while pictures scroll past. | Process, about, seasonal services |
| 03 | **Before / After Wipe** | `before-after-slider` | Draggable split screen that wipes between two images with `clip-path`. | Gallery, results, service pages |
| 04 | **Hover Reveal** | `hover-reveal` | A before/after photo card that opens on hover, focus, or tap. | Project cards, gallery, offers |
| 05 | **Reveal on Scroll** | `section-reveal` | Fades and lifts each block the first time it enters the screen. | Services, features, long pages |
| 06 | **Count Up Stats** | `number-counter` | Counts numbers up from zero when the stats row enters view. | Reviews, jobs done, years open |
| 07 | **Staggered Headline** | `headline-reveal` | Rises a big headline word by word on page load. | Homepage hero, landing pages, promos |
| 08 | **Service Ticker** | `marquee-ticker` | A bold band of service names that scrolls and pauses on hover. | Between sections, hero footer |

Each folder has a `demo.html` you can open on its own:

```text
/effects/scroll-words/demo.html
/effects/before-after-slider/demo.html
...
```

The live cards in the gallery load the same `demo.html?embed=1` page in an iframe.

---

## Use one effect on an existing page

1. Open the gallery and find the effect you want.
2. Press **Copy code**.
3. Paste the whole block into your page's HTML where the effect should appear. The block contains:
   - the markup (a `<div>` or `<section>`),
   - a `<style>` block,
   - a `<script>` block (when the effect needs one),
   - any artwork, embedded as data URIs.
4. Save the page and refresh.

That is all. Nothing else to install or upload.

### Example

A pasted block looks like this (shortened):

```html
<!-- MoBetta Effects: Service Ticker -->
<!-- Paste this whole block into the <body> of any HTML page. -->
<section class="fx-marquee" data-fx-marquee aria-label="Services we offer">
  ...
</section>

<style>
/* Page base. Remove this line if your page already has a reset. */
body { margin: 0; }

/* Service Ticker — ... */
.fx-marquee { ... }
...
</style>

<script>
(function () {
  'use strict';
  ...
})();
</script>
```

### Good to know

- **Styles stay in their own lane.** Every effect is scoped to its own `.fx-…` class, so it will not restyle the rest of your page. The only page-level rule in a snippet is `body { margin: 0; }`; delete that line if your site already has a reset.
- **Scripts go after the markup.** Keep the order that Copy code gives you. If your CMS moves scripts to the `<head>`, open the page source to confirm the script still sits after the effect markup.
- **Text is meant to be edited.** Change the words, service names, numbers, or image descriptions directly in the markup. For Count Up Stats, change each `data-count-to` value (and the hidden `.fx-count__sr` sentence that reads the same number aloud).
- **Images are built in.** Image-based effects have their SVG artwork inside the copied code as `data:image/svg+xml;base64,…` strings, so the snippet works with no extra files. The trade-off is a longer style block for those effects. To use your own photos, replace `background-image: url("data:…")` with `url("your-photo.jpg")` (or an `<img src="…">` for Sticky Story). Demo pages keep the artwork in small editable `assets/*.svg` files.
- **Fonts use system stacks.** No web fonts are loaded. The effects pick up the look from common system serif, sans, and monospace fonts.
- **Each effect works alone or several on one page.** Scripts find their own blocks by `data-fx-…` attributes and do not share global names.

### Accessibility and fallbacks

| Effect | Keyboard | `prefers-reduced-motion` | No JavaScript |
|--------|----------|--------------------------|---------------|
| Scroll Swap | Normal page scroll | Shows all phrases as a static list | Shows all phrases as a static list |
| Sticky Story | Normal page scroll | Stacked text and pictures, no pinning | Stacked text and pictures |
| Before / After Wipe | Slider role; arrows, Page Up/Down, Home, End | No extra motion; slider still works | Split stays at 50% with a notice |
| Hover Reveal | Button; focus reveals, Enter/Space pins, Esc resets | Changes are instant | Hover and focus still reveal |
| Reveal on Scroll | Normal page scroll | All blocks visible, no motion | All blocks visible |
| Count Up Stats | Normal page scroll | Final numbers, no count-up | Final numbers |
| Staggered Headline | Normal page scroll | Headline shown at once | Plain heading, readable |
| Service Ticker | Normal page scroll | Static wrapped list | Static wrapped list |

Screen readers get the final value for counters (a visually hidden sentence) and a single readable heading for Staggered Headline (`aria-label` on the heading, animated words hidden from the accessibility tree).

---

## Add a new effect to the library

Each effect lives in one folder under `effects/`. Copy `effects/_template/` to a new folder, rename the classes, and add one entry to the gallery list.

### 1. Create the folder

```text
effects/my-effect/
├── demo.html        # full-page demo, also embedded in the card
├── snippet.html     # markup fragment only
├── effect.css       # scoped styles
├── effect.js        # vanilla JavaScript (can be an empty file for CSS-only effects)
└── assets/          # optional local artwork
```

Use a short lowercase slug with hyphens, for example `my-effect`.

### 2. Follow the naming pattern

- CSS classes: `.fx-my` or another short `.fx-…` prefix. Prefix every selector so the effect cannot leak into its host page.
- Data attributes: `data-fx-my` on the root, and `data-…` on inner parts. Use these for the script hooks, not styling classes.
- CSS custom properties: `--fx-my-…`.
- Keyframe names: `fx-my-…`.
- Add a scoped box-sizing rule at the top of `effect.css`:

```css
.fx-my,
.fx-my *,
.fx-my *::before,
.fx-my *::after {
  box-sizing: border-box;
}
```

- Put real content in the markup and keep it visible by default. Let JavaScript add an `.is-ready` class (or similar) before hiding anything, so the no-JS view stays readable. Check `prefers-reduced-motion` before adding motion.
- Use a unique `data-` attribute for each feature (`data-fx-my`, `data-my-line`, …) so two effects on one page never fight.

### 3. Fill the four files

**`snippet.html`** — the markup to copy. No `<html>`, `<head>`, `<body>`, `<style>`, or `<script>` tags. Just the wrapper element and its children.

**`effect.css`** — all styles for the effect, scoped to the wrapper. Reference local artwork as `url("assets/name.svg")`; the copy builder turns it into a data URI. In `<img>` tags use `src="assets/name.svg"`; that also gets inlined when copied.

**`effect.js`** — an IIFE that selects all roots with `document.querySelectorAll('[data-fx-my]')`. Do not rely on a library. Listen for `prefers-reduced-motion` changes if the effect should switch between animated and static modes.

**`demo.html`** — copy the shell from `effects/_template/demo.html`. It loads `../../assets/css/demo.css` and your `effect.css`, includes the small embed check, repeats the same markup as `snippet.html`, and loads `effect.js` at the end of `<body>`. Keep the `?embed=1` check: it hides the top demo bar when the page is inside a gallery card.

> Tip: keep `demo.html` and `snippet.html` in sync. A quick check is to copy the snippet, paste it into a blank HTML page, and confirm it looks and behaves the same as `demo.html`.

### 4. Add one entry to the gallery

Open `assets/js/gallery.js` and add an object to the `EFFECTS` array:

```js
{
  slug: 'my-effect',                    // must match the folder name
  name: 'My Effect',
  tags: ['Scroll', 'Hero'],             // two short labels
  desc: 'One clear sentence about what it does.',
  fit: 'Where it works best',
  height: 440                           // minimum card preview height in pixels
}
```

The array order is the order on the page. The gallery renders the card, loads `effects/my-effect/demo.html?embed=1` in the live preview, and builds the copyable snippet from `snippet.html` + `effect.css` + `effect.js` + any referenced `assets/…` files. No other JavaScript changes are needed.

Then update these places by hand so the docs stay honest:

- `index.html`: the `<noscript>` list of demo links, the hero lede and stats ("Eight polished effects", "Effects 08"), and the "How it works" copy if it mentions a count.
- `README.md`: the effects table and the accessibility table.

### 5. Check before you ship

- Open `index.html` through a local server. The new card should show the live demo.
- Press **Copy code**, paste the block into a blank `.html` file, and open it in a browser. It should work on its own.
- Test with the keyboard only: Tab through controls and try the arrow keys if the effect has a slider or other control.
- Turn on "reduce motion" in your operating system (or emulate `prefers-reduced-motion: reduce` in browser dev tools) and reload. Motion should stop or simplify.
- Disable JavaScript and reload the demo. The content should still be readable and usable.

---

## How Copy code builds a snippet

`assets/js/gallery.js` does this on each copy click:

1. Fetches `effects/<slug>/snippet.html`, `effect.css`, and `effect.js`.
2. Finds every `url("assets/…")` in the CSS and every `src="assets/…"` in the markup, fetches those files, and replaces them with base64 data URIs.
3. Joins the pieces into one block: markup, a `<style>` block (with a one-line `body { margin: 0; }` page base), and a `<script>` block when the JS file has content.
4. Copies the text to the clipboard, with a fallback for older browsers. The button label and the status toast confirm success or show an error.

The generated text is cached in memory for that page view, so pressing Copy again is instant.

---

## Deploy to Cloudflare Pages

Everything here is static. There is no build step. The repository includes a minimal `wrangler.toml` file that serves the repository root:

```toml
name = "mobetta-effects"
pages_build_output_dir = "."
compatibility_date = "2026-12-18"
```

### Option A: connect a Git repository (recommended)

1. Push this project to a GitHub repository.
2. In the Cloudflare dashboard, go to **Workers & Pages → Create → Pages → Connect to Git**.
3. Pick the repository. Use `mobetta-effects` as the project name so it matches `wrangler.toml`.
4. Framework preset: **None**. Build command: leave empty. Build output directory: `/` (the repository root, where `index.html` lives). The included `wrangler.toml` sets the output directory to `.` (the repository root).
5. Save and deploy. Every push to the production branch redeploys the site.

### Option B: Wrangler CLI

With Wrangler installed and logged in to Cloudflare, deploy the root folder directly:

```bash
npx wrangler pages deploy
```

`wrangler.toml` supplies the project name (`mobetta-effects`) and the output directory (`.`), so no build step or folder arguments are needed.

### Option C: direct upload

In **Workers & Pages → Create → Pages → Upload assets**, upload the folder that contains `index.html`, `assets/`, and `effects/`. Do not upload `README.md`, `wrangler.toml`, or hidden `.git` files unless you want them public.

The site needs no environment variables, no functions, and no server.

---

## License and use

Free to use, copy, and change for your own business or your clients' sites. Artwork is original SVG made for this library. Check that any photo or text you swap in is yours or properly licensed.
