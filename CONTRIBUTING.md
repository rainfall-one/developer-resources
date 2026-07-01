# Contributing — Developer Resources site

How to make a content edit and get it reviewed. No command line required — this
uses **GitHub Desktop** + the browser.

## Page map (what to edit)

| Section | File |
| --- | --- |
| Overview / home | `index.html` |
| 1. Start Here | `start-here.html` |
| 2. Definitions & Terminology | `definitions.html` |
| 3. Knowledge Wiki (incl. Reflex Chain) | `knowledge-wiki.html` |
| 4. Tools & Resources | `tools.html` |
| 5. Community & Support | `community.html` |
| 6. Company Info | `company.html` |
| Left navigation (all pages) | `assets/nav.js` |
| Styling / colors / fonts | `assets/styles.css` |

Content lives in plain `<section class="section-block" id="...">` blocks inside
each page — edit the text directly.

## Editing rules

- **Navigation is centralized.** If you add, remove, or rename a section, update
  the `SITE` array in `assets/nav.js` — that's the single source of truth for the
  left nav, active states, and scroll-spy. Don't hand-edit nav markup per page.
- **Status badges** communicate readiness — keep them honest:
  `<span class="badge ga|preview|planned">Label</span>`.
- **Assets** (PDFs, images) go in `assets/` and are linked with relative paths.
- **Restyle** via the design tokens at the top of `assets/styles.css` (`:root`).

## The workflow (GitHub Desktop + browser)

### 1. File an issue (optional but encouraged)
On GitHub → **Issues → New issue → Content change** → fill the template → submit.
Note the issue number (e.g. `#12`).

### 2. Start a branch
In GitHub Desktop: **Current Branch → New Branch**. Name it for the change, e.g.
`content/update-tools-cli` or `fix/tools-pdf-link`. (Always branch off `main`.)
When prompted, choose **"Bring my changes to <branch>"**.

### 3. Make the edit
Edit the file(s) from the page map above in your editor. Save.

### 4. Commit
In GitHub Desktop the changes appear under **Changes**. Write a clear summary
(e.g. "Update MCP Server status to Preview") → **Commit to <branch>**.

### 5. Push the branch
Click **Publish branch** (first push) or **Push origin**.

### 6. Open the pull request
In GitHub Desktop click **Create Pull Request** (opens the browser) → the PR
template loads → fill it in, add `Closes #12` to link the issue → **Create pull
request**.

### 7. Review & merge
A reviewer approves → **Merge** on GitHub. The live site
(`https://developers.rainfall.one`) rebuilds automatically within ~1 minute.
Delete the branch when prompted.

## Quick local preview

Double-click `index.html` to open the site in your browser (no server needed), or
run `python3 -m http.server 8000` in this folder and visit `http://localhost:8000`.
