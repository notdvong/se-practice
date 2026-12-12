/* Menu (FR-06), theme (FR-05), back to top (FR-06) and reveal animations. */
(function () {
  "use strict";
  var root = document.documentElement;

  // theme switch, remembered in localStorage
  var themeBtn = document.querySelector(".theme-btn");
  if (themeBtn) {
    // aria-pressed="true" means the dark theme is on, so screen readers announce the current state
    var syncPressed = function () { themeBtn.setAttribute("aria-pressed", String(root.getAttribute("data-theme") === "dark")); };
    syncPressed();
    themeBtn.addEventListener("click", function () {
      var next = root.getAttribute("data-theme") === "dark" ? "light" : "dark";
      root.setAttribute("data-theme", next);
      syncPressed();
      try { localStorage.setItem("theme", next); } catch (e) { /* storage blocked: works for this page only */ }
    });
  }

  // menu button on small screens
  var menuBtn = document.querySelector(".menu-btn");
  var nav = document.getElementById("site-nav");
  if (menuBtn && nav) {
    menuBtn.addEventListener("click", function () {
      var open = menuBtn.getAttribute("aria-expanded") === "true";
      menuBtn.setAttribute("aria-expanded", String(!open));
      nav.classList.toggle("open", !open);
    });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && nav.classList.contains("open")) {
        nav.classList.remove("open");
        menuBtn.setAttribute("aria-expanded", "false");
        menuBtn.focus();
      }
    });
  }

  // back to top button
  var topBtn = document.querySelector(".to-top");
  if (topBtn) {
    var onScroll = function () { topBtn.hidden = window.scrollY < 400; };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    topBtn.addEventListener("click", function () {
      var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      window.scrollTo({ top: 0, behavior: reduce ? "auto" : "smooth" });
      var main = document.getElementById("main");
      if (main) { main.setAttribute("tabindex", "-1"); main.focus({ preventScroll: true }); }
    });
  }

  // reveal on scroll, skipped when the visitor prefers reduced motion
  var items = document.querySelectorAll(".reveal");
  var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (reduce || !("IntersectionObserver" in window)) {
    items.forEach(function (el) { el.classList.add("visible"); });
  } else {
    root.classList.add("anim");
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) { en.target.classList.add("visible"); io.unobserve(en.target); }
      });
    }, { threshold: 0.12 });
    items.forEach(function (el) { io.observe(el); });
  }
})();
