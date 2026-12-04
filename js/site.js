/* Shivwik Holistic Care: site behaviour (WP1). Loaded with defer; no dependencies. Hooks are documented in DESIGN.md.
   booking.js owns the #navToggle click (it toggles .open on #siteNav); this file never binds that click again. */
(function () {
  "use strict";
  var doc = document, root = doc.documentElement, body = doc.body;
  var mq = function (q) { return window.matchMedia && window.matchMedia(q).matches; };
  var reduceMotion = mq("(prefers-reduced-motion: reduce)");
  var conn = navigator.connection || {};
  var saveData = !!conn.saveData || mq("(prefers-reduced-data: reduce)");
  var hasIO = "IntersectionObserver" in window;
  var $$ = function (sel, el) { return Array.prototype.slice.call((el || doc).querySelectorAll(sel)); };
  if (saveData) root.classList.add("save-data");

  // Print footer: the page's own URL (canonical when present).
  var canon = doc.querySelector('link[rel="canonical"]');
  body.setAttribute("data-print-url", canon ? canon.href : location.href);

  /* 1. Scroll reveal: .reveal elements fade and rise once. Nothing is hidden unless this runs. */
  var reveals = $$(".reveal");
  if (reveals.length && hasIO && !reduceMotion) {
    var vh = window.innerHeight;
    reveals.forEach(function (el) { if (el.getBoundingClientRect().top < vh) el.classList.add("is-in"); });
    root.classList.add("js-reveal");
    var ro = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add("is-in"); ro.unobserve(e.target); } });
    }, { rootMargin: "0px 0px -8% 0px" });
    reveals.forEach(function (el) { if (!el.classList.contains("is-in")) ro.observe(el); });
  }

  /* 2. Header: .is-scrolled after the first 24 px. */
  var header = doc.querySelector("[data-header], .site-header");
  var ticking = false;
  function onScroll() {
    if (ticking) return; ticking = true;
    requestAnimationFrame(function () {
      ticking = false;
      var y = window.scrollY || 0;
      if (header) header.classList.toggle("is-scrolled", y > 24);
      updateStickyBook(y);
    });
  }

  /* 3. Mobile nav: keep aria-expanded and the label in step with .open, close on Escape, link tap, outside tap. */
  var toggle = doc.getElementById("navToggle"), nav = doc.getElementById("siteNav");
  if (toggle && nav) {
    var sync = function () {
      var open = nav.classList.contains("open");
      toggle.setAttribute("aria-expanded", open ? "true" : "false");
      toggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
    };
    if (!toggle.hasAttribute("aria-controls")) toggle.setAttribute("aria-controls", "siteNav");
    new MutationObserver(sync).observe(nav, { attributes: true, attributeFilter: ["class"] });
    sync();
    var close = function (focusToggle) { if (nav.classList.contains("open")) { nav.classList.remove("open"); if (focusToggle) toggle.focus(); } };
    doc.addEventListener("keydown", function (e) { if (e.key === "Escape") close(true); });
    nav.addEventListener("click", function (e) { if (e.target.closest("a")) close(false); });
    doc.addEventListener("click", function (e) { if (!nav.contains(e.target) && !toggle.contains(e.target)) close(false); });
  }

  /* 4. Map on tap: <div class="map-embed" data-map-src="https://..."><button class="map-load">...</button></div> */
  $$(".map-embed[data-map-src]").forEach(function (box) {
    var btn = box.querySelector(".map-load");
    if (!btn) return;
    btn.addEventListener("click", function () {
      var f = doc.createElement("iframe");
      f.src = box.getAttribute("data-map-src");
      f.title = box.getAttribute("data-map-title") || "Map";
      f.loading = "lazy"; f.referrerPolicy = "no-referrer-when-downgrade";
      box.replaceChild(f, btn);
      f.focus();
    });
  });

  /* 5. Video on tap: <button class="video-tap" data-video="a.webm,b.mp4" data-poster="x.png"> ... </button> */
  $$(".video-tap[data-video]").forEach(function (btn) {
    btn.addEventListener("click", function () {
      var v = doc.createElement("video");
      v.controls = true; v.playsInline = true; v.preload = "auto";
      if (btn.getAttribute("data-poster")) v.poster = btn.getAttribute("data-poster");
      if (btn.getAttribute("aria-label")) v.setAttribute("aria-label", btn.getAttribute("aria-label"));
      btn.getAttribute("data-video").split(",").forEach(function (src) {
        var s = doc.createElement("source"); s.src = src.trim();
        s.type = /\.webm(\?|$)/.test(s.src) ? "video/webm" : "video/mp4"; v.appendChild(s);
      });
      var wrap = doc.createElement("div");
      wrap.className = "video-tap"; wrap.style.setProperty("--ratio", getComputedStyle(btn).aspectRatio || "9 / 16");
      wrap.appendChild(v);
      btn.parentNode.replaceChild(wrap, btn);
      var p = v.play(); if (p && p.catch) p.catch(function () {});
    });
  });

  /* 6. Explainers: animate only while in view; Pause/Play button. */
  var figs = $$(".explainer");
  if (figs.length) {
    if (hasIO) {
      var eo = new IntersectionObserver(function (entries) {
        entries.forEach(function (e) { e.target.classList.toggle("is-in", e.isIntersecting); });
      }, { threshold: 0.25 });
      figs.forEach(function (f) { eo.observe(f); });
    } else figs.forEach(function (f) { f.classList.add("is-in"); });
    figs.forEach(function (f) {
      var b = f.querySelector(".explainer-toggle");
      if (!b) return;
      b.addEventListener("click", function () {
        var paused = f.classList.toggle("is-paused");
        b.setAttribute("aria-pressed", paused ? "true" : "false");
        b.textContent = paused ? "Play animation" : "Pause animation";
      });
    });
  }

  /* 7. Reels: nothing from Instagram loads until a visitor taps "Play here". Then the card is swapped for
        Instagram's own blockquote and embed.js is loaded once. Never under save-data (the link stays). */
  var IG_OK = /^https:\/\/www\.instagram\.com\/(reel|p)\/[A-Za-z0-9_-]+\/?$/;
  $$(".reel-card .reel-play").forEach(function (b) {
    var card = b.closest(".reel-card"), pl = b.getAttribute("data-permalink") || "";
    if (!card || !IG_OK.test(pl) || saveData) { b.hidden = true; return; }
    b.addEventListener("click", function () {
      var thumb = card.querySelector(".reel-thumb");
      var bq = doc.createElement("blockquote");
      bq.className = "instagram-media";
      bq.setAttribute("data-instgrm-permalink", pl + (pl.slice(-1) === "/" ? "" : "/") + "?utm_source=ig_embed");
      bq.setAttribute("data-instgrm-version", "14");
      bq.style.margin = "0 auto"; bq.style.maxWidth = "100%"; bq.style.minWidth = "0";
      var a = doc.createElement("a");
      a.href = pl; a.target = "_blank"; a.rel = "noopener"; a.textContent = "View this Reel on Instagram";
      bq.appendChild(a);
      if (thumb) { thumb.innerHTML = ""; thumb.className = "reel-embed"; thumb.removeAttribute("aria-hidden"); thumb.appendChild(bq); }
      b.hidden = true;
      if (window.instgrm && window.instgrm.Embeds) { window.instgrm.Embeds.process(); return; }
      if (doc.getElementById("ig-embed-js")) return;
      var s = doc.createElement("script");
      s.id = "ig-embed-js"; s.async = true; s.src = "https://www.instagram.com/embed.js";
      doc.body.appendChild(s);
    });
  });

  /* 8. Mobile bar and sticky book button step aside while a form is on screen or a field has focus. */
  var forms = $$("#book, #bookingForm, #generalContactForm");
  var isField = function (el) { return el && el.matches && el.matches("input:not([type=checkbox]):not([type=radio]):not([type=submit]):not([type=button]), select, textarea"); };
  doc.addEventListener("focusin", function (e) { if (isField(e.target)) body.classList.add("is-typing"); });
  doc.addEventListener("focusout", function (e) { if (isField(e.target) && !isField(e.relatedTarget)) body.classList.remove("is-typing"); });
  var formVisible = false;
  if (forms.length && hasIO) {
    var seen = new Set();
    var fo = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) { e.isIntersecting ? seen.add(e.target) : seen.delete(e.target); });
      formVisible = seen.size > 0;
      body.classList.toggle("is-booking-visible", formVisible);
    });
    forms.forEach(function (f) { fo.observe(f); });
  }
  // The sticky Book button also steps aside while the page's own Book / WhatsApp row is on screen.
  var ctaRows = $$(".article-body .cta-row"), ctaSeen = new Set();
  if (ctaRows.length && hasIO) {
    var co = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) { e.isIntersecting ? ctaSeen.add(e.target) : ctaSeen.delete(e.target); });
      body.classList.toggle("is-cta-visible", ctaSeen.size > 0);
    });
    ctaRows.forEach(function (r) { co.observe(r); });
  }
  var sticky = doc.querySelector(".sticky-book");
  // Phones hide the sticky button (the bar already has Book): the bar's Book takes its service-specific link.
  var barBook = doc.querySelector(".mobile-cta-bar .mobile-cta--book");
  if (sticky && barBook && sticky.getAttribute("href")) barBook.setAttribute("href", sticky.getAttribute("href"));
  function updateStickyBook(y) {
    if (!sticky) return;
    var max = doc.documentElement.scrollHeight - window.innerHeight;
    var show = max > 0 && y / max >= 0.4;
    if (show && sticky.hidden) { sticky.hidden = false; sticky.classList.add("is-away"); requestAnimationFrame(function () { sticky.classList.remove("is-away"); }); }
    else if (!show && !sticky.hidden) sticky.hidden = true;
  }
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();
})();
