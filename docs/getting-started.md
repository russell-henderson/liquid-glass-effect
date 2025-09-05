Here’s the **full `docs/getting-started.md`** for your `lg-glass` project:

---

# Getting Started

This guide shows you how to install, configure, and use `lg-glass` in your project.

---

## 1. Installation

### CDN

The fastest way to test:

```html
<link rel="stylesheet" href="dist/liquid-glass.min.css">
<script src="dist/safari-compatibility.min.js" defer></script>
```

### NPM

```bash
npm install lg-glass
```

Import in your app entry:

```js
import "lg-glass/dist/liquid-glass.min.css";
import "lg-glass/dist/safari-compatibility.min.js";
```

---

## 2. Add SVG Filters Once

The glass effect requires SVG filters. Place the `<svg>` block near the end of `<body>`:

```html
<svg xmlns="http://www.w3.org/2000/svg" style="position:absolute;width:0;height:0" aria-hidden="true">
  <defs>
    <filter id="glass-distortion" x="-25%" y="-25%" width="150%" height="150%">
      <feTurbulence type="turbulence" baseFrequency="0.009 0.013" numOctaves="3" seed="7" stitchTiles="stitch" result="map"/>
      <feGaussianBlur in="SourceGraphic" stdDeviation="0.35" result="blur"/>
      <feDisplacementMap in="blur" in2="map" scale="40" xChannelSelector="R" yChannelSelector="G" result="displaced"/>
      <feComposite in="displaced" in2="SourceAlpha" operator="in"/>
    </filter>
  </defs>
</svg>
```

> Tip: The `dist/glass-displacement.svg` file includes **soft**, **strong**, and **static** variants so you can choose different filter strengths.

---

## 3. Apply the Glass Class

Add the `.glass-effect` class to any element:

```html
<div class="glass-effect">
  <h2>Hello Glass</h2>
  <p>This panel has a blur and refraction effect.</p>
</div>
```

Variants are available:

```html
<div class="glass-effect glass-soft">Soft Glass</div>
<div class="glass-effect glass-strong">Strong Glass</div>
<div class="glass-effect glass-static">Static Glass</div>
```

---

## 4. Customize with Variables

Tune look and feel with CSS custom properties:

```css
.glass-effect {
  --lg-blur: 16px;
  --lg-radius: 20px;
  --lg-tint: rgba(255, 255, 255, 0.22);
  --lg-tint2: rgba(255, 255, 255, 0.10);
  --lg-border: rgba(255, 255, 255, 0.30);
}
```

Available variables include:

* `--lg-blur` → background blur
* `--lg-radius` → border radius
* `--lg-tint` / `--lg-tint2` → gradient overlay
* `--lg-border` → border color
* `--lg-shadow` → drop shadow
* `--lg-filter` → filter target id

---

## 5. Accessibility

* Respect `prefers-reduced-motion` by switching to `glass-static`.
* Ensure text contrast is readable over blurred backgrounds.
* Provide clear focus outlines on buttons and links.

---

## 6. Dark Mode

Adapt colors in dark themes:

```css
@media (prefers-color-scheme: dark) {
  .glass-effect {
    --lg-tint: rgba(255, 255, 255, 0.10);
    --lg-tint2: rgba(255, 255, 255, 0.04);
    --lg-border: rgba(255, 255, 255, 0.18);
  }
}
```

---

## 7. Safari Notes

Safari may need a repaint nudge. `safari-compatibility.min.js` handles:

* `DOMContentLoaded`
* `load`
* `visibilitychange`
* `pageshow`
* `resize` and `orientationchange`

If you don’t see glitches, you can omit the script.

---

## 8. Examples

* `examples/basic` → minimal card demo
* `examples/cards` → grid with different strengths
* `examples/hero` → full hero panel overlay

---

✅ You’re now ready to use `lg-glass` for glassmorphic panels, modals, buttons, and hero sections.

---
