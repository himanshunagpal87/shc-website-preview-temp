# Shivwik Holistic Care: design system

The contract for every page of the redesign (plan section 5). `css/site.css` implements it; `styleguide.html`
shows every component (noindex, open it at `/styleguide.html` on any local server). WP2 to WP9 emit only the
classes listed here. **Add a class to this file before using it.**

**Direction.** Calm, warm, clinical-clean. A boutique clinic, not a hospital and not a gym. Navy ink on warm
off-white paper, green for action, gold only as rules and marks. Left-aligned, asymmetric layouts with generous
space. One quiet signature device: a short gold rule before labels and a gold hairline frame offset behind the
hero picture.

**Brand swap.** Branding is not final. Every colour and typeface comes from `css/brand.css`, which the build
generates from `brand/brand.json`. `site.css` contains no colour value and no font name, only `var(--token)`
(checked by grep). Change the manifest, rebuild, and run `node tools/contrast.mjs`.

## 1. Tokens

### Colour (from `brand/brand.json`)

| Token | Value today | Use |
|---|---|---|
| `--navy` | #182648 | Headings, primary buttons, header text, navy bands, focus ring on light |
| `--navy-deep` | #101a33 | Footer, primary hover, map placeholder on navy |
| `--green` | #337951 | Links, WhatsApp button and float, labels, success, icons |
| `--green-soft` | #e6f1ea | Tinted sections, Hindi block, slot background, success message |
| `--gold` | #AC9266 | Rules, frames, step rings, accent button background (navy text only), labels on navy |
| `--gold-soft` | #f3ece0 | Answer box, banners, owner tokens, open-menu button |
| `--bg` | #faf8f4 | Page |
| `--surface` | #ffffff | Cards, forms, page hero, inputs |
| `--text` | #1b2333 | Body text |
| `--text-soft` | #56607a | Secondary text, hints, input borders |
| `--border` | #e4dfd5 | Hairlines |
| `--danger` | #a3312c | Red-flag panel, form errors, owner-token outline |
| `--on-dark` | #ffffff | Text on navy, navy-deep and green |
| `--whatsapp` | #25D366 | **Not used.** White on it is 1.98:1, so WhatsApp actions use `--green` |

Mixes used in `site.css` (all from tokens): `--soft-on-dark` = on-dark 78% over navy; footer text = on-dark 72%
over navy-deep; `--danger-tint` = danger 8% over surface; shadows are navy at 4 to 30% over transparent.
Legacy aliases keep old inline styles working: `--primary` = navy, `--primary-dark` = navy-deep,
`--secondary` = green, `--accent` = gold, `--on-primary` = on-dark, `--on-accent` = navy.

**Rules.** Gold is never text on a light background. Green links sit only on `--bg` and `--surface`; inside
gold-soft or green-soft panels, links are navy. Grey text never sits on navy (use `--soft-on-dark`).

### Type

| Role | Face | Size | Notes |
|---|---|---|---|
| h1 | `--font-heading` 600 | `clamp(2rem, 1.3rem + 3vw, 3.4rem)` | line-height 1.08, tracking -0.025em, max 16 to 22ch |
| h2 | `--font-heading` 600 | `clamp(1.5rem, 1.2rem + 1.4vw, 2.2rem)` | line-height 1.15 |
| h3 | `--font-heading` 600 | 1.25rem (cards 1.1875rem) | |
| Lead | `--font-body` 400 | 1.1875rem | `.hero-copy > p`, `.section-head p`, `.lead-answer` |
| Body | `--font-body` 400 | 17px, 18px from 768px | line-height 1.6 (1.7 in articles), measure under 68ch |
| Small, labels, meta | `--font-body` 400/600 | 0.875rem / 0.8125rem | sentence case, never tracked capitals |
| Hindi | `--font-hindi` 400/600 | as body | line-height 1.85 |

Only weights 400 and 600 ship (no italics, `font-synthesis: none`). Headings `text-wrap: balance`, paragraphs
`pretty`. Fonts are self-hosted in `brand/fonts/` (OFL, licences beside them); the Devanagari files load only
on pages with Hindi text because of `unicode-range`.

### Spacing (4 px base)

`--space-1` 4 · `-2` 8 · `-3` 12 · `-4` 16 · `-5` 20 · `-6` 24 · `-8` 32 · `-10` 40 · `-12` 48 · `-16` 64 · `-24` 96 px.
Sections: `clamp(48px, 2rem + 5vw, 96px)` block padding. Container 1180 px, gutter 20 px (16 px under 360 px).

### Radius and shadow

Radius: `--radius` 10 px (cards, panels, slots), `--radius-sm` 6 px (inputs, messages), `--radius-pill` 999 px
(buttons, chips, badges). Shadows: `--shadow-1` (sticky header after scroll), `--shadow-2` (card hover, open
menu, consent banner, floating buttons). A card has a border or a shadow at rest, never both.

### Breakpoints (mobile first, in rem)

30rem (480: header Book button), 40rem (640: footer 2 columns), 48rem (768: body 18 px, mobile bar off,
WhatsApp float on), 56.25rem (900: inline nav), 64rem (1024: two-column hero, splits, footer 4 columns,
horizontal steps), 75rem (1200: header phone). Tested 320 to 2560 px.

### Layers

Header 300, WhatsApp float 250, sticky book 210, mobile bar 200, consent banner 500, skip link 600.

## 2. Components (one example each; full set in `styleguide.html`)

Shell markup (header, footer, mobile bar, WhatsApp float, content-page body, slot output) is exactly
`website-redesign-v2/SHELL.html`.

**Skip link** `.skip-link`: first element in `<body>`. `<a class="skip-link" href="#main">Skip to content</a>`

**Header** `.site-header[data-header]`, `.site-header__inner`, `.logo`, `.logo-text small`, `.site-nav#siteNav`,
`.header-actions`, `.header-phone`, `.nav-toggle#navToggle`. Active link: `aria-current="page"` (legacy
`.active` also styled). Menu button under 900 px; `.site-nav.open` is the dropdown. With scripting off the
nav shows as a wrapped row.

**Buttons** `.btn` plus `.btn-primary` (navy), `.btn-whatsapp` (green), `.btn-accent` (gold, navy text),
`.btn-ghost` (navy outline); legacy `.btn-outline`, `.btn-outline-dark` = ghost. `.btn-sm` (44 px). Inside
`.section--navy` and `.contact-band`, primary turns white with navy text and ghost turns white outline.
`.text-link` for a typographic action. Rows: `.cta-row`, `.hero-actions` (full-width buttons under 480 px).
```html
<a href="contact.html#book" class="btn btn-primary">Book an assessment</a>
```

**Hero** `.hero` (legacy pages), `.hero--home` (7/5 grid with `.hero-copy` and `.hero-art`), `.hero--page`
(white band, breadcrumb, eyebrow, h1), `.eyebrow`, `.hero-actions`, `.hero-note` (hours line under buttons).
```html
<section class="hero hero--home"><div class="container"><div class="hero-copy"><span class="eyebrow">...</span><h1>...</h1><p>...</p><div class="hero-actions">...</div><p class="hero-note" data-live-hours-short>...</p></div><div class="hero-art"><!-- build:img hero-dr-sonal --></div></div></section>
```

**Trust strip** `.trust-strip > .container > .trust-item` (icon svg with `currentColor`, `<strong>` title, line).

**Section** `.section`, `.section--tint` (green-soft), `.section--navy` (navy band), `.section-head` (left
aligned), `.section-head--split` (heading left, lead right from 1024 px; home body map only), `.section-eyebrow`
(page heroes only; not inside sections), `.split` (6/5 two-column body; `.split--reverse` is home-only, in
home.css), `.prose` (measure-capped text block). Tints carry meaning, never alternate: navy for the specialty
and contact bands, green-soft for one band per page at most.
```html
<section class="section section--tint"><div class="container"><div class="section-head"><h2>How a visit works</h2><p>One line.</p></div>...</div></section>
```

**Cards** `.card-grid` (auto-fill, min 17rem), `.card`, `.condition-card` (gold top rule), `.service-card`,
`.article-card` (`.article-type`, `.article-meta`), `.card-more` (bottom action line), `.service-icon`,
`.service-featured`, `.specialty-badge`. Legacy grids `.services-grid`, `.articles-grid`, `.testimonials-grid`.
```html
<a class="card condition-card" href="conditions/back-pain/"><h3>Back pain</h3><p>One line.</p><span class="card-more">Read about back pain</span></a>
```

**Reels** `.reel-grid` (scrolling rail on phones, 4 columns from 1024 px), `.reel-card[data-reel=<shortcode>]`,
`.reel-thumb`, `.reel-actions`, `.reel-play` (ship it `hidden`; site.js shows it unless save-data).
```html
<article class="reel-card" data-reel="ABC123"><div class="reel-thumb"><img ...></div><h3>Title</h3><div class="reel-actions"><button type="button" class="btn btn-ghost btn-sm reel-play" hidden>Play here</button><a class="btn btn-ghost btn-sm" href="https://www.instagram.com/reel/ABC123/" target="_blank" rel="noopener">Open on Instagram</a></div></article>
```

**Body map** `.body-map` (svg + list, 4/7 from 768 px). SVG regions: `<a href aria-label><circle class="region"/></a>`.
`.body-map-list` items: `<li><a href>Neck <span>one line</span></a></li>`.

**Steps** `ol.steps > li.step > h3.step-title + p`. Vertical timeline with gold numbered rings; directly inside
`.section > .container` it becomes a horizontal row from 1024 px.

**Answer box** `p.lead-answer` (gold-soft, gold left rule). **TOC** `nav.toc > h2.toc-title + ol` (2 columns from 768 px).

**Red flags** `aside.red-flags[aria-labelledby] > h2 + ul (+ p.red-flags-note)` (danger tint, danger rule, "!"
mark; the note, e.g. "Call 112", sits last, bold, above a hairline). **Byline** `p.article-byline` (reviewer and
date near the top of reviewed pages).

**Explainer** `figure.explainer[data-explainer] > svg + figcaption.explainer-caption (+ .explainer-credit) +
div.explainer-controls > button.explainer-toggle[aria-pressed]`. SVG colours: `currentColor` and `var(--token)`.
No outer frame: the drawing's own panels are the only frame. The SVG is capped at 23rem and centred, so a
320-wide viewBox renders its 12 to 15 px labels at about 13 to 18 px on every screen (never above an h2).

**FAQ** `section.faq > h2 + details.faq-item > summary + p` (hairline rows, plus/cross marker).

**Hindi** `section.hindi-summary[lang="hi"]`. **Related** `section.related > h2 + .card-grid`.
**Sources** `section.sources[lang="en"] > h2 + ol` (plain list after the Hindi panel, never inside it). **Reviewer** `.author-box > .slot + p.article-review`.
**Notes** `p.article-note`. **Sticky book** `a.sticky-book[hidden]` (shown after 40% scroll; hidden below 768 px
wherever the mobile bar exists, and site.js gives the bar's Book button the sticky button's service link).
**Cards** `.service-card` shows a "Read more" line (CSS, or a `.card-more` span if the build emits one); grids
use equal row heights. **Entrance** `.entrance` (contact: `clinic-entrance` slot plus the parking line).

**Booking** `.booking-form`, `.field`, `.field-hint`, `.field-error`, `.form-msg(.success|.error)`,
`.form-consent`, `.hp-field`. Inputs 48 px, 16 px text, `text-soft` border, navy focus outline;
`aria-invalid="true"` turns the border danger. Ids belong to `booking.js`: never rename them.
```html
<div class="field"><label for="name">Full name</label><input type="text" id="name" name="name" autocomplete="name"><span class="field-hint">...</span></div>
```

**Contact band** `.contact-band` (navy), `.contact-info`, `.contact-row` (icon + text), `.map-embed`, `.map-load`.

**Video** `button.video-tap[data-video][data-poster][aria-label]` with `span.video-play`, then `p.video-credit`.

**Footer** `.site-footer`, `.footer-grid` (1/2/4 columns), `.footer-col`, `.footer-col--clinic`, `.footer-title`,
`.footer-hours`, `.social-links`, `.ig-glyph`, `.footer-base`.

**Mobile bar** `nav.mobile-cta-bar > a.mobile-cta.mobile-cta--call|--whatsapp|--book` (under 768 px; body gets
bottom padding; slides away while `#book`/`#bookingForm` is on screen). **WhatsApp float** `.whatsapp-float`
(768 px and wider, green circle, glyph uses `currentColor`).

**Notices** `.closure-banner`, `.consent-banner` (created by analytics.js; below 768 px a full-width strip
directly above the mobile bar, text beside stacked buttons, about 115 px tall at 390 px; `.consent-banner--static`
for specimens), `.draft-banner`, `.owner-token` (gold-soft with a dashed danger outline: staging only).
```html
<span class="owner-token">[[OWNER:FEES]]</span>
```

**Photo slots** `.slot.slot--<name>` with `style="--ratio: 4/5; --focus: 50% 30%"` (the only inline style
allowed), `.slot--fallback` for the illustration. Fixed `aspect-ratio`, `object-fit: cover`,
`object-position: var(--focus)`.

**Utilities** `.container`, `.visually-hidden`, `.reveal` (scroll reveal, optional `style="--i: 2"` stagger).

**State classes set by script** `.is-scrolled` (header), `.is-in` (reveal, explainer in view), `.is-paused`
(explainer), `.is-booking-visible` and `.is-typing` (body), `.is-away` (sticky book), `.js-reveal` and `.save-data` (html).

**Home only (css/home.css)** `.home-services` (an index of rows on phones, cards from 768 px; the
cardiopulmonary card leads and spans two tracks from 1024 px), `.home-visit`, `.home-about` (portrait as a
small avatar, `.home-portrait`, then the Instagram block `.home-reels-block`/`.home-reels-head`),
`.home-cardio-lead`, `.home-cardio-links`, `.home-reviews-link`, plus the hero, trust strip and body map figure.
A single `.reel-card` (`:only-child`) lays out as a horizontal card: square cover left, text right.

## 3. Behaviour (`js/site.js`, deferred, 9.6 KB, no dependencies)

| Hook | Behaviour |
|---|---|
| `.reveal` | Fade and rise 12 px over 400 ms, once, via IntersectionObserver. Only when motion is allowed; elements already in view are shown at once; with JS off nothing is hidden |
| `[data-header]` | `.is-scrolled` after 24 px (shorter header, shadow) |
| `#navToggle` / `#siteNav` | **booking.js binds the click.** site.js watches `.open` with a MutationObserver and keeps `aria-expanded` and the label ("Open menu"/"Close menu") in step; closes on Escape (focus returns to the button), on a link tap and on an outside tap |
| `.map-embed[data-map-src][data-map-title]` + `button.map-load` | Inserts the Google iframe only on tap |
| `button.video-tap[data-video="a.webm,b.mp4"]` | Replaces the button with a `<video controls>` on tap |
| `.explainer` | Animations run only while 25% in view; `.explainer-toggle` pauses and plays, updating `aria-pressed` and its label |
| `.reel-card[data-reel]` + `.reel-play` | Shows "Play here" unless save-data; on tap swaps the thumbnail for Instagram's embed |
| `#book`, `#bookingForm`, `#generalContactForm` | While on screen, `body.is-booking-visible` hides the mobile bar and sticky book |
| any text field, select or textarea | While focused, `body.is-typing` slides the mobile bar away so it never covers the field |
| `.sticky-book[hidden]` | Shown after 40% of the page is scrolled |
| `[data-event][data-pos]` | `gtag('event', name, {position, page_path})` only if `window.gtag` exists and `localStorage['shc-consent'] === 'granted'`. Also `window.shcEvent(name, params)` |
| `body[data-print-url]` | Canonical URL, printed in the print footer |

**Analytics hooks.** `js/analytics.js` already sends `click_call`, `click_whatsapp` and `click_directions`
for every `tel:`, `wa.me` and map link from its href. To avoid double counting, site.js skips `data-event`
on those links, so their `data-pos` is not sent yet. WP9 should either drop the href-based handler in
analytics.js (then remove the skip in site.js) or add `data-pos` to it.

## 4. Motion rules

CSS only, `transform` and `opacity` (plus colour on hover), never `transition: all`. Durations: 120 ms
(press, colour), 220 ms (hover, menus, accordion marker), 400 ms (reveal). Easing `cubic-bezier(0.22, 1, 0.36, 1)`.
Cross-page `@view-transition` only under `prefers-reduced-motion: no-preference`. Explainers loop only in view
and carry a Pause button when they loop longer than 5 s. **Reduced motion:** every animation and transition is
off and reveals show their final state (checked: `document.getAnimations()` is empty after scrolling the
styleguide). No parallax, cursor effects, autoplay sound or pop-ups.

## 5. Accessibility and environment

Focus: 3 px navy outline (white on dark bands), offset 2 px, never animated. Touch targets 44 px minimum
(buttons 48 px). `forced-colors`: borders and rules switch to `currentColor`. `prefers-reduced-data` or
`navigator.connection.saveData`: no video play button, no Instagram player. `@media (scripting: none)`: nav
visible. Print: header, footer, bars, video, maps and CTAs hidden; external links print their URL; a footer
line prints the clinic name, address, phone and page URL.

## 6. Contrast (`node tools/contrast.mjs --md`, 4 Dec 2026)

`tools/contrast.mjs` reads `brand/brand.json`, checks every pair below and exits 1 if any fails. Mixes are
written `a/b/pct` (pct% of a over b).

| Text | Background | Ratio | Needs | Result | Used for |
|---|---|---|---|---|---|
| text | bg | 14.83:1 | 4.5:1 | pass | body text on the page |
| text | surface | 15.73:1 | 4.5:1 | pass | body text in cards and forms |
| text | green-soft | 13.59:1 | 4.5:1 | pass | text in tinted panels, success message |
| text | gold-soft | 13.40:1 | 4.5:1 | pass | answer box, banners, owner tokens |
| text-soft | bg | 5.91:1 | 4.5:1 | pass | secondary text on the page |
| text-soft | surface | 6.27:1 | 4.5:1 | pass | secondary text in cards |
| text-soft | green-soft | 5.41:1 | 4.5:1 | pass | secondary text in tinted section |
| text-soft | gold-soft | 5.34:1 | 4.5:1 | pass | secondary text in highlight panels |
| navy | bg | 14.04:1 | 4.5:1 | pass | headings, links in nav |
| navy | surface | 14.90:1 | 4.5:1 | pass | headings in cards, ghost buttons |
| navy | green-soft | 12.86:1 | 4.5:1 | pass | headings and links in tinted panels |
| navy | gold-soft | 12.69:1 | 4.5:1 | pass | links in answer box and banners |
| navy | gold | 5.01:1 | 4.5:1 | pass | .btn-accent (gold, navy text) |
| green | bg | 4.96:1 | 4.5:1 | pass | links, eyebrow labels |
| green | surface | 5.26:1 | 4.5:1 | pass | links and labels in cards |
| on-dark | navy | 14.90:1 | 4.5:1 | pass | .btn-primary, navy bands, header menu |
| on-dark | navy-deep | 17.25:1 | 4.5:1 | pass | footer, primary hover |
| on-dark | green | 5.26:1 | 4.5:1 | pass | .btn-whatsapp, WhatsApp float, chips on |
| on-dark/navy/78 | navy | 9.58:1 | 4.5:1 | pass | soft text on navy bands |
| on-dark/navy-deep/72 | navy-deep | 9.36:1 | 4.5:1 | pass | soft text in footer |
| gold | navy | 5.01:1 | 4.5:1 | pass | labels and marks on navy bands |
| gold | navy-deep | 5.80:1 | 4.5:1 | pass | footer headings |
| danger | surface | 6.92:1 | 4.5:1 | pass | red-flag heading, form error |
| danger | bg | 6.53:1 | 4.5:1 | pass | form error on page |
| text | danger/surface/8 | 13.86:1 | 4.5:1 | pass | red-flag panel body |
| danger | danger/surface/8 | 6.10:1 | 4.5:1 | pass | red-flag heading, error message |
| green | green-soft | 4.54:1 | 3:1 | pass | large step numerals on tint (24px+ only) |
| navy | bg | 14.04:1 | 3:1 | pass | focus ring on light (non-text 3:1) |
| on-dark | navy | 14.90:1 | 3:1 | pass | focus ring on dark (non-text 3:1) |

29 of 29 pairs pass. Not allowed (fails): green text on gold-soft, white on `--whatsapp`, gold text on any light background.

## 7. Do and don't

Do: left-align section heads; use one filled primary per view; put real names, places and numbers in copy;
use `currentColor` in SVG; keep labels in sentence case; give every image slot a ratio; test at 320 and 2560 px.

Don't: hex, `rgb()` or font names outside `brand.json`/`brand.css`; gradients behind text; glass blobs; emoji
icons; centre-everything sections; three identical icon cards as a section's main idea; tracked capitals;
gold text on light; invented ratings, testimonials or numbers; `transition: all`; animating width, height,
top or left; inline styles other than `--ratio`/`--focus` on `.slot`.

## 8. File budget

`site.css` must stay under 50,000 bytes. Rules used only on the home page go in `css/home.css`.
