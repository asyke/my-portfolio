# Portfolio handoff — Atlas Folio redesign

**For:** OpenAI Codex (or any successor agent)  
**Owner:** Asylbek Ibrakhimov  
**Date:** 2026-11-30  
**Repository:** https://github.com/asyke/my-portfolio  
**Branch:** `feature/atlas-folio-redesign`  
**Production (unchanged):** https://asylbek.dev/ · Netlify site `asylbek` · https://asylbek.netlify.app → redirects to canonical

---

## 1. Project overview

One-page personal portfolio for a full-stack software engineer in Chicago. Stack: **React 19 + Vite + SCSS**, hosted on **Netlify**, custom domain **asylbek.dev** (Cloudflare DNS, DNS-only / grey cloud for Netlify TLS).

Live production on `main` already includes:

- Product-led page (PDFLines flagship, WhatIsMyIPer, Math ORT)
- Verified architecture copy (from product repos)
- SEO (canonical, OG/Twitter, JSON-LD, robots.txt, sitemap.xml, og.png)
- Security headers + canonical redirects in `public/_redirects` / `netlify.toml`
- Content smoke tests, accessibility basics, Lighthouse 100s on last production verify

This branch continues that work and prepares a **visual redesign**.

---

## 2. Current branch and implementation status

| Item | Status |
| --- | --- |
| Production `main` | Deployed; **do not merge/deploy this branch until owner approves** |
| `feature/atlas-folio-redesign` | Active handoff branch |
| Recent Experience (Eidra + Genpact) | **Implemented** in React (still on current paper visual system) |
| Design exploration (Concepts A/B/C) | **Complete** — static HTML prototypes in `prototypes/` |
| Final design direction | **Chosen** — Concept B Atlas Folio **+** selected Concept C engineering elements |
| Full Atlas Folio React redesign | **Not started** — prototypes only |
| Career “6+ years” framing | **Required; not yet in code** |
| Math ORT English screenshot + `?lang=en` link | **Required; not yet in code** |
| WhatIsMyIPer IP anonymization in screenshot | **Required; not yet in assets** |

Honest summary: content/experience work and design direction are ready; **the chosen visual system has not been applied to the React app yet**.

---

## 3. Final design direction

**Primary:** Concept B — **Atlas Folio**  
**Hybrid additions from Concept C — Signal Desk:**

- Split/structured product-path panel (or equivalent) for PDFLines architecture signal
- Mono/technical labels for engineering metadata where they reinforce clarity
- Clean bordered case-study framing for flagship (without turning the whole page into a “console UI”)

**Do not** implement Concept A (dark lime) as the base theme.

### Prototype references (do not ship as production pages)

- `prototypes/concept-a-precision.html` — rejected as base (keep for contrast)
- `prototypes/concept-b-folio.html` — **primary visual reference**
- `prototypes/concept-c-signal.html` — **engineering-panel / case-study cues only**

Review screenshots (local Desktop, not in repo):  
`OneDrive/Desktop/Portfolio Design Review/` — full/fold desktop+mobile + comparison PNGs.

### Atlas Folio visual cues (from Concept B)

- Warm paper ground; deep ink; forest-green accent (not purple, not terracotta cliché)
- **Fraunces** (display) + **Sora** (body) — or equivalent licensed/Google pair matching the prototype
- Brand-first hero: large name typography
- Numbered sections, hairline rules, typography + separators (no decorative cards)
- PDFLines as oversized flagship with offset media frame
- Quiet pair for WhatIsMyIPer + Math ORT below
- Subtle motion only (2–3 intentional interactions max); respect `prefers-reduced-motion`

### Hybrid cues (from Concept C)

- Optional “live product path” style panel for PDFLines (verified stack only)
- Mono labels for technical facts / dates
- Strong flagship case framing; avoid fake terminals and badge spam

---

## 4. Important design and content decisions

1. **Premium editorial over template SaaS.** Avoid glassmorphism, excess gradients, fake terminals, pill-badge clouds.
2. **PDFLines is the flagship** engineering demonstration (UI ↔ jobs ↔ SSE ↔ Redis ↔ Adobe ↔ cleanup).
3. **Only Eidra and Genpact** appear as employers. These are **selected recent roles**, not a full résumé. Copy must say so explicitly.
4. **Communicate 6+ years** of software engineering experience in hero and/or experience intro — without inventing titles, metrics, or earlier employers.
5. **No confidential clients, internal project names, or employer-sensitive details.**
6. **Verified architecture only** — do not invent stack claims. PDFLines / WhatIsMyIPer claims were verified against local repos earlier (`pdflines-fullstack-sse`, `ip-address`). WhatIsMyIPer production is **Cloudflare Workers** (not Pages).
7. **Keep email** `asylbek.ibrahimov@gmail.com` until owner confirms `hello@asylbek.dev`.
8. **Do not change Cloudflare DNS** without approval.
9. **Do not merge to `main` or deploy** without explicit owner approval.

---

## 5. Completed changes (this branch / prior production)

### On `main` (already production)

- Single product-led page rebuild
- Verified PDFLines architecture + diagram component
- WhatIsMyIPer Workers wording
- SEO, OG image, robots, sitemap, security headers, canonical redirects
- README, smoke tests, Netlify config

### On this branch (to be committed with this handoff)

- **Recent Experience** section after hero (`Experience.jsx` / `.scss`)
- Nav link **Experience**
- Background shortened to independent-product ownership (avoids duplicating employer copy)
- Content + tests for two roles only
- Three design prototypes under `prototypes/`
- This document: `docs/HANDOFF.md`

---

## 6. Partially completed / not started

| Work | Notes |
| --- | --- |
| Atlas Folio hybrid React redesign | Direction chosen; React still uses prior paper styles (`src/index.css`, section SCSS) |
| Experience intro / career framing | Roles exist; missing “6+ years” and “selected recent roles, not full history” wording |
| Math ORT English product link | Still `https://math-ort.netlify.app/` — should become `https://math-ort.netlify.app/?lang=en` |
| Math ORT English screenshot | Still Kyrgyz-leaning asset at `src/assets/work/math-ort.webp` — replace from staging English UI |
| WhatIsMyIPer screenshot IP | Current webp may show a real IP — anonymize before production |
| Optional dark mode | Only if it improves Atlas Folio; not required |

---

## 7. Remaining tasks (priority order)

1. **Implement Atlas Folio hybrid redesign** in the React app (tokens, typography, hero, nav, spacing, section styling) using Concept B + selected C cues. Preserve all verified copy unless adjusting for framing requirements below.
2. **Add career framing:** communicate **6+ years** of software engineering experience; label Experience as **selected recent roles** (Eidra, Genpact only), not complete employment history.
3. **Update Math ORT:**
   - Public link → `https://math-ort.netlify.app/?lang=en`
   - New screenshot from English UI at `https://math-ort-staging.netlify.app/` → compress to WebP in `src/assets/work/math-ort.webp`
4. **Anonymize IP** in `src/assets/work/whatismyiper.webp` (blur/replace visible address).
5. Refresh product screenshots if UIs drifted; keep alt text accurate.
6. Re-run lint, tests, build; visual QA at 1440 and 390; keyboard check for engineering notes (`details`/`summary`).
7. Lighthouse on preview; fix regressions without sacrificing a11y.
8. Owner review → then commit message polish if needed → **only then** PR / merge / Netlify production deploy (owner approval).

---

## 8. Source map and architecture

```
Header → Hero → Experience → Work (PDFLines flagship + others) → Background → Stack → Close (Contact)
```

| Path | Role |
| --- | --- |
| `src/content/siteData.js` | Canonical copy, roles, products, stack |
| `src/content/site.js` | Maps image keys → imported WebPs |
| `src/content/site.test.js` | Smoke tests |
| `src/App.jsx` | Section composition |
| `src/components/Header.*` | Sticky nav + skip link |
| `src/components/Hero.*` | Above-the-fold |
| `src/components/Experience.*` | Eidra + Genpact |
| `src/components/Work.*` | Products + engineering notes |
| `src/components/ArchitectureDiagram.*` | PDFLines path diagram |
| `src/components/Background.*` | Independent product ownership |
| `src/components/Stack.*` | Tooling groups |
| `src/components/Close.*` | Contact |
| `src/components/ExternalLink.jsx` | New-tab links |
| `src/assets/work/*.webp` | Product screenshots |
| `src/index.css` | Design tokens (to be redesigned) |
| `index.html` | SEO / fonts / JSON-LD |
| `public/_redirects` | SPA + canonical host redirects |
| `netlify.toml` | Build + security/cache headers |
| `prototypes/*.html` | Design references only |

Legacy multi-page remnants may still exist under `src/pages/` / old components — **not used** by current `App.jsx`. Prefer not to revive them.

---

## 9. Known concerns

- `public/favicon.ico` is very large (~941 KB) — compress later.
- GitLab profile URL may 403 for anonymous crawlers (redirect to sign-in); link still valid for humans.
- Unauthenticated Math ORT / staging access may need cookies or public staging — capture English screenshot carefully.
- Do not commit `dist/`, `.netlify/`, `node_modules/`, Lighthouse JSON, Desktop review folder, or local absolute machine paths into content.
- Old routes `/about`, `/projects`, `/contact` redirect to `/`.

---

## 10. Verification snapshot (at handoff)

| Check | Result |
| --- | --- |
| `npm run lint` | Pass |
| `npm test` | Pass (5 tests) |
| `npm run build` | Pass |
| Last production Lighthouse (`asylbek.dev`) | Perf / A11y / BP / SEO **100** (pre-redesign) |
| Redesign Lighthouse | Not yet run (redesign not implemented) |

---

## 11. Local development

```bash
npm install
npm run dev
npm run lint
npm test
npm run build
npm run preview
```

Prototype preview (static):

```bash
npx serve . -l 4175
# /prototypes/concept-b-folio.html
# /prototypes/concept-c-signal.html
```

---

## 12. Deployment configuration

- Netlify site: **asylbek** (`b81262ec-799e-4f1e-9bfd-16fce1c0b99b`)
- Build: `npm run build` → publish `dist`
- Node 22 in `netlify.toml`
- Primary domain: `https://asylbek.dev/`
- `www` and `asylbek.netlify.app` → 301 to canonical
- Cloudflare DNS: **do not modify** without approval

GitHub: connect/PR against `main` when owner requests. **Do not merge or production-deploy from Codex without approval.**

---

## 13. Decisions requiring owner approval

- Merge to `main` / Netlify production deploy
- Cloudflare DNS changes
- Switching contact email to `hello@asylbek.dev`
- Publishing earlier employers or client names
- Optional dark mode
- Any invented metrics, titles, or unverified architecture claims

---

## 14. Hard requirements checklist (Codex)

- [ ] Preserve premium editorial Atlas Folio look
- [ ] Communicate **6+ years** software engineering experience
- [ ] Show **only Eidra and Genpact**; state they are **selected recent** roles
- [ ] Keep PDFLines flagship + verified architecture
- [ ] Anonymize IP in WhatIsMyIPer screenshot
- [ ] Math ORT screenshot from English staging; public link `https://math-ort.netlify.app/?lang=en`
- [ ] Preserve SEO, a11y, security headers, performance posture
- [ ] No confidential employment/client details
- [ ] No merge / deploy / DNS without approval

---

## 15. Suggested first Codex steps

1. Read this file and `prototypes/concept-b-folio.html` + `concept-c-signal.html`.
2. Redesign tokens + Hero/Header/Experience/Work styles toward Atlas Folio hybrid.
3. Update `siteData.js` for career framing + Math ORT URL; refresh assets.
4. Keep tests green; extend tests for new framing/URL assertions.
5. Stop at preview + report for owner approval before PR.
