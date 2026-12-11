/* Contact form (FR-03) and problem report (FR-04): validate, then open the visitor's mail app.
   Nothing is sent to a server and nothing is stored. Visitor text is never inserted as HTML.
   The rules of both forms are in one table, FORMS; one function validates any form. */
(function () {
  "use strict";
  var TO = "emailmetestacc0@gmail.com";
  var EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
  var t = function (k) { return (window.I18n && window.I18n.t(k)) || k; };

  // Rule kinds. Each returns null when the value is fine, otherwise the key of the error text.
  var RULES = {
    text: function (v, r) {
      v = v.trim();
      if (v === "") return "err.required";
      return v.length >= r.min && v.length <= r.max ? null : r.error;
    },
    email: function (v, r) {
      v = v.trim();
      if (v === "") return "err.required";
      return EMAIL_RE.test(v) ? null : r.error;
    },
    choice: function (v) { return v ? null : "err.choose"; }
  };

  // Every field of every form, in the order the visitor sees them.
  var FORMS = {
    "message-form": {
      fields: {
        name:    { rule: "text",  min: 2,  max: 80,   error: "err.name" },
        email:   { rule: "email",                     error: "err.email" },
        message: { rule: "text",  min: 10, max: 1000, error: "err.message" }
      },
      mail: function (v) {
        return {
          subject: t("form.messageSubject") + ": " + v.name,
          body: v.message + "\n\n" + v.name + " <" + v.email + ">"
        };
      }
    },
    "problem-form": {
      fields: {
        page:        { rule: "choice" },
        kind:        { rule: "choice" },
        description: { rule: "text", min: 10, max: 1000, error: "err.description" }
      },
      mail: function (v) {
        return {
          // Kept in English on purpose (FR-04): every report gets the same subject, so I can filter them in my inbox.
          subject: "Problem report",
          body: "Page: " + v.page + "\nKind: " + v.kind + "\nLanguage: " + (window.I18n ? window.I18n.lang : "") +
                "\n\n" + v.description
        };
      }
    }
  };

  function showError(form, input, key) {
    form.querySelector("#" + input.id + "-err").textContent = key ? t(key) : "";
    if (key) input.setAttribute("aria-invalid", "true"); else input.removeAttribute("aria-invalid");
  }

  // Validates every field (so every error is shown at once); returns the trimmed values, or null.
  function validate(form, spec) {
    var values = {}, ok = true, firstBad = null;
    Object.keys(spec.fields).forEach(function (name) {
      var rule = spec.fields[name], input = form.elements[name];
      var error = RULES[rule.rule](input.value, rule);
      showError(form, input, error);
      if (error) { ok = false; firstBad = firstBad || input; }
      values[name] = input.value.trim();
    });
    if (firstBad) firstBad.focus();
    return ok ? values : null;
  }

  Object.keys(FORMS).forEach(function (id) {
    var form = document.getElementById(id);
    if (!form) return;
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var values = validate(form, FORMS[id]);
      if (!values) return;
      var m = FORMS[id].mail(values);
      form.querySelector(".status").textContent = t("form.opening");
      window.location.href = "mailto:" + TO + "?subject=" + encodeURIComponent(m.subject) + "&body=" + encodeURIComponent(m.body);
    });
  });
})();
