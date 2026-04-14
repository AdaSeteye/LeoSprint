(function () {
  var nav = document.getElementById("nav");
  var menuToggle = document.getElementById("menuToggle");
  var navBackdrop = document.getElementById("navBackdrop");
  var yearEl = document.getElementById("year");

  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }

  function setMenuOpen(open) {
    if (!nav || !menuToggle) return;
    nav.classList.toggle("is-open", open);
    menuToggle.setAttribute("aria-expanded", open ? "true" : "false");
    menuToggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
    document.body.style.overflow = open ? "hidden" : "";
    if (navBackdrop) {
      if (open) {
        navBackdrop.removeAttribute("hidden");
        requestAnimationFrame(function () {
          navBackdrop.classList.add("is-visible");
        });
      } else {
        navBackdrop.classList.remove("is-visible");
        navBackdrop.setAttribute("hidden", "");
      }
    }
  }

  if (menuToggle && nav) {
    menuToggle.addEventListener("click", function () {
      setMenuOpen(!nav.classList.contains("is-open"));
    });

    if (navBackdrop) {
      navBackdrop.addEventListener("click", function () {
        setMenuOpen(false);
      });
    }

    nav.querySelectorAll("a").forEach(function (link) {
      link.addEventListener("click", function () {
        setMenuOpen(false);
      });
    });

  }

  var prefersReduced =
    window.matchMedia &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  if (!prefersReduced) {
    var reveals = document.querySelectorAll(".reveal");
    var observer = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { rootMargin: "0px 0px -6% 0px", threshold: 0.06 }
    );

    reveals.forEach(function (el) {
      observer.observe(el);
    });

    function animateCount(el) {
      var raw = el.getAttribute("data-count");
      if (raw == null) return;
      var target = parseInt(raw, 10);
      if (isNaN(target)) return;
      var start = performance.now();
      var duration = 1600;
      function frame(now) {
        var t = Math.min(1, (now - start) / duration);
        var eased = 1 - Math.pow(1 - t, 3);
        el.textContent = String(Math.round(target * eased));
        if (t < 1) requestAnimationFrame(frame);
      }
      requestAnimationFrame(frame);
    }

    var counted = document.querySelectorAll(".stat-value[data-count]");
    if (counted.length) {
      var statObserver = new IntersectionObserver(
        function (entries) {
          entries.forEach(function (entry) {
            if (!entry.isIntersecting) return;
            var wrap = entry.target.closest(".stats-strip") || entry.target;
            wrap.querySelectorAll(".stat-value[data-count]").forEach(function (el) {
              if (el.dataset.animated) return;
              el.dataset.animated = "1";
              animateCount(el);
            });
            statObserver.unobserve(entry.target);
          });
        },
        { threshold: 0.35 }
      );
      var strip = document.querySelector(".stats-strip");
      if (strip) statObserver.observe(strip);
    }
  } else {
    document.querySelectorAll(".reveal").forEach(function (el) {
      el.classList.add("is-visible");
    });
    document.querySelectorAll(".stat-value[data-count]").forEach(function (el) {
      el.textContent = el.getAttribute("data-count") || "0";
    });
  }
})();
