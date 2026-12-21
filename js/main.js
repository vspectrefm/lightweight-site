/* I Lost My Soul to a Lightweight — companion site behaviour.
 * Plain JS, no dependencies. Reads window.LW_CONFIG and window.LW_ART. */
(function () {
  "use strict";

  var CONFIG = window.LW_CONFIG || {};
  var ART = window.LW_ART || { characters: [] };
  var reduceMotion = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  function el(tag, attrs, children) {
    var node = document.createElement(tag);
    if (attrs) {
      Object.keys(attrs).forEach(function (k) {
        if (k === "class") node.className = attrs[k];
        else if (k === "text") node.textContent = attrs[k];
        else node.setAttribute(k, attrs[k]);
      });
    }
    (children || []).forEach(function (c) { if (c) node.appendChild(c); });
    return node;
  }

  /* ---------- Art with intentional placeholders ---------- */
  // A figure keeps its aspect ratio whether or not the file exists,
  // so dropping art in later never shifts the layout.
  function watchImage(figure, img) {
    function missing() { figure.classList.add("is-missing"); figure.classList.remove("is-loaded"); }
    function loaded() { figure.classList.remove("is-missing"); figure.classList.add("is-loaded"); }
    img.addEventListener("error", missing);
    img.addEventListener("load", loaded);
    if (img.complete && img.getAttribute("src")) {
      if (img.naturalWidth > 0) loaded(); else missing();
    }
  }

  function artFigure(src, alt, label, opts) {
    opts = opts || {};
    var img = el("img", { alt: alt, width: "1600", height: "900", decoding: "async" });
    if (opts.lazy) img.setAttribute("loading", "lazy");
    var ph = el("div", { class: "ph", "aria-hidden": "true" }, [
      el("span", { class: "ph__label", text: label }),
      el("code", { class: "ph__path", text: src })
    ]);
    var fig = el("figure", { class: "art " + (opts.cls || "") }, [img, ph]);
    watchImage(fig, img);
    if (!opts.deferSrc) img.src = src; else img.dataset.src = src;
    return { fig: fig, img: img };
  }

  /* ---------- Play links ---------- */
  function validPlayUrl(u) {
    if (typeof u !== "string" || !u.trim()) return null;
    try {
      var url = new URL(u.trim());
      return url.protocol === "https:" ? url.href : null;
    } catch (e) { return null; }
  }

  function renderPlay() {
    var url = validPlayUrl(CONFIG.playUrl);
    document.querySelectorAll("[data-play]").forEach(function (slot) {
      slot.textContent = "";
      if (url) {
        var a = el("a", { class: "btn-play", href: url, target: "_blank", rel: "noopener" }, [
          el("span", { class: "btn-play__glass", "aria-hidden": "true" }),
          el("span", { text: "Play on OoC" }),
          el("span", { class: "visually-hidden", text: " (opens in a new tab)" })
        ]);
        slot.appendChild(a);
      } else {
        slot.appendChild(el("p", { class: "tab-soon" }, [
          el("span", { class: "tab-soon__dot", "aria-hidden": "true" }),
          el("span", { text: "Tab opens soon — play link coming." })
        ]));
      }
    });
  }

  /* ---------- Hero ---------- */
  function renderHero() {
    var fig = document.querySelector('[data-art="hero"]');
    if (!fig || !ART.hero) return;
    var img = fig.querySelector("img");
    watchImage(fig, img);
    if (img.getAttribute("src") !== ART.hero.src) img.src = ART.hero.src;
    img.alt = ART.hero.alt;
    fig.querySelector(".ph__path").textContent = ART.hero.src;
  }

  /* ---------- Cast ---------- */
  function catchTheirEye(ch) {
    // Talking still loads only when opened: no emotion library preload.
    var art = artFigure(ch.talking, ch.talkingAlt, ch.key + " · talking still", { cls: "art--talk", deferSrc: true });
    var details = el("details", { class: "eye" }, [
      el("summary", {}, [el("span", { text: "Catch " + shortName(ch) + "’s eye" })]),
      el("div", { class: "eye__body" }, [art.fig, el("p", { class: "speech", text: ch.line })])
    ]);
    details.addEventListener("toggle", function () {
      if (details.open && art.img.dataset.src) {
        art.img.src = art.img.dataset.src;
        delete art.img.dataset.src;
      }
    });
    return details;
  }

  function shortName(ch) {
    var m = ch.name.match(/“([^”]+)”/);
    return m ? m[1] : ch.name.split(" ")[0];
  }

  function shimmyPanel(ch) {
    var S = ART.shimmy;
    var art = artFigure(S.still, S.stillAlt, "ABBY · talking still", { cls: "art--talk art--shimmy" });
    var btn = el("button", { type: "button", class: "btn-shimmy", "aria-pressed": "false", hidden: "" }, [
      el("span", { class: "btn-shimmy__icon", "aria-hidden": "true" }),
      el("span", { class: "btn-shimmy__label", text: "Show Abby’s shimmy" })
    ]);
    var status = el("p", { class: "visually-hidden", "aria-live": "polite" });
    var panel = el("div", { class: "shimmy" }, [
      art.fig,
      el("div", { class: "shimmy__side" }, [el("p", { class: "speech", text: ch.line }), btn, status])
    ]);

    // Find a playable loop: SLOW webp first, then the GIF fallback.
    // If neither exists the button stays hidden and the still stays put.
    var animSrc = null;
    probe(S.webp, function (ok) {
      if (ok) { ready(S.webp); return; }
      probe(S.gif, function (ok2) { if (ok2) ready(S.gif); });
    });
    function ready(src) { animSrc = src; btn.hidden = false; }

    var playing = false;
    btn.addEventListener("click", function () {
      if (!animSrc) return;
      playing = !playing;
      var label = btn.querySelector(".btn-shimmy__label");
      if (playing) {
        // Same 16:9 figure, so nothing around it moves.
        art.fig.classList.remove("is-missing");
        art.img.src = animSrc;
        art.img.alt = S.alt;
        label.textContent = "Stop shimmy";
        status.textContent = "Abby’s shimmy is playing.";
      } else {
        art.img.src = S.still;
        art.img.alt = S.stillAlt;
        label.textContent = "Show Abby’s shimmy";
        status.textContent = "Shimmy stopped.";
      }
      btn.setAttribute("aria-pressed", String(playing));
      art.fig.classList.toggle("is-dancing", playing);
    });
    return panel;
  }

  function probe(src, cb) {
    var i = new Image();
    i.onload = function () { cb(i.naturalWidth > 0); };
    i.onerror = function () { cb(false); };
    i.src = src;
  }

  function leadCard(ch) {
    var art = artFigure(ch.entrance, ch.entranceAlt, ch.key + " · first appearance", { cls: "art--entrance", lazy: true });
    var text = el("div", { class: "lead__text" }, [
      el("p", { class: "lead__title", text: ch.title }),
      el("h3", { class: "lead__name", text: ch.name }),
      el("p", { class: "lead__bio", text: ch.bio })
    ]);
    var card = el("article", { class: "lead lead--" + ch.key.toLowerCase(), id: "cast-" + ch.key.toLowerCase() }, [
      el("div", { class: "lead__art" }, [art.fig]),
      text
    ]);
    if (ch.key === "ABBY" && ART.shimmy) text.appendChild(shimmyPanel(ch));
    else text.appendChild(catchTheirEye(ch));
    return card;
  }

  function frameCard(ch) {
    var art = artFigure(ch.entrance, ch.entranceAlt, ch.key + " · first appearance", { cls: "art--entrance", lazy: true });
    return el("article", { class: "frame", id: "cast-" + ch.key.toLowerCase() }, [
      el("div", { class: "frame__pic" }, [art.fig]),
      el("div", { class: "plaque" }, [
        el("h4", { class: "plaque__name", text: ch.name }),
        el("p", { class: "plaque__title", text: ch.title })
      ]),
      el("p", { class: "frame__bio", text: ch.bio }),
      catchTheirEye(ch)
    ]);
  }

  function renderCast() {
    var groups = {
      lead: document.querySelector('[data-group="lead"]'),
      regular: document.querySelector('[data-group="regular"]'),
      arrival: document.querySelector('[data-group="arrival"]')
    };
    ART.characters.forEach(function (ch) {
      var host = groups[ch.group];
      if (!host) return;
      host.appendChild(ch.group === "lead" ? leadCard(ch) : frameCard(ch));
    });
  }

  /* ---------- Receipt clock ---------- */
  function startClock() {
    var t = document.querySelector("[data-clock]");
    if (!t) return;
    function tick() {
      var d = new Date();
      t.textContent = d.toLocaleTimeString([], { hour: "numeric", minute: "2-digit" });
      t.setAttribute("datetime", d.toISOString());
    }
    tick();
    setInterval(tick, 30000);
  }

  /* ---------- Decorative reveals (skipped for reduced motion) ---------- */
  function reveals() {
    var targets = document.querySelectorAll(".receipt, .drink, .lead, .frame, .last__quote, .menu__card");
    if (reduceMotion || !("IntersectionObserver" in window)) {
      targets.forEach(function (t) { t.classList.add("is-in"); });
      return;
    }
    document.documentElement.classList.add("motion-ok");
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) { e.target.classList.add("is-in"); io.unobserve(e.target); }
      });
    }, { rootMargin: "0px 0px -10% 0px", threshold: 0.15 });
    targets.forEach(function (t) { io.observe(t); });
  }

  // Drinks pick up their glass colour as a soft glow under the pointer.
  function drinkGlow() {
    document.querySelectorAll(".drink").forEach(function (d) {
      d.style.setProperty("--glow", d.dataset.glow || "#8fe04f");
      d.addEventListener("pointermove", function (e) {
        var r = d.getBoundingClientRect();
        d.style.setProperty("--gx", ((e.clientX - r.left) / r.width * 100) + "%");
        d.style.setProperty("--gy", ((e.clientY - r.top) / r.height * 100) + "%");
      });
    });
  }

  function init() {
    renderPlay();
    renderHero();
    renderCast();
    startClock();
    drinkGlow();
    reveals();
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init);
  else init();

  // Exposed for tests / console poking.
  window.LW_SITE = { validPlayUrl: validPlayUrl, renderPlay: renderPlay };
})();
