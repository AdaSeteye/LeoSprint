(function () {
  var bar = document.getElementById("scrollProgress");
  var header = document.getElementById("siteHeader");

  function onScroll() {
    var doc = document.documentElement;
    var scrollTop = doc.scrollTop || document.body.scrollTop;
    var max = doc.scrollHeight - doc.clientHeight;
    var p = max > 0 ? scrollTop / max : 0;
    if (bar) bar.style.width = Math.min(100, Math.max(0, p * 100)) + "%";
    if (header) header.classList.toggle("is-scrolled", scrollTop > 32);
  }

  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  var nav = document.getElementById("nav");
  if (!nav) return;

  var sectionIds = [
    "hero",
    "bento",
    "stats",
    "rail",
    "services",
    "tabs-dept",
    "approach",
    "timeline",
    "stack",
    "pricing",
    "faq",
    "insights",
    "contact",
  ];

  var sections = sectionIds
    .map(function (id) {
      return document.getElementById(id);
    })
    .filter(Boolean);

  var links = Array.prototype.slice.call(
    nav.querySelectorAll('a[href^="#"]')
  );

  function clearActive() {
    links.forEach(function (a) {
      a.classList.remove("is-active");
    });
  }

  if (sections.length && links.length) {
    var observer = new IntersectionObserver(
      function (entries) {
        var visible = entries
          .filter(function (e) {
            return e.isIntersecting;
          })
          .sort(function (a, b) {
            return b.intersectionRatio - a.intersectionRatio;
          })[0];
        if (!visible) return;
        var id = visible.target.id;
        clearActive();
        links.forEach(function (a) {
          if (a.getAttribute("href") === "#" + id) a.classList.add("is-active");
        });
      },
      { rootMargin: "-42% 0px -42% 0px", threshold: [0, 0.15, 0.35] }
    );

    sections.forEach(function (sec) {
      observer.observe(sec);
    });
  }
})();
