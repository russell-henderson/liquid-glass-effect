Below are the four docs, complete and ready to paste.

# docs/accessibility.md

# Accessibility Guide

`lg-glass` adds visual effects but does not change semantics or navigation by default. Use this guide to keep panels readable, comfortable, and fast.

## Key principles

1. Preserve semantics. Keep headings, landmarks, and roles in your HTML.
2. Maintain text contrast. Target a minimum of 4.5:1 for body text and 3:1 for large text.
3. Respect reduced motion. Offer a low motion path that avoids strong displacement.
4. Avoid filter overload. Limit the number and size of elements with heavy filters.
5. Keep focus visible. Provide clear outlines and states on interactive elements.

## Contrast and readability

Glass panels sit on top of backgrounds. Blur reduces contrast. Use a tint plus a border to restore legibility.

```css
.glass-effect.readable {
  --lg-tint: rgba(255, 255, 255, 0.24);
  --lg-tint2: rgba(255, 255, 255, 0.12);
  --lg-border: rgba(255, 255, 255, 0.35);
}
.glass-effect.readable .content {
  color: #111; /* ensure text over lightened glass is dark enough */
}
```

Tips

* Add a subtle shadow to lift the panel from busy imagery.
* If text sits directly on a background image, add an inner solid layer behind text.
* Measure contrast on the effective mixed color, not the raw background.

## Reduced motion

Offer a static filter when users prefer reduced motion.

```css
@media (prefers-reduced-motion: reduce) {
  .glass-effect,
  .glass-soft,
  .glass-strong,
  .glass-static {
    filter: url(#glass-distortion-static);
    -webkit-backdrop-filter: blur(10px);
    backdrop-filter: blur(10px);
  }
}
```

If you animate, prefer opacity and transform on children. Avoid animating `filter` or `backdrop-filter`.

## Focus visibility and hit targets

```css
.glass-effect a,
.glass-effect button {
  outline: none;
}

.glass-effect a:focus-visible,
.glass-effect button:focus-visible {
  box-shadow: 0 0 0 3px rgba(0, 120, 255, 0.55);
  border-radius: inherit;
}

.button-lg {
  min-height: 44px;
  padding: 10px 16px; /* meets touch target guidance */
}
```

## Screen readers

`lg-glass` does not add ARIA attributes. Keep your structure clear.

* Use `<header>`, `<main>`, `<nav>`, `<footer>`.
* Use `aria-label` only when a native label is not available.
* Do not set `aria-hidden="true"` on containers that hold interactive content.

## Performance and battery

Filters are compositing heavy. Good practice

* Keep filtered areas modest in pixel dimensions.
* Reuse a single `<svg><defs>...</defs></svg>` per page.
* Do not nest elements that both have `filter`.
* Avoid continuous reflow near filtered layers.
* Prefer `contain: paint;` on the filtered element if it does not overflow.

```css
.glass-effect {
  contain: paint;
  will-change: transform;
}
```

## Mobile and zoom

* Test at 200 percent browser zoom. Ensure text reflows without overlap.
* On iOS Safari, avoid very large displacement scales on large full screen panels.
* Keep border radius at least 12 px for finger comfort on mobile cards.

## Checklist

* Text contrast measured on final design state meets WCAG AA.
* `prefers-reduced-motion` respected.
* Focus indicators visible and consistent.
* Hit targets reach 44 px by 44 px where practical.
* No essential content depends on the glass effect to be readable.

---

# docs/getting-started.md

# Getting started

This guide shows the minimal steps to add `lg-glass` to a page and tune it.

## Install

CDN

```html
<link rel="stylesheet" href="dist/liquid-glass.min.css">
<script src="dist/safari-compatibility.min.js" defer></script>
```

NPM

```bash
npm install lg-glass
```

Then import

```js
import "lg-glass/dist/liquid-glass.min.css";
import "lg-glass/dist/safari-compatibility.min.js";
```

## Add the SVG filters once

Place near the end of `<body>`. Use the multi filter block if you want strength options.

```html
<!-- include the <svg> block with ids: glass-distortion, glass-distortion-soft, glass-distortion-strong, glass-distortion-static -->
```

If you prefer a standalone file, you can also include `dist/glass-displacement.svg` as a static asset and reference `url('dist/glass-displacement.svg#glass-distortion')`. Inline `<defs>` is recommended for widest compatibility.

## Apply the class

```html
<section class="hero">
  <div class="glass-effect lg-rounded-lg lg-blur-lg">
    <h2>Welcome</h2>
    <p>Liquid glass panel on a photo background.</p>
  </div>
</section>
```

The default `glass-effect` uses `url(#glass-distortion)`. You can switch to `glass-soft`, `glass-strong`, or `glass-static`.

## Tuning with CSS variables

```css
/* Project wide defaults */
:root {
  --lg-blur: 16px;
  --lg-radius: 20px;
  --lg-tint: rgba(255, 255, 255, 0.22);
  --lg-tint2: rgba(255, 255, 255, 0.10);
  --lg-border: rgba(255, 255, 255, 0.30);
}

/* One panel */
.card.glass-effect {
  --lg-blur: 14px;
  --lg-radius: 16px;
}
```

## Dark mode example

```css
@media (prefers-color-scheme: dark) {
  .glass-effect {
    --lg-tint: rgba(255, 255, 255, 0.10);
    --lg-tint2: rgba(255, 255, 255, 0.04);
    --lg-border: rgba(255, 255, 255, 0.18);
  }
}
```

## Framework notes

* React or Vue: include the `<svg>` filter block once at app bootstrap, for example in `index.html` or a `Portal`.
* Next.js or Vite: put the `<svg>` in the root HTML template.
* Shadow DOM: set `--lg-filter` to a full URL target that resolves from the shadow root, or place the `<defs>` inside the shadow root host.

```css
/* Shadow host override */
.shadow-host .glass-effect {
  --lg-filter: url(#glass-distortion);
}
```

## Build scripts

The project ships with PostCSS, Autoprefixer, and cssnano in `postcss.config.cjs`. Run

```bash
npm run build
```

This produces `dist/liquid-glass.min.css` and `dist/safari-compatibility.min.js`.

## Examples

* `examples/basic` shows a single panel.
* `examples/cards` shows a grid with different strengths.
* `examples/hero` shows a large hero overlay.

---

# docs/safari-notes.md

# Safari notes

Safari supports SVG filters and backdrop blur, but it can drop filter updates or show stale frames in some situations. Use these notes to avoid surprises.

## Known behaviors

1. Stale filter on page load or back forward cache

   * The filter sometimes does not paint until the next layout.
   * Fix: run a small reflow nudge. The provided script does this safely.

2. Visibility change

   * Returning to a tab can show a stale frame.
   * Fix: nudge on `visibilitychange` when state becomes visible.

3. Layer interaction

   * Mix of `filter`, `backdrop-filter`, and large images can cause expensive composites.
   * Fix: keep the number of filtered layers low. Avoid nesting filtered elements.

4. Large scale displacement on large elements

   * Very high `scale` values on full screen panels can stutter on low end devices.
   * Fix: prefer 32 to 68 for large hero glass. Test on device.

## Compatibility helper

`safari-compatibility.min.js` applies a tiny `webkitFilter` toggle to force a repaint at safe times.

Included triggers

* `DOMContentLoaded` and `load`
* `visibilitychange` when document is visible
* `pageshow` for back forward cache restores
* `resize` and `orientationchange` as passive events

Opt out

If you do not want the helper, omit the script. The library works without it. Use it only if you see rendering glitches on Safari.

## Z order and stacking

`filter` creates a new stacking context. Common fixes

* Apply `z-index` only where needed.
* Keep elevated content, such as tooltips and menus, outside filtered containers.
* Use `position: relative` on the panel and a higher `z-index` on overlays if you must stack inside.

## Debug tips

* Add a temporary `outline: 1px solid red` to confirm bounds match expectations.
* Toggle `filter: none` to isolate backdrop blur from displacement artifacts.
* Use the Timeline in Safari Web Inspector to examine long composites.

---

# docs/variables.md

# CSS variables and utilities

`lg-glass` exposes a small set of CSS custom properties for visual control. Utilities in the stylesheet adjust common values. Combine variables and utilities to fit your design.

## Variables

| Name          | Default                          | Purpose                    | Typical range             |
| ------------- | -------------------------------- | -------------------------- | ------------------------- |
| `--lg-blur`   | `14px`                           | Backdrop blur strength     | 10 px to 24 px            |
| `--lg-radius` | `16px`                           | Border radius of the panel | 8 px to 28 px             |
| `--lg-tint`   | `rgba(255, 255, 255, 0.18)`      | Top gradient color stop    | 0.10 to 0.30 alpha        |
| `--lg-tint2`  | `rgba(255, 255, 255, 0.08)`      | Bottom gradient color stop | 0.04 to 0.20 alpha        |
| `--lg-border` | `rgba(255, 255, 255, 0.25)`      | Panel border color         | 0.18 to 0.40 alpha        |
| `--lg-shadow` | `0 8px 30px rgba(0, 0, 0, 0.25)` | Panel shadow               | adjust to taste           |
| `--lg-filter` | `url(#glass-distortion)`         | Active SVG filter target   | other ids or external URL |

Notes

* `--lg-filter` lets you point to any filter id. For example `url(#glass-distortion-soft)` or `url('dist/glass-displacement.svg#glass-distortion')`.
* Keep blur modest to avoid washed out text. Increase `--lg-tint` and `--lg-tint2` instead for readability.

## Base classes

* `.glass-effect` applies the gradient, blur, border, radius, shadow, and the default filter.
* `.glass-soft`, `.glass-strong`, `.glass-static` change only the filter id.

```html
<div class="glass-effect">Default panel</div>
<div class="glass-effect glass-soft">Soft refraction</div>
<div class="glass-effect glass-strong">Strong refraction</div>
<div class="glass-effect glass-static">Low motion texture</div>
```

## Utilities

Radius

```html
<div class="glass-effect lg-rounded-sm"></div>
<div class="glass-effect lg-rounded-md"></div>
<div class="glass-effect lg-rounded-lg"></div>
<div class="glass-effect lg-rounded-xl"></div>
```

Blur

```html
<div class="glass-effect lg-blur-sm"></div>
<div class="glass-effect lg-blur-md"></div>
<div class="glass-effect lg-blur-lg"></div>
<div class="glass-effect lg-blur-xl"></div>
```

Tint strength

```html
<div class="glass-effect lg-tint-light"></div>
<div class="glass-effect lg-tint-strong"></div>
```

Shadow and border

```html
<div class="glass-effect lg-shadow-soft"></div>
<div class="glass-effect lg-shadow-strong"></div>
<div class="glass-effect lg-border-soft"></div>
<div class="glass-effect lg-border-strong"></div>
```

Filter helpers

```html
<div class="glass-effect lg-no-filter"></div>
<div class="glass-effect lg-filter"></div>
<div class="glass-effect lg-filter-img"></div>
```

* `lg-no-filter` disables the SVG displacement.
* `lg-filter` restores whatever `--lg-filter` points to.
* `lg-filter-img` switches to an image based map if you included `glass-distortion-img`.

## Recipes

Readable card

```css
.card.glass-effect {
  --lg-blur: 16px;
  --lg-tint: rgba(255, 255, 255, 0.24);
  --lg-tint2: rgba(255, 255, 255, 0.12);
  --lg-border: rgba(255, 255, 255, 0.35);
}
.card.glass-effect .title { color: #0f172a; }
```

Subtle button

```css
.button.glass-effect.glass-soft {
  --lg-blur: 10px;
  --lg-radius: 12px;
  --lg-tint: rgba(255, 255, 255, 0.16);
  --lg-tint2: rgba(255, 255, 255, 0.06);
}
```

Dark hero panel

```css
@media (prefers-color-scheme: dark) {
  .hero.glass-effect.glass-strong {
    --lg-blur: 18px;
    --lg-tint: rgba(255, 255, 255, 0.10);
    --lg-tint2: rgba(255, 255, 255, 0.04);
    --lg-border: rgba(255, 255, 255, 0.18);
  }
}
```

Low motion

```css
@media (prefers-reduced-motion: reduce) {
  .glass-effect { filter: url(#glass-distortion-static); }
}
```

## External filter reference

If the `<svg><defs></defs></svg>` lives in a separate file

```css
.glass-effect.external-ref {
  --lg-filter: url('dist/glass-displacement.svg#glass-distortion');
}
```

Confirm that the path resolves from the styled element. Some browsers require the filter file to be on the same origin. If you use Shadow DOM, prefer placing the `<defs>` within the same shadow root.

---
