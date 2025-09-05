# lg-glass

A lightweight UI effect library that applies a **liquid glass effect** to HTML elements using pure CSS, SVG filters, and a small Safari helper script.

## Features

- 🎨 Reusable `.glass-effect` class with customizable CSS variables  
- 🌊 Realistic distortion via `feTurbulence` and `feDisplacementMap`  
- 🖼 Works on any HTML element: cards, modals, hero sections, buttons  
- 🧩 Tiny footprint, no external dependencies  
- 🛠 Safari compatibility script for filter stability  
- ⚡ Works standalone (CDN or local) or bundled in your build system  

---

## Installation

### CDN
```html
<link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/lg-glass/dist/liquid-glass.min.css" />
<script src="https://cdn.jsdelivr.net/npm/lg-glass/dist/safari-compatibility.min.js"></script>
```
---

### NPM

```bash
npm install lg-glass
```

Then import in your project:

```js
import "lg-glass/dist/liquid-glass.min.css";
import "lg-glass/dist/safari-compatibility.min.js";
```

---

## Usage

1. Add the **SVG filter** once per page:

```html
<svg style="display:none">
  <filter id="glass-distortion">
    <feTurbulence type="turbulence" baseFrequency="0.01" numOctaves="3" result="turb" />
    <feDisplacementMap in2="turb" in="SourceGraphic" scale="40" />
  </filter>
</svg>
```

2. Apply the `.glass-effect` class:

```html
<div class="glass-effect">
  <h2>Hello Glass</h2>
</div>
```

3. Customize via CSS variables:

```css
.glass-effect {
  --frost-blur: 16px;
  --glass-tint: rgba(255, 255, 255, 0.25);
  --distortion-strength: 50;
}
```

---

## CSS Variables

| Variable                | Default                    | Description                     |
| ----------------------- | -------------------------- | ------------------------------- |
| `--frost-blur`          | 12px                       | Background blur radius          |
| `--glass-tint`          | rgba(255,255,255,0.2)      | Glass color overlay             |
| `--glass-shadow`        | 0 4px 20px rgba(0,0,0,0.2) | Drop shadow                     |
| `--noise-frequency`     | 0.01                       | Frequency for turbulence filter |
| `--distortion-strength` | 40                         | Displacement scale for wobble   |

---

## Safari Notes

Safari sometimes fails to repaint SVG filters.
Include `safari-compatibility.js` to keep the effect stable:

```html
<script src="dist/safari-compatibility.min.js"></script>
```

---

## Examples

* `/examples/basic` – Simple card with glass background
* `/examples/cards` – Multiple glass cards with variable tweaks
* `/examples/hero` – Fullscreen background with floating glass panel

---

## Roadmap

* [ ] Add `prefers-reduced-motion` detection
* [ ] Web Component wrapper (`<lg-glass>`)
* [ ] Accessibility guide for motion and contrast
* [ ] Publish as npm package with ES module support

---

## License

MIT © 2025 Russell Henderson

<russellhenderson@my.unt.edu>
