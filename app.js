(function () {
  const STORAGE_KEY = "hermes_brief_lang";

  function resolveInitialLang() {
    const params = new URLSearchParams(window.location.search);
    const queryLang = params.get("lang");
    if (queryLang === "en" || queryLang === "ja") {
      return queryLang;
    }
    try {
      const saved = window.localStorage.getItem(STORAGE_KEY);
      if (saved === "en" || saved === "ja") {
        return saved;
      }
    } catch (_) {
      // Ignore storage errors in restricted contexts.
    }
    return "ja";
  }

  function applyLang(lang, persist) {
    const html = document.documentElement;
    html.setAttribute("data-lang", lang);
    html.setAttribute("lang", lang);

    const titleAttr = lang === "en" ? "data-title-en" : "data-title-ja";
    const nextTitle = html.getAttribute(titleAttr);
    if (nextTitle) {
      document.title = nextTitle;
    }

    document.querySelectorAll(".lang-btn[data-set-lang]").forEach(function (btn) {
      const isCurrent = btn.getAttribute("data-set-lang") === lang;
      btn.setAttribute("aria-pressed", isCurrent ? "true" : "false");
    });

    if (persist) {
      try {
        window.localStorage.setItem(STORAGE_KEY, lang);
      } catch (_) {
        // Ignore storage errors.
      }
    }
  }

  document.addEventListener("DOMContentLoaded", function () {
    const initial = resolveInitialLang();
    applyLang(initial, false);

    document.querySelectorAll(".lang-btn[data-set-lang]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        const lang = btn.getAttribute("data-set-lang");
        if (lang === "en" || lang === "ja") {
          applyLang(lang, true);
        }
      });
    });
  });
})();
