(() => {
  const STORAGE_KEY = "ironbell_legal_lang";
  const SUPPORTED = ["it", "en"];

  function detectInitialLang() {
    const params = new URLSearchParams(window.location.search);
    const queryLang = (params.get("lang") || "").toLowerCase();
    if (SUPPORTED.includes(queryLang)) return queryLang;

    try {
      const saved = (localStorage.getItem(STORAGE_KEY) || "").toLowerCase();
      if (SUPPORTED.includes(saved)) return saved;
    } catch {
      // Ignore storage restrictions
    }

    const browserLang = (navigator.language || "en").toLowerCase();
    return browserLang.startsWith("it") ? "it" : "en";
  }

  function applyLang(lang, updateUrl) {
    const safeLang = SUPPORTED.includes(lang) ? lang : "en";
    document.documentElement.lang = safeLang;
    document.documentElement.setAttribute("data-active-lang", safeLang);

    const titleAttr = document.body.getAttribute(`data-title-${safeLang}`);
    if (titleAttr) {
      document.title = titleAttr;
    }

    document.querySelectorAll(".lang-switch button[data-set-lang]").forEach((btn) => {
      const isCurrent = btn.getAttribute("data-set-lang") === safeLang;
      btn.setAttribute("aria-pressed", String(isCurrent));
    });

    try {
      localStorage.setItem(STORAGE_KEY, safeLang);
    } catch {
      // Ignore storage restrictions
    }

    if (updateUrl) {
      const url = new URL(window.location.href);
      url.searchParams.set("lang", safeLang);
      window.history.replaceState({}, "", url.toString());
    }
  }

  document.addEventListener("DOMContentLoaded", () => {
    const initial = detectInitialLang();
    applyLang(initial, false);

    document.querySelectorAll(".lang-switch button[data-set-lang]").forEach((btn) => {
      btn.addEventListener("click", () => {
        applyLang(btn.getAttribute("data-set-lang"), true);
      });
    });
  });
})();
