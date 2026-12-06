(() => {
  const supportedPaths = new Set(["/", "/news", "/newest", "/ask", "/show", "/best", "/item"]);
  if (!supportedPaths.has(window.location.pathname)) return;

  const root = document.documentElement;
  root.classList.add("mhn-loading");
  root.dataset.mhnTheme = "system";
  globalThis.chrome?.storage?.local.get({ theme: "system" }, ({ theme }) => {
    if (["system", "light", "dark"].includes(theme)) root.dataset.mhnTheme = theme;
  });

  document.addEventListener("DOMContentLoaded", () => {
    // Chrome may inject the document_end script after this event.
    if (root.classList.contains("mhn-loading")) {
      setTimeout(() => root.classList.remove("mhn-loading"), 3000);
    }
  }, { once: true });
})();
