(function () {
  var reduced =
    window.matchMedia &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* —— Preloader —— */
  var preloader = document.getElementById("preloader");
  function finishPreload() {
    document.body.classList.remove("is-preloading");
    if (preloader) preloader.classList.add("is-done");
  }
  if (reduced) {
    finishPreload();
  } else {
    window.addEventListener("load", function () {
      window.setTimeout(finishPreload, 520);
    });
  }

  /* —— Marquee duplicate for seamless loop —— */
  var marqueeTrack = document.getElementById("marqueeTrack");
  if (marqueeTrack && !reduced) {
    marqueeTrack.innerHTML += marqueeTrack.innerHTML;
  }

  /* —— Mega menus —— */
  var megaWraps = document.querySelectorAll("[data-mega]");
  var mqDesktop = window.matchMedia("(min-width: 1025px)");
  var openMega = null;

  function setMegaPanelAria(wrap, open) {
    var panel = wrap.querySelector(".nav-mega-panel");
    var btn = wrap.querySelector(".nav-mega-trigger");
    if (panel) panel.setAttribute("aria-hidden", open ? "false" : "true");
    if (btn) btn.setAttribute("aria-expanded", open ? "true" : "false");
  }

  function closeMega(wrap) {
    if (!wrap) return;
    wrap.classList.remove("is-open");
    setMegaPanelAria(wrap, false);
    if (openMega === wrap) openMega = null;
  }

  function closeAllMega() {
    megaWraps.forEach(function (w) {
      closeMega(w);
    });
  }

  function openMegaWrap(wrap) {
    closeAllMega();
    wrap.classList.add("is-open");
    setMegaPanelAria(wrap, true);
    openMega = wrap;
  }

  function toggleMega(wrap) {
    if (wrap.classList.contains("is-open")) closeMega(wrap);
    else openMegaWrap(wrap);
  }

  megaWraps.forEach(function (wrap) {
    setMegaPanelAria(wrap, false);

    var btn = wrap.querySelector(".nav-mega-trigger");
    if (!btn) return;

    wrap.addEventListener("mouseenter", function () {
      if (mqDesktop.matches) openMegaWrap(wrap);
    });
    wrap.addEventListener("mouseleave", function () {
      if (mqDesktop.matches) closeMega(wrap);
    });

    btn.addEventListener("click", function (e) {
      e.preventDefault();
      if (!mqDesktop.matches) toggleMega(wrap);
    });
  });

  document.addEventListener("click", function (e) {
    if (!mqDesktop.matches && openMega) {
      var t = e.target;
      if (!openMega.contains(t)) closeAllMega();
    }
  });

  mqDesktop.addEventListener("change", function () {
    closeAllMega();
  });

  /* —— Accordion —— */
  var acc = document.getElementById("faqAccordion");
  if (acc) {
    acc.querySelectorAll(".accordion-item").forEach(function (item) {
      var trig = item.querySelector(".accordion-trigger");
      if (!trig) return;
      trig.addEventListener("click", function () {
        var open = item.classList.contains("is-open");
        acc.querySelectorAll(".accordion-item").forEach(function (other) {
          other.classList.remove("is-open");
          var b = other.querySelector(".accordion-trigger");
          if (b) b.setAttribute("aria-expanded", "false");
        });
        if (!open) {
          item.classList.add("is-open");
          trig.setAttribute("aria-expanded", "true");
        }
      });
    });
  }

  /* —— Tabs —— */
  var tabRoot = document.querySelector("[data-tabs]");
  if (tabRoot) {
    var tabs = tabRoot.querySelectorAll('[role="tab"]');
    var panels = tabRoot.querySelectorAll('[role="tabpanel"]');

    function activateTab(tab) {
      var id = tab.getAttribute("aria-controls");
      tabs.forEach(function (t) {
        var sel = t === tab;
        t.setAttribute("aria-selected", sel ? "true" : "false");
        t.tabIndex = sel ? 0 : -1;
      });
      panels.forEach(function (p) {
        var match = p.id === id;
        p.classList.toggle("is-active", match);
        if (match) p.removeAttribute("hidden");
        else p.setAttribute("hidden", "");
      });
    }

    tabs.forEach(function (tab) {
      tab.addEventListener("click", function () {
        activateTab(tab);
      });
      tab.addEventListener("keydown", function (e) {
        var keys = ["ArrowRight", "ArrowLeft", "Home", "End"];
        if (keys.indexOf(e.key) === -1) return;
        e.preventDefault();
        var list = Array.prototype.slice.call(tabs);
        var i = list.indexOf(tab);
        var next = i;
        if (e.key === "ArrowRight") next = (i + 1) % list.length;
        if (e.key === "ArrowLeft") next = (i - 1 + list.length) % list.length;
        if (e.key === "Home") next = 0;
        if (e.key === "End") next = list.length - 1;
        list[next].focus();
        activateTab(list[next]);
      });
    });
  }

  /* —— Horizontal rail —— */
  var rail = document.getElementById("deliveryRail");
  if (rail) {
    var prevBtn = document.querySelector("[data-rail-prev]");
    var nextBtn = document.querySelector("[data-rail-next]");
    var step = function (dir) {
      rail.scrollBy({ left: dir * Math.min(360, rail.clientWidth * 0.85), behavior: "smooth" });
    };
    if (prevBtn) prevBtn.addEventListener("click", function () { step(-1); });
    if (nextBtn) nextBtn.addEventListener("click", function () { step(1); });

    var down = false;
    var startX = 0;
    var startScroll = 0;
    rail.addEventListener("mousedown", function (e) {
      down = true;
      rail.classList.add("is-dragging");
      startX = e.clientX;
      startScroll = rail.scrollLeft;
    });
    window.addEventListener("mouseup", function () {
      if (!down) return;
      down = false;
      rail.classList.remove("is-dragging");
    });
    rail.addEventListener("mousemove", function (e) {
      if (!down) return;
      e.preventDefault();
      rail.scrollLeft = startScroll - (e.clientX - startX) * 1.2;
    });
  }

  /* —— Newsletter stub —— */
  var form = document.getElementById("newsletterForm");
  if (form) {
    form.addEventListener("submit", function (e) {
      e.preventDefault();
    });
  }

  /* —— Hero demo toggle —— */
  var demoBtn = document.getElementById("heroDemoBtn");
  var heroStack = document.querySelector(".hero-stack");
  if (demoBtn && heroStack) {
    demoBtn.addEventListener("click", function () {
      heroStack.classList.toggle("is-demo-alt");
    });
  }
})();
