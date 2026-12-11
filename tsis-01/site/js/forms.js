/* Contact form (FR-03) and problem report (FR-04): validate, then open the visitor's mail app.
   Nothing is sent to a server and nothing is stored. Visitor text is never inserted as HTML. */
(function () {
  "use strict";
  var TO = "emailmetestacc0@gmail.com";
  var EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
  var t = function (k) { return (window.I18n && window.I18n.t(k)) || k; };

  function setError(form, name, key) {
    var input = form.elements[name];
    var box = form.querySelector("#" + input.id + "-err");
    box.textContent = key ? t(key) : "";
    if (key) input.setAttribute("aria-invalid", "true"); else input.removeAttribute("aria-invalid");
    return !key;
  }
  function len(v, min, max) { v = v.trim(); return v.length >= min && v.length <= max; }
  function openMail(subject, body, form) {
    form.querySelector(".status").textContent = t("form.opening");
    window.location.href = "mailto:" + TO + "?subject=" + encodeURIComponent(subject) + "&body=" + encodeURIComponent(body);
  }
  function firstInvalid(form) {
    var el = form.querySelector("[aria-invalid='true']");
    if (el) el.focus();
  }

  var msg = document.getElementById("message-form");
  if (msg) {
    msg.addEventListener("submit", function (e) {
      e.preventDefault();
      var f = msg.elements;
      var ok = [
        setError(msg, "name", f.name.value.trim() === "" ? "err.required" : (len(f.name.value, 2, 80) ? null : "err.name")),
        setError(msg, "email", f.email.value.trim() === "" ? "err.required" : (EMAIL_RE.test(f.email.value.trim()) ? null : "err.email")),
        setError(msg, "message", f.message.value.trim() === "" ? "err.required" : (len(f.message.value, 10, 1000) ? null : "err.message"))
      ].every(Boolean);
      if (!ok) { firstInvalid(msg); return; }
      openMail(t("form.messageSubject") + ": " + f.name.value.trim(),
        f.message.value.trim() + "\n\n" + f.name.value.trim() + " <" + f.email.value.trim() + ">", msg);
    });
  }

  var prob = document.getElementById("problem-form");
  if (prob) {
    prob.addEventListener("submit", function (e) {
      e.preventDefault();
      var f = prob.elements;
      var ok = [
        setError(prob, "page", f.page.value ? null : "err.choose"),
        setError(prob, "kind", f.kind.value ? null : "err.choose"),
        setError(prob, "description", f.description.value.trim() === "" ? "err.required" : (len(f.description.value, 10, 1000) ? null : "err.description"))
      ].every(Boolean);
      if (!ok) { firstInvalid(prob); return; }
      openMail("Problem report",
        "Page: " + f.page.value + "\nKind: " + f.kind.value + "\nLanguage: " + (window.I18n ? window.I18n.lang : "") +
        "\n\n" + f.description.value.trim(), prob);
    });
  }
})();
