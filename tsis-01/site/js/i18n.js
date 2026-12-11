/* Language switching (FR-01). Texts come from lang/en.js, ru.js, kk.js (window.I18N).
   Order of choice: ?lang= in the address, then the saved choice, then English. */
(function () {
  "use strict";
  var SUPPORTED = ["kk", "ru", "en"];
  var DEFAULT = "en";

  function pickLanguage() {
    var fromUrl = new URLSearchParams(window.location.search).get("lang");
    if (SUPPORTED.indexOf(fromUrl) !== -1) return fromUrl;
    var saved = null;
    try { saved = localStorage.getItem("lang"); } catch (e) { /* storage blocked */ }
    return SUPPORTED.indexOf(saved) !== -1 ? saved : DEFAULT;
  }

  var lang = pickLanguage();
  try { localStorage.setItem("lang", lang); } catch (e) { /* storage blocked */ }
  var texts = (window.I18N && window.I18N[lang]) || {};
  var fallback = (window.I18N && window.I18N[DEFAULT]) || {};

  function t(key) {
    if (Object.prototype.hasOwnProperty.call(texts, key)) return texts[key];
    if (Object.prototype.hasOwnProperty.call(fallback, key)) return fallback[key];
    return null;
  }

  function apply() {
    document.documentElement.setAttribute("lang", lang);
    // textContent only: no text is ever inserted as HTML (NFR-05)
    document.querySelectorAll("[data-i18n]").forEach(function (el) {
      var v = t(el.getAttribute("data-i18n"));
      if (v !== null) el.textContent = v;
    });
    document.querySelectorAll("[data-i18n-aria]").forEach(function (el) {
      var v = t(el.getAttribute("data-i18n-aria"));
      if (v !== null) el.setAttribute("aria-label", v);
    });
    document.querySelectorAll("[data-i18n-alt]").forEach(function (el) {
      var v = t(el.getAttribute("data-i18n-alt"));
      if (v !== null) el.setAttribute("alt", v);
    });
    document.querySelectorAll("[data-i18n-content]").forEach(function (el) {
      var v = t(el.getAttribute("data-i18n-content"));
      if (v !== null) el.setAttribute("content", v);
    });
    // the switch keeps the visitor on the same page: only ?lang changes
    document.querySelectorAll(".lang-switch a[data-lang]").forEach(function (a) {
      var code = a.getAttribute("data-lang");
      var url = new URL(window.location.href);
      url.searchParams.set("lang", code);
      a.setAttribute("href", url.pathname + url.search + url.hash);
      if (code === lang) a.setAttribute("aria-current", "true"); else a.removeAttribute("aria-current");
    });
    // internal links carry the language on to the next page
    document.querySelectorAll("a[href]").forEach(function (a) {
      var href = a.getAttribute("href");
      if (!href || a.closest(".lang-switch") || /^(https?:|mailto:|#)/i.test(href)) return;
      var url = new URL(href, window.location.href);
      if (url.origin !== window.location.origin) return;
      url.searchParams.set("lang", lang);
      a.setAttribute("href", url.pathname + url.search + url.hash);
    });
  }

  window.I18n = { lang: lang, t: t };
  apply();
})();
