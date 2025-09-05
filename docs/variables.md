# Variables

`lg-glass` exposes a set of CSS custom properties so you can fine-tune blur, tint, radius, and filter behavior without editing the core stylesheet.

---

## Core Variables

| Variable      | Default                       | Purpose                                | Recommended Range          |
| ------------- | ----------------------------- | -------------------------------------- | -------------------------- |
| `--lg-blur`   | `14px`                        | Strength of background blur            | 10px – 24px                |
| `--lg-radius` | `16px`                        | Border radius of glass panels          | 8px – 28px                 |
| `--lg-tint`   | `rgba(255, 255, 255, 0.18)`   | Top gradient overlay color             | alpha 0.10 – 0.30          |
| `--lg-tint2`  | `rgba(255, 255, 255, 0.08)`   | Bottom gradient overlay color          | alpha 0.04 – 0.20          |
| `--lg-border` | `rgba(255, 255, 255, 0.25)`   | Border color around panels             | alpha 0.18 – 0.40          |
| `--lg-shadow` | `0 8px 30px rgba(0,0,0,0.25)` | Drop shadow to lift glass panels       | adjust to taste            |
| `--lg-filter` | `url(#glass-distortion)`      | Active SVG filter applied to the panel | any valid filter reference |

---

## Utility Classes

You can combine `.glass-effect` with utilities to quickly adjust appearance:

### Radius

```html
<div class="glass-effect lg-rounded-sm"></div>
<div class="glass-effect lg-rounded-md"></div>
<div class="glass-effect lg-rounded-lg"></div>
<div class="glass-effect lg-rounded-xl"></div>
```

### Blur

```html
<div class="glass-effect lg-blur-sm"></div>
<div class="glass-effect lg-blur-md"></div>
<div class="glass-effect lg-blur-lg"></div>
<div class="glass-effect lg-blur-xl"></div>
```

### Tint Strength

```html
<div class="glass-effect lg-tint-light"></div>
<div class="glass-effect lg-tint-strong"></div>
```

### Shadows and Borders

```html
<div class="glass-effect lg-shadow-soft"></div>
<div class="glass-effect lg-shadow-strong"></div>
<div class="glass-effect lg-border-soft"></div>
<div class="glass-effect lg-border-strong"></div>
```

### Filter Control

```html
<div class="glass-effect lg-no-filter"></div>
<div class="glass-effect lg-filter"></div>
<div class="glass-effect lg-filter-img"></div>
```

* `lg-no-filter` disables the SVG displacement.
* `lg-filter` restores the default filter.
* `lg-filter-img` switches to an image-based map if you included `glass-distortion-img`.

---

## Examples

### Card with Readable Text

```css
.card.glass-effect {
  --lg-blur: 16px;
  --lg-tint: rgba(255, 255, 255, 0.24);
  --lg-tint2: rgba(255, 255, 255, 0.12);
  --lg-border: rgba(255, 255, 255, 0.35);
}
.card.glass-effect .title {
  color: #111;
}
```

### Subtle Button

```css
.button.glass-effect.glass-soft {
  --lg-blur: 10px;
  --lg-radius: 12px;
  --lg-tint: rgba(255, 255, 255, 0.16);
  --lg-tint2: rgba(255, 255, 255, 0.06);
}
```

### Dark Mode Hero Panel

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

### Low Motion Fallback

```css
@media (prefers-reduced-motion: reduce) {
  .glass-effect {
    filter: url(#glass-distortion-static);
    -webkit-backdrop-filter: blur(10px);
    backdrop-filter: blur(10px);
  }
}
```

---

## External Filter Reference

If you prefer to keep filters in a separate file (`dist/glass-displacement.svg`):

```css
.glass-effect.external {
  --lg-filter: url('dist/glass-displacement.svg#glass-distortion');
}
```

Make sure the file is on the same origin for cross-browser support.

---

✅ With these variables and utilities, you can quickly adapt glass panels for cards, modals, buttons, and hero sections.

---

Do you want me to also prepare a **`docs/usage-examples.md`** with full HTML snippets showing these variable tweaks in action (cards, modals, hero panels)?
