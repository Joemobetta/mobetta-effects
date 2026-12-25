# MoBetta Effects

A free and premium special effects library for small business websites, made by [Joegetta MoBetta LLC](https://joemobetta.com) in Gladstone, Missouri.

This site is linked from [joemobetta.com/projects](https://joemobetta.com/projects) and is hidden from Google (`noindex`) so it does not compete with Joegetta MoBetta’s lawn care and home services pages.

The gallery includes **21 free copy-paste effects** and **29 premium effects** with live demos, plus **website development and personal web design** for business owners. Open the gallery, try any effect live, press **Copy code** on a free effect, and paste one block of HTML, CSS, and vanilla JavaScript into any page. No frameworks or build step. Premium effects are set up personally by Joe.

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
├── index.html                  # Landing page: 21 free cards, 29 premium previews, services, FAQ
├── README.md
├── robots.txt                  # Crawler rules, no sitemap URL (site is noindex)
├── sitemap.xml                 # Empty sitemap (all pages are noindex)
├── _headers                    # Cloudflare Pages header: X-Robots-Tag noindex, nofollow
├── wrangler.toml               # Cloudflare Pages config: repo root, no build step
├── assets/
│   ├── favicon.svg
│   ├── og-image.png            # 1200x630 social share image
│   ├── css/gallery.css         # Base gallery, header, hero, free cards, how-it-works
│   ├── css/sections.css        # Premium banner/cards, services, FAQ, footer contact
│   ├── css/demo.css            # Shared shell for full-page demos (not copied)
│   └── js/gallery.js           # FREE + PREMIUM metadata, premium previews, copy logic
└── effects/
    ├── _template/              # Copy this folder to start a new free effect
    ├── scroll-words/           # 01 Scroll Swap (free)
    │   ├── demo.html           # Full-page demo (also used in the live card)
    │   ├── snippet.html        # Only the markup that gets copied
    │   ├── effect.css          # Effect styles (scoped to .fx-sw)
    │   ├── effect.js           # Effect behavior (vanilla JS)
    │   └── assets/             # Optional local artwork (inlined when copied)
    ├── sticky-story/
    ├── before-after-slider/
    ├── hover-reveal/
    ├── section-reveal/
    ├── number-counter/
    ├── headline-reveal/
    ├── marquee-ticker/         # 08 Service Ticker (free)
    ├── scroll-filmstrip/       # 09 Scroll Filmstrip (free, new batch)
    ├── sticky-stack/           # 10 Sticky Stack (free, new batch)
    ├── mower-line/             # 11 Mower Route (free, new batch)
    ├── ...                     # 12–21: 10 more free effects, same 4-file layout
    ├── kinetic-headline/       # P01 Kinetic Headline (premium)
    ├── scroll-highlight-text/  # P02 Scroll Highlight Copy (premium)
    ├── ...                     # P03–P29 premium folders: same 4-file layout
    └── cursor-glow-trail/      # P29 Cursor Glow Trail (premium)
```

Every effect folder (free and premium) contains `demo.html`, `snippet.html`, `effect.css`, and `effect.js`, and `demo.html?embed=1` is the page loaded inside the gallery cards. Only the 21 free effects are wired to the **Copy code** builder. The 13 new free demo pages also show a short description, a snippet preview, and their own **Copy code** button below the demo, powered by `assets/js/demo-copy.js`. Premium effects are preview-only on this site; ask Joe about the premium pack or a website project to add them.

---

## Free effects (21 copy-paste)

These are the free effects on the page. Each card has a live preview, a copyable snippet, and a full demo.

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
| 09 | **Scroll Filmstrip** | `scroll-filmstrip` | Pins a wide photo strip and glides it sideways as the visitor scrolls down, with a progress bar and numbered captions. | Project gallery, seasonal work, service area |
| 10 | **Sticky Stack** | `sticky-stack` | Stacks four offer cards like a deck of lawn-care coupons, pinning each one as the next slides over it. | Seasonal offers, service tiers, step-by-step plans |
| 11 | **Mower Route** | `mower-line` | Draws a mowing route and rolls a tiny mower along it as the visitor scrolls, then reveals crisp lawn stripes. | Process, service area, how-it-works |
| 12 | **Magnet CTA** | `magnet-cta` | A bold quote button leans toward the pointer and pulls three service chips along with it, then springs back. | Hero call-to-action, booking buttons, phone links |
| 13 | **Liquid Lens** | `liquid-lens` | A glassy lens follows the pointer over the lawn scene and bends the view like water, while the crisp finish stays underneath. | Before/after photos, featured work, gallery |
| 14 | **Foil Tilt Ticket** | `foil-tilt` | A lawn-care club ticket tilts in 3D with the pointer while a gold foil glare slides across its face. | Membership cards, seasonal passes, gift cards |
| 15 | **Dot Constellation** | `dot-constellation` | Glowing gold and green dots drift across a dark sky and link up when they come close, with a headline in the middle. | Hero backdrops, tech-forward service pages, dark sections |
| 16 | **Liquid Gold** | `liquid-gold` | A real WebGL shader pours slow liquid gold and deep green across the background, and leans toward the pointer. | Premium hero backdrops, launch pages, seasonal offers |
| 17 | **Blob Reveal** | `blob-reveal` | An organic blob mask drifts over a lawn scene and morphs between a dull before and a fresh after as you drag or move. | Before/after results, seasonal transformations, hero visuals |
| 18 | **Spring Letters** | `spring-type` | A bold headline bounces in letter by letter on real springs, and each letter jumps when the pointer brushes it. | Hero headlines, offer banners, service intros |
| 19 | **Rolling Odometer** | `odometer` | Counts up like a mechanical odometer, with each digit wheel rolling into place as the stats enter view. | Jobs completed, happy neighbors, years in business |
| 20 | **Spotlight Grid** | `spotlight-grid` | A moving spotlight reveals a grid of rich lawn and home scenes from the dark, and follows the pointer or finger across the grid. | Portfolio grid, service gallery, showcase sections |
| 21 | **Scratch & Save** | `scratch-reveal` | Scratches off a gold foil layer with a finger or mouse to reveal a seasonal lawn-care offer. A button reveals it too. | Seasonal promos, coupon offers, launch reveals |

Each folder has a `demo.html` you can open on its own:

```text
/effects/scroll-words/demo.html
/effects/before-after-slider/demo.html
...
```

The live cards in the gallery load the same `demo.html?embed=1` page in an iframe.

---

## Premium effects (29)

The premium library sits in the `#premium` section of `index.html`. Each card has a live iframe preview (`effects/<slug>/demo.html?embed=1`), a short description, a **Pro** badge, an **Add to my site** email link (`joseph@joemobetta.com` with the effect name in the subject), and a **Full demo** link. The cards do not use the free **Copy code** builder.

Premium effects are offered through Joegetta MoBetta: ask about the premium pack or let Joe add them to a new or existing website. See `#services` on the homepage for website development and personal web design.

| # | Premium effect | Folder | What it does | Best for |
|---|----------------|--------|--------------|----------|
| P01 | **Kinetic Headline** | `kinetic-headline` | Turns a bold hero headline into a word-by-word 3D flip that lands with a soft stagger. | Homepage hero, launch banner |
| P02 | **Scroll Highlight Copy** | `scroll-highlight-text` | Brightens a paragraph word by word as the visitor scrolls, keeping the eye on the message. | About, service intro, brand story |
| P03 | **Parallax Collage** | `parallax-collage` | Layers tilted photo cards at different speeds for a rich sense of depth as the page scrolls. | Gallery, featured work, seasonal promos |
| P04 | **Aperture Reveal** | `aperture-reveal` | Opens a circular window through the headline as you scroll to reveal the bright hero scene beneath. | Hero, campaign, new service reveal |
| P05 | **Horizontal Story** | `horizontal-story` | Pins the section and moves three story panels sideways as the visitor keeps scrolling down. | Process, package tiers, project timeline |
| P06 | **Stacked Card Deck** | `stacked-card-deck` | Stacks feature cards on top of each other and scales them back as the next one arrives. | Services, reasons to choose you, plans |
| P07 | **Magnetic Button** | `magnetic-button` | A call-to-action that leans toward the pointer with a springy pull and a crisp shine. | Hero CTA, booking link, phone button |
| P08 | **Spotlight Cards** | `spotlight-cards` | Cards that catch a soft spotlight under the pointer and light their border as it moves. | Services, features, pricing tiers |
| P09 | **3D Tilt Showcase** | `tilt-showcase` | A layered card that tilts in 3D with the pointer, complete with a moving glare and depth. | Featured offer, membership card, gallery |
| P10 | **Cursor Image Peek** | `cursor-peek` | Service links that reveal a floating preview card which follows the pointer or keyboard focus. | Service list, menu, portfolio index |
| P11 | **Text Scramble** | `text-scramble` | Scrambles letters like a slot machine, then settles on a sharp headline on view or hover. | Hero, section title, promo callout |
| P12 | **Scroll Velocity Type** | `marquee-velocity` | Oversized type bands that speed up, slow down, and tilt with the pace of the scroll. | Between sections, hero footer, brand statement |
| P13 | **Radial Stats** | `radial-stats` | Three progress rings sweep around each number as the row enters view. | Results, reviews, years in business |
| P14 | **Line Hover List** | `line-hover-list` | Numbered service rows where lines draw in and labels slide on hover or keyboard focus. | Services index, process list, menu |
| P15 | **Filter Gallery** | `filter-gallery` | Animated filter chips sort a grid of project cards with a smooth, accessible reflow. | Portfolio, menu, before/after gallery |
| P16 | **Aurora Mesh** | `aurora-mesh` | Slow-moving color clouds and fine grain add a rich, living backdrop to any hero. | Homepage hero, offer section, event page |
| P17 | **Glass Dock** | `glass-dock` | A floating frosted dock with a sliding active pill and a changing caption for each item. | Quick links, social bar, product switcher |
| P18 | **Scroll Sync Tabs** | `sticky-tabs` | A sticky tab bar that keeps pace with the scrolling section and lets visitors jump ahead. | Services, packages, multi-step explainers |
| P19 | **Orbit Badges** | `orbit-badges` | Service badges circle a central promise in two slow orbits, pausing on hover or focus. | Hero, service area, trust builder |
| P20 | **Rotating Roles** | `rotating-roles` | A vertical word roller that cycles through who you help, with a clean static fallback. | Hero, service area, taglines |
| P21 | **Curtain Reveal** | `curtain-reveal` | Split panels open like a stage curtain on view to reveal the headline and offer below. | Homepage hero, seasonal promo, launch |
| P22 | **Bento Hover Grid** | `bento-grid` | A tidy bento grid where the active tile expands and reveals its caption on hover or focus. | Features, services, pricing highlights |
| P23 | **Scroll Zoom Hero** | `scroll-zoom-hero` | A pinned hero where the headline lifts and the visual zooms out as the visitor scrolls. | Homepage hero, product or service launch |
| P24 | **Masked Type** | `masked-type` | Huge display type with a color field clipped inside the letters, moving with the pointer. | Brand statement, hero, event banner |
| P25 | **Smooth Accordion** | `smooth-accordion` | A clean FAQ accordion with smooth height motion, crisp icons, and proper keyboard support. | FAQ, pricing questions, service details |
| P26 | **Scroll SVG Draw** | `svg-draw` | An SVG route and star draw themselves in step with the scroll, then finish with a pulse. | Process map, service area, brand story |
| P27 | **Split Hover Panels** | `split-hover-panels` | Two bold panels share the screen; the hovered or focused one widens to show its details. | Residential vs commercial, two offers |
| P28 | **Testimonial Flow** | `testimonial-flow` | A calm auto-playing quote carousel with dots, arrows, pause on hover, and full keyboard support. | Reviews, testimonials, case study proof |
| P29 | **Cursor Glow Trail** | `cursor-glow-trail` | A soft field of light follows the pointer with glowing particles and a smooth trail. | Hero, dark sections, premium brand pages |

---

## Website development and personal web design

The homepage also offers hands-on website help for business owners through Joegetta MoBetta LLC in Gladstone, Missouri (Kansas City metro).

- **Website Development** — a complete business site built around your services and service area: fast, mobile-first pages, clear calls to action, local SEO basics, and optional premium effects.
- **Personal Web Designer** — a direct design partner for ongoing updates: new pages, seasonal offers, service updates, fresh visuals, and premium motion.
- **Premium Effects & Motion** — all 29 premium effects tuned to your brand colors, copy, and timing, with reduced-motion support.

No prices or delivery terms are listed on the site. Visitors are sent to Joe for scope, pricing, and timing.

| Contact | Details |
|---------|---------|
| Email | [joseph@joemobetta.com](mailto:joseph@joemobetta.com) |
| Phone / text | [816-955-1803](tel:+18169551803) |
| Website | [joemobetta.com](https://joemobetta.com) |
| Services | [joemobetta.com/services](https://joemobetta.com/services) |
| Request page | [joemobetta.com/request](https://joemobetta.com/request) |
| Projects | [joemobetta.com/projects](https://joemobetta.com/projects) |

---

## Use one effect on an existing page

This copy-paste workflow is for the 21 free effects. For premium effects, email Joe or start from the **Add to my site** / **Get a website** links on the homepage.

1. Open the gallery and find a free effect you want.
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
| Scroll Filmstrip | Normal page scroll in enhanced mode; native strip scroll in calm mode | Unpins and shows a native horizontal strip | Native horizontal strip |
| Sticky Stack | Normal page scroll | Cards stack normally, no pinning or scaling | Normal card list |
| Mower Route | Normal page scroll | Full route drawn with the mower at the end, no pinning | Full route drawn, mower at the end |
| Magnet CTA | Normal Tab and Enter on the quote link | No magnetic pull; static button and chips | Static button and chips |
| Liquid Lens | Pointer or touch; all copy stays outside the lens | Lens hidden, clean scene shown | Clean scene shown |
| Foil Tilt Ticket | Static card, content fully readable | Flat card, no tilt, soft static glare | Static card |
| Dot Constellation | Copy and stats stay readable over the canvas | One still frame, no pointer links | CSS gradient backdrop, readable copy |
| Liquid Gold | Normal Tab and Enter on the button | One still WebGL frame, no pointer stir | CSS gradient fallback |
| Blob Reveal | Pointer or touch; legend and copy stay readable | Static blob comparison | Full after scene shown |
| Spring Letters | Replay button; title has an `aria-label` | Static headline, replay hidden | Plain heading |
| Rolling Odometer | Replay button; each value has an `aria-label` | Final numbers shown at once, replay hidden | Plain final numbers |
| Spotlight Grid | Pointer or touch; tile labels stay readable | Full gallery shown, no spotlight or auto-orbit | Full gallery shown |
| Scratch & Save | Reveal offer button; offer link is keyboard focusable | Offer revealed at once, foil and button hidden | Offer shown without foil |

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

Open `assets/js/gallery.js` and add an object to the `EFFECTS` array (free effects):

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

The array order is the order on the page. The gallery renders the card, loads `effects/my-effect/demo.html?embed=1` in the live preview, and builds the copyable snippet from `snippet.html` + `effect.css` + `effect.js` + any referenced `assets/…` files. No other JavaScript changes are needed for a free effect.

### 5. Premium effects are preview-only cards

Premium metadata lives in the `PREMIUM_EFFECTS` array in `assets/js/gallery.js` and uses the same object shape (`slug`, `name`, `tags`, `desc`, `fit`, `height`). `renderPremiumCards()` draws a preview card with the live iframe, a **Pro** badge, an email CTA, and a full-demo link. Premium cards are intentionally not connected to the **Copy code** builder.

When you add or change an effect (free or premium), update these places by hand so the docs, SEO, and counts stay honest:

- `index.html`: the `<noscript>` demo links (free and premium), hero stats (`50` / `21` / `29`), section counts, FAQ answers, and the JSON-LD `ItemList` items.
- `effects/<slug>/demo.html`: keep `<meta name="robots" content="noindex, nofollow">`. The `_headers` file also sends `X-Robots-Tag: noindex, nofollow` for every path. Keep `sitemap.xml` empty so Google drops the site from search instead of listing it.
- `README.md`: the free or premium table and the accessibility notes.

Free demo pages carry a canonical URL and social meta tags; premium demo pages already have them from the effect writer. Both also carry the `noindex, nofollow` robots meta tag.

### 6. Check before you ship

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

The generated text is cached in memory for that page view, so pressing Copy again is instant. The 13 new free demo pages run the same builder from `assets/js/demo-copy.js`, so their **Copy code** button copies the same bundle shown in the snippet preview.

---

## SEO and sharing

This site is intentionally hidden from Google so it does not confuse Joegetta MoBetta’s lawn care and home services pages on `joemobetta.com`.

- **Noindex on every page**: the homepage and all 50 demo pages use `<meta name="robots" content="noindex, nofollow">`.
- **Noindex header**: `_headers` sends `X-Robots-Tag: noindex, nofollow` for `/*` on Cloudflare Pages.
- **Empty sitemap**: `sitemap.xml` has no URLs, and `robots.txt` has no sitemap reference.
- **Crawlers stay allowed**: `robots.txt` does not block Google, so Google can read the noindex tags and drop the site.

The landing page and demos also include:

- **Unique titles and descriptions** for the homepage, free demos, and premium demos.
- **Canonical URLs** using clean `/effects/<slug>/demo` paths (Cloudflare Pages redirects `.html` demo URLs to the clean form).
- **Open Graph and Twitter cards** with `assets/og-image.png` (1200x630).
- **JSON-LD structured data** on the homepage: `Organization` (contact, location, services, sameAs), `WebSite`, `WebPage`, `ItemList` for the 29 premium effects, `ItemList` for the 21 free effects, `ItemList` of 3 `Service` entries, and `FAQPage` that matches the visible FAQ.
- **Crawlable fallback content**: the visible FAQ, service descriptions, and `<noscript>` lists of every demo link.
- **One `h1`**, logical `h2`/`h3` headings, descriptive link text, `mailto:` and `tel:` contact links, and lazy-loaded demo iframes.

When you change copy, effect counts, or demo slugs, update the homepage JSON-LD and `<noscript>` lists at the same time. Keep `sitemap.xml` empty and the `noindex` tags in place. Validate the JSON-LD after edits.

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

The production site is live at **[https://mobetta-effects.pages.dev](https://mobetta-effects.pages.dev)** on Cloudflare Pages project `mobetta-effects`.

With Wrangler installed and logged in to Cloudflare, deploy the root folder directly from the project folder:

```bash
CI=1 npx wrangler pages deploy --branch main
```

`wrangler.toml` supplies the project name (`mobetta-effects`) and the output directory (`.`), so no build step or folder arguments are needed. `--branch main` publishes to production. Do not deploy temporary folders such as `.build`, `.wrangler`, or `.git`.

### Option C: direct upload

In **Workers & Pages → Create → Pages → Upload assets**, upload the folder that contains `index.html`, `_headers`, `assets/`, `effects/`, `robots.txt`, and `sitemap.xml`. Do not upload `.build`, `.wrangler`, or hidden `.git` files.

The site needs no environment variables, no functions, and no server.

---

## License and use

The 21 free effects are free to use, copy, and change for your own business or your clients' sites. The 29 premium effects are preview-only on this site and are set up through Joegetta MoBetta; email [joseph@joemobetta.com](mailto:joseph@joemobetta.com) about the premium pack or a website project. Artwork is original SVG made for this library. Check that any photo or text you swap in is yours or properly licensed.
