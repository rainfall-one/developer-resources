# Rainfall Developer Resources — site

Static site (HTML/CSS/JS, no build step). Open `index.html` in a browser, or
host the folder on any static host (Netlify, Vercel, GitHub Pages, S3).

## Structure

```
Developer Site/
├── index.html            Overview / home
├── start-here.html       1. Start Here (1.1–1.4)
├── definitions.html      2. Definitions & Terminology (2.1–2.5)
├── knowledge-wiki.html   3. Knowledge Wiki (3.1–3.6, incl. Reflex Chain)
├── tools.html            4. Tools & Resources (4.1–4.8)
├── community.html        5. Community & Support (5.1–5.4)
├── company.html          6. Company Info (6.1–6.3)
└── assets/
    ├── styles.css        All styling. Edit design tokens at the top (:root).
    ├── nav.js            SINGLE source of truth for the left nav.
    └── RCS_Whitepaper_260623.pdf   Whitepaper PDF (linked from Tools 4.7)
```

## How to edit (common tasks)

- **Change copy:** edit the relevant `.html` file directly. Content sits in
  plain `<section class="section-block" id="...">` blocks.
- **Add a page or sub-section:** add an entry to `SITE` in `assets/nav.js`
  (and create the page / add an `id="..."` section). The left nav, active
  states, and scroll-spy update automatically.
- **Restyle:** edit the color/spacing tokens in `:root` at the top of
  `assets/styles.css` — they cascade across every page.
- **Status badges:** `<span class="badge ga|preview|planned">…</span>`.

## What's still needed from engineering (drop-in checklist)

These are the gaps flagged on the live pages (look for the 📝 callouts):

**Tools & Resources**
- [ ] Public **GitHub repo URL** + confirmed directory layout
- [ ] **Local build & install** commands (clone → build → run a local engine → run example)
- [ ] **API surface (Estuary):** base URL, auth scheme, versioning, OpenAPI/proto link, wiki URL
- [ ] **MCP server:** endpoint/launch command, exposed tools + schemas, sample client config
- [ ] **CLI (Spout):** install method, command list + flags, example sessions
- [ ] **SDKs:** package names, install commands, per-language quickstart snippets
- [ ] **Architecture diagrams:** final SVG/PNG exports (system, positioning, federation)

**Knowledge Wiki**
- [ ] Prerequisites: runtime versions, canonical install command, credential steps, verify command
- [ ] "Your First Agent": the canonical hello-world CApp with copy-paste code + expected output
- [ ] Control Plane API guide: protocols, auth, 3–5 core operations

**Community**
- [ ] Permanent Discord invite + channel list + response-time expectation
- [ ] GitHub Issues / Discussions URLs (when repo is public)
- [ ] Office-hours schedule + calendar link; support email(s)

**Company**
- [ ] Blog URL + running press/talks list
- [ ] Brand assets: logo/wordmark/favicon files, color hex codes, typography

## Notes

- Status badges and content reflect the Notion outline + the RCS Whitepaper
  (June 23, 2026) and Exec Summary (June 21, 2026). Whitepaper wins on technical
  specifics.
- Diagrams are inline SVG (not the Notion screenshots, whose URLs expire), so
  they render anywhere and stay editable.

## Deploying / previewing

This is a plain static site — no build step. Any static host works.

**GitHub Pages (used for engineering review):**
1. Push to the repo (default branch `main`).
2. Repo → **Settings → Pages** → Source: **Deploy from a branch** → `main` / `(root)` → **Save**.
3. After a minute the preview is live at `https://<org>.github.io/<repo>/`.

A `.nojekyll` file is kept in the root as a safeguard: GitHub Pages runs Jekyll
by default, which ignores files/folders that start with `_`. All assets now live
in `assets/` (no leading underscore), so links work either way.

> Private repos need a GitHub Team/Enterprise (or Pro) plan to use Pages. If the
> repo is private and Pages isn't available, reviewers can clone and open
> `index.html` directly.
