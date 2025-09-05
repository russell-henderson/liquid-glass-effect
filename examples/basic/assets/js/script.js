/* lg-glass basic demo script
   - toggles filter variants via classes that set --lg-filter
   - keeps buttons in an active state with aria-pressed
   - respects prefers-reduced-motion
   - optional Safari repaint nudge for reliability
*/

(function () {
  "use strict";

  var SELECTOR_BTN = ".btn[data-filter]";
  var SELECTOR_CARD = ".card.glass-effect";
  var VARIANT_CLASSES = ["glass-soft", "glass-strong", "glass-static"];

  function qsAll(sel, root) {
    return Array.prototype.slice.call((root || document).querySelectorAll(sel));
  }

  function setActiveButton(buttons, active) {
    buttons.forEach(function (b) {
      var isActive = b === active;
      b.classList.toggle("is-active", isActive);
      b.setAttribute("aria-pressed", isActive ? "true" : "false");
    });
  }

  function applyVariant(cards, variantId) {
    cards.forEach(function (c) {
      // clear all known variant classes
      VARIANT_CLASSES.forEach(function (cl) { c.classList.remove(cl); });

      // map filter id to class
      if (variantId === "glass-distortion-soft")   c.classList.add("glass-soft");
      if (variantId === "glass-distortion-strong") c.classList.add("glass-strong");
      if (variantId === "glass-distortion-static") c.classList.add("glass-static");

      // default id uses base class, no extra class needed
    });
  }

  function storePreference(id) {
    try { sessionStorage.setItem("lg-glass-variant", id); } catch (e) {}
  }

  function loadPreference() {
    try { return sessionStorage.getItem("lg-glass-variant"); } catch (e) { return null; }
  }

  function prefersReducedMotion() {
    try {
      return window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    } catch (e) { return false; }
  }

  // Lightweight Safari repaint nudge
  function safariNudge() {
    var ua = navigator.userAgent || "";
    var isSafari = /^((?!chrome|android).)*safari/i.test(ua);
    if (!isSafari) return;

    requestAnimationFrame(function () {
      try {
        var html = document.documentElement;
        var prev = html.style.webkitFilter;
        html.style.webkitFilter = "blur(0px)";
        // force a sync layout read
        void html.offsetHeight;
        html.style.webkitFilter = prev || "";
      } catch (e) {}
    });
  }

  function init() {
    var buttons = qsAll(SELECTOR_BTN);
    var cards = qsAll(SELECTOR_CARD);
    if (!buttons.length || !cards.length) return;

    // default variant
    var initial = loadPreference();

    // Respect reduced motion on first load if no saved choice
    if (!initial && prefersReducedMotion()) {
      initial = "glass-distortion-static";
    }

    if (initial) {
      // find a button that matches the saved id
      var match = buttons.find(function (b) { return b.getAttribute("data-filter") === initial; });
      if (match) {
        setActiveButton(buttons, match);
        applyVariant(cards, initial);
      }
    } else {
      // set first button active by default
      setActiveButton(buttons, buttons[0]);
    }

    buttons.forEach(function (btn) {
      btn.addEventListener("click", function () {
        var id = btn.getAttribute("data-filter");
        setActiveButton(buttons, btn);
        applyVariant(cards, id);
        storePreference(id);
        safariNudge();
      });
    });

    // Reapply variant after visibility restore to avoid stale frames
    document.addEventListener("visibilitychange", function () {
      if (document.visibilityState !== "visible") return;
      var current = loadPreference();
      if (current) applyVariant(cards, current);
      safariNudge();
    });

    // BFCache restore
    window.addEventListener("pageshow", function (e) {
      if (!e.persisted) return;
      var current = loadPreference();
      if (current) applyVariant(cards, current);
      safariNudge();
    });
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init, { once: true });
  } else {
    init();
  }
})();
