# Portfolio handoff — Atlas Folio redesign

- **Owner** Asylbek Ibrakhimov
- **Updated** November 29, 2026
- **Repository** https://github.com/asyke/my-portfolio
- **Branch** `feature/atlas-folio-redesign`
- **Prior Cursor handoff** `059d4a8f201526a97fa54ebf31e59503eb12a98f`
- **Production** https://asylbek.dev/

## Implementation status

The approved Atlas Folio and Signal Desk hybrid is implemented in the React app. The page opens with the two-line name and a compact PDFLines engineering cue, then presents Professional Experience, Selected Work, Technical Expertise, and Contact. It uses warm paper, forest green, self-hosted Fraunces and Sora, and monospace for technical labels. The mobile navigation sits below the wordmark in one row, and the desktop navigation is sticky.

Professional Experience leads with 6+ years in software engineering. Eidra (Web Developer, 2025–Present) and Genpact (Software Engineer, 2023–2025) are labeled Selected Recent Roles. The closing sentence acknowledges earlier frontend and web application work.

PDFLines is the flagship. The full-width HTML diagram shows the Express, Redis, and worker request path, with separate annotations for browser-side conversion, SSE progress, and Adobe Office export. Native expandable engineering notes cover idempotency, internationalization, and temporary files. The existing 1280 × 800 PDFLines image matches the live homepage design and was retained.

The Math ORT image was captured from the [English staging UI](https://math-ort-staging.netlify.app/?lang=en) and encoded as WebP at 1280 × 800. The [English production link](https://math-ort.netlify.app/?lang=en) returned HTTP 200 and rendered English headings, navigation, and page language in an isolated browser. The portfolio describes the current guest assessment and sample lessons, with the original platform features recorded in its engineering notes.

The WhatIsMyIPer image was captured at 1280 × 800 from the existing local production build of the product with documentation address `203.0.113.42` and empty request metadata. The resulting screenshot shows no personal IP, location, or network information.

## Source map and modified files

| Area | Paths |
| --- | --- |
| Page composition and design tokens | `src/App.jsx`, `src/index.css` |
| Navigation, introduction, experience | `src/components/Header.jsx`, `Header.scss`, `Hero.jsx`, `Hero.scss`, `Experience.jsx`, `Experience.scss` |
| Work and architecture | `src/components/Work.jsx`, `Work.scss`, `ArchitectureDiagram.jsx`, `ArchitectureDiagram.scss` |
| Expertise and contact | `src/components/Stack.jsx`, `Stack.scss`, `Close.jsx`, `Close.scss`. Removed `Background.jsx` and `Background.scss` after moving the copy and retaining the `#background` anchor. |
| Content and smoke tests | `src/content/siteData.js`, `src/content/site.test.js` |
| Product screenshots | `src/assets/work/math-ort.webp`, `src/assets/work/whatismyiper.webp` |
| Fonts and licenses | `src/assets/fonts/fraunces-latin.woff2`, `src/assets/fonts/sora-latin.woff2`, `public/font-licenses/fraunces-OFL.txt`, `public/font-licenses/sora-OFL.txt` |
| Metadata and social preview | `index.html`, `public/og.png`, `scripts/generate-og.mjs` |
| Documentation | `README.md`, `docs/HANDOFF.md` |

The approved visual references remain in `prototypes/concept-b-folio.html` and `prototypes/concept-c-signal.html`. Concept A remains in `prototypes/concept-a-precision.html`. Vite builds the React app to `dist/`.

## Verification

| Check | Result |
| --- | --- |
| `npm test` | 5 passed |
| `npm run lint` | Passed |
| `npm run build` | Passed on Node 22 |
| Chrome production build | Passed at 320, 375, 390, 768, 1024, 1440, and 1920px. Zero horizontal overflow or console errors. Verified targets at least 44px high, loaded fonts and screenshots, anchor navigation, and native keyboard controls for the skip link and engineering notes. |
| axe | Zero violations at 390px and 1440px with the PDFLines notes expanded |
| SEO and static assets | Canonical URL, social tags, and Person JSON-LD verified in the build. Preview served the updated OG image, robots.txt, sitemap.xml, and _redirects with HTTP 200. |
| Netlify config | Build settings, security headers, and redirects match the prior commit. Live read-only checks confirmed the headers, HTTP 301 for legacy paths, and canonical redirects from both alternate hosts. |

Lighthouse 12.6.1 against the local production build.

| Profile | Performance | Accessibility | Best practices | SEO | LCP | CLS |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| Desktop | 100 | 100 | 100 | 100 | 0.4 s | 0.008 |
| Mobile | 99 | 100 | 100 | 100 | 2.0 s | 0.015 |

Local review assets are in the ignored `atlas-review.local/` folder: four desktop and mobile page captures, the Experience crop, the expanded PDFLines crop, and both Lighthouse JSON reports.

## Development and owner review

Run `npm install`, `npm run dev`, `npm run lint`, `npm test`, `npm run build`, and `npm run preview`. Use `npm run og` to regenerate the 1200 × 630 social card. Set `CHROME_PATH` to the executable if needed.

Netlify site `asylbek` uses Node 22 with `npm run build` and publishes `dist`. The canonical domain is `asylbek.dev`, and Cloudflare DNS is DNS-only. Owner approval is required for a merge to `main`, production deployment, or DNS change.

The role titles, dates, and 6+ years claim use the owner’s supplied information. No additional employment facts are pending confirmation. The existing contact email is `asylbek.ibrahimov@gmail.com`. The large legacy favicon remains a known follow-up.

The screenshot replacement applies to this branch. The current production deployment and earlier Git commits predate the replacement.
