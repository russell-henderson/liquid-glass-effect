# Safari Notes

Safari supports SVG filters and backdrop blur, but it has quirks that can cause rendering glitches. This guide explains common issues and how to mitigate them.

---

## Known Issues

### 1. Stale Filter on Page Load

* On some Safari versions, filters may not render until the first reflow.
* **Symptom:** Panels appear flat (no distortion) until the page is resized or interacted with.
* **Fix:** Use the included `safari-compatibility.min.js` to nudge a repaint automatically.

### 2. Back/Forward Cache (BFCache)

* When navigating back to a page, filters may not reapply.
* **Fix:** The compatibility script listens for `pageshow` events and reapplies the filter.

### 3. Tab Visibility Changes

* Resuming a hidden tab may show a frozen filter frame.
* **Fix:** The helper script also watches `visibilitychange` and reapplies filters when the tab becomes visible.

### 4. Performance on Large Elements

* High `scale` values with `feDisplacementMap` on full-screen panels can stutter on low-end Safari devices.
* **Fix:** Keep `scale` between **32–68** for hero panels and test on real devices.

### 5. Nested Filters

* Safari struggles with deeply nested `filter` and `backdrop-filter` layers.
* **Fix:** Avoid nesting multiple glass panels inside each other.

---

## Compatibility Helper

The included `safari-compatibility.min.js` script forces a repaint on safe lifecycle events.

**Triggers:**

* `DOMContentLoaded`
* `load`
* `visibilitychange`
* `pageshow` (for BFCache restores)
* `resize` and `orientationchange`

**Behavior:**
It briefly toggles `webkitFilter` on `<html>` to refresh the compositor. This is invisible to users.

**Usage:**

```html
<script src="dist/safari-compatibility.min.js" defer></script>
```

**Opt-out:**
If your project doesn’t show glitches in Safari, you can omit the script.

---

## Best Practices for Safari

* Keep filtered areas small for smoother rendering.
* Reuse a single `<svg><defs>...</defs></svg>` block per page.
* Do not animate `filter` or `backdrop-filter` directly. Animate opacity or transforms instead.
* Use `contain: paint;` on glass panels to hint containment.

```css
.glass-effect {
  contain: paint;
  will-change: transform;
}
```

---

## Debugging Tips

* Use Safari Web Inspector > Layers to check which elements trigger compositing.
* Toggle `filter: none;` in DevTools to isolate performance issues.
* Test both **light mode** and **dark mode** backgrounds.
* Test with **prefers-reduced-motion** enabled to verify your static fallback works.

---

✅ With these precautions, `lg-glass` panels will render consistently on Safari with minimal glitches.

---
