// Menu, "On this page" highlight, copy buttons and open/close all files.
(function () {
  const btn = document.getElementById("menu-btn"), menu = document.getElementById("mobile-menu");
  if (btn) btn.addEventListener("click", () => btn.setAttribute("aria-expanded", String(!menu.classList.toggle("hidden"))));

  // Copy: the raw text is kept in the nearest <template>
  document.querySelectorAll("[data-copy]").forEach((b) => b.addEventListener("click", async () => {
    let el = b.parentElement;
    while (el && !el.querySelector("template")) el = el.parentElement;
    const text = el ? el.querySelector("template").innerHTML
      .replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/&quot;/g, '"').replace(/&#x27;/g, "'").replace(/&amp;/g, "&") : "";
    try { await navigator.clipboard.writeText(text); b.textContent = "Copied"; } catch { b.textContent = "Copy failed"; }
    setTimeout(() => (b.textContent = "Copy"), 1500);
  }));

  // Code page: open a file when its link is followed
  const openHash = () => {
    const d = location.hash && document.getElementById(location.hash.slice(1));
    if (d && d.tagName === "DETAILS") { d.open = true; d.scrollIntoView(); }
  };
  window.addEventListener("hashchange", openHash);
  openHash();
  const all = (open) => document.querySelectorAll("details.file-card").forEach((d) => (d.open = open));
  const oa = document.getElementById("open-all"), ca = document.getElementById("close-all");
  if (oa) oa.addEventListener("click", () => all(true));
  if (ca) ca.addEventListener("click", () => all(false));

  // "On this page" highlight
  const links = [...document.querySelectorAll("[data-toc] .toc-link")];
  if (links.length && "IntersectionObserver" in window) {
    const byId = new Map(links.map((a) => [a.getAttribute("href").slice(1), a]));
    const obs = new IntersectionObserver((entries) => entries.forEach((en) => {
      if (!en.isIntersecting) return;
      links.forEach((a) => a.classList.remove("is-active"));
      const a = byId.get(en.target.id);
      if (a) { a.classList.add("is-active"); a.scrollIntoView({ block: "nearest" }); }
    }), { rootMargin: "-20% 0px -70% 0px" });
    byId.forEach((_, id) => { const s = document.getElementById(id); if (s) obs.observe(s); });
  }
})();
