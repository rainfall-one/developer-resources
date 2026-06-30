/* =========================================================================
   Rainfall Developer Resources — shared navigation
   SINGLE SOURCE OF TRUTH for the site structure.
   To add a page: add an entry to SITE below and create the matching .html.
   To add a sub-section: add to that page's `sub` array (anchor must match an
   id="" in the page) — the left nav and scroll-spy update automatically.
   ========================================================================= */

const SITE = [
  { file: "index.html", num: "",  title: "Overview", sub: [] },

  { file: "start-here.html", num: "1", title: "Start Here", badge: "preview", sub: [
      { id: "what-is-rainfall", label: "1.1  What is Rainfall?" },
      { id: "who-its-for",      label: "1.2  Who This Is For" },
      { id: "ecosystem",        label: "1.3  Ecosystem Fit" },
      { id: "status-roadmap",   label: "1.4  Status & Roadmap" },
  ]},

  { file: "definitions.html", num: "2", title: "Definitions & Terminology", badge: "preview", sub: [
      { id: "control-plane", label: "2.1  The Control Plane" },
      { id: "coherence",     label: "2.2  AI Coherence & Components" },
      { id: "imprint",       label: "2.3  Imprint, Verification & Lineage" },
      { id: "federation",    label: "2.4  Federation" },
      { id: "glossary",      label: "2.5  Glossary" },
  ]},

  { file: "knowledge-wiki.html", num: "3", title: "Knowledge Wiki", badge: "preview", sub: [
      { id: "prerequisites",    label: "3.1  Prerequisites & Setup" },
      { id: "reflex-chain",     label: "3.2  Understanding the Reflex Chain" },
      { id: "first-agent",      label: "3.3  Your First Agent" },
      { id: "control-plane-api",label: "3.4  Working with the API" },
      { id: "patterns",         label: "3.5  Patterns & Best Practices" },
      { id: "byo-framework",    label: "3.6  Bring Your Own Framework" },
  ]},

  { file: "tools.html", num: "4", title: "Tools & Resources", badge: "preview", sub: [
      { id: "github",       label: "4.1  GitHub Repository" },
      { id: "local-build",  label: "4.2  Local Build & Install" },
      { id: "api-surface",  label: "4.3  API Surface (Estuary)" },
      { id: "mcp",          label: "4.4  MCP Server" },
      { id: "sdks",         label: "4.5  SDKs" },
      { id: "architecture", label: "4.6  Architecture Diagrams" },
      { id: "whitepaper",   label: "4.7  Whitepaper & Downloads" },
  ]},

  { file: "community.html", num: "5", title: "Community & Support", badge: "ga", sub: [
      { id: "telegram",     label: "5.1  Telegram & Community Chat" },
      { id: "github-issues",label: "5.2  GitHub Issues & Discussions" },
      { id: "contributing", label: "5.3  Contributing" },
  ]},

  { file: "company.html", num: "6", title: "Company Info", badge: "ga", sub: [
      { id: "team",         label: "6.1  Company & Team" },
      { id: "press",        label: "6.2  Press, Blog & Talks" },
      { id: "brand",        label: "6.3  Brand Assets" },
  ]},
];

const WHITEPAPER_URL = "https://onset.rainfall.one/demos/RCS-Whitepaper-Web/index.html";

/* ---- current page filename ---- */
function currentFile() {
  const p = location.pathname.split("/").pop();
  return (!p || p === "") ? "index.html" : p;
}

/* ---- build topbar ---- */
function renderTopbar() {
  return `
  <header class="topbar">
    <div style="display:flex;align-items:center;">
      <button class="nav-toggle" aria-label="Toggle navigation" onclick="document.body.classList.toggle('nav-open')">
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><line x1="3" y1="6" x2="21" y2="6"/><line x1="3" y1="12" x2="21" y2="12"/><line x1="3" y1="18" x2="21" y2="18"/></svg>
      </button>
      <a class="brand" href="index.html">
        <span class="logo">R</span>
        <span>Rainfall</span>
        <span class="sep">·</span>
        <span class="sub">Developers</span>
      </a>
    </div>
    <div class="topbar-actions">
      <a class="btn" href="https://www.rainfall.one" target="_blank" rel="noopener">Rainfall.one<span class="label-long"> ↗</span></a>
      <a class="btn" href="${WHITEPAPER_URL}" target="_blank" rel="noopener">Whitepaper<span class="label-long"> ↗</span></a>
      <a class="btn btn-primary" href="tools.html#github">Get the code</a>
    </div>
  </header>`;
}

/* ---- build sidebar ---- */
function renderSidebar() {
  const cur = currentFile();
  let html = `<nav class="sidebar" id="sidebar"><div class="sidebar-label">Documentation</div>`;
  for (const s of SITE) {
    const active = s.file === cur;
    const hasSub = s.sub && s.sub.length;
    html += `<div class="nav-group ${active && hasSub ? "open" : ""}">`;
    html += `<a class="nav-item ${active ? "active" : ""}" href="${s.file}">`;
    if (s.num) html += `<span class="num">${s.num}</span>`;
    html += `<span>${s.title}</span>`;
    html += `</a>`;
    if (hasSub) {
      html += `<div class="nav-sub">`;
      for (const sub of s.sub) {
        const href = active ? `#${sub.id}` : `${s.file}#${sub.id}`;
        html += `<a class="nav-sublink" data-anchor="${sub.id}" href="${href}">${sub.label}</a>`;
      }
      html += `</div>`;
    }
    html += `</div>`;
  }
  html += `</nav><div class="backdrop" onclick="document.body.classList.remove('nav-open')"></div>`;
  return html;
}

/* ---- scroll-spy for sub-links on the active page ---- */
function initScrollSpy() {
  const links = Array.from(document.querySelectorAll(".nav-sublink[href^='#']"));
  if (!links.length) return;
  const map = {};
  links.forEach(l => { const id = l.getAttribute("data-anchor"); const el = document.getElementById(id); if (el) map[id] = l; });
  const targets = Object.keys(map).map(id => document.getElementById(id));
  const obs = new IntersectionObserver((entries) => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        links.forEach(l => l.classList.remove("active"));
        const id = e.target.id;
        if (map[id]) map[id].classList.add("active");
      }
    });
  }, { rootMargin: "-80px 0px -70% 0px", threshold: 0 });
  targets.forEach(t => obs.observe(t));
}

/* ---- close mobile nav on sub-link click ---- */
function initNavClose() {
  document.querySelectorAll(".sidebar a").forEach(a => {
    a.addEventListener("click", () => {
      if (window.innerWidth <= 820 && a.getAttribute("href").startsWith("#")) {
        document.body.classList.remove("nav-open");
      }
    });
  });
}

/* ---- mount ---- */
document.addEventListener("DOMContentLoaded", () => {
  document.body.insertAdjacentHTML("afterbegin", renderTopbar() + renderSidebar());
  initScrollSpy();
  initNavClose();
});
