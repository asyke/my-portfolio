# asylbek.dev

Personal site for Asylbek Ibrakhimov, a full-stack software engineer in Chicago. The page presents selected public products, professional background, and contact links.

Live: [https://asylbek.dev](https://asylbek.dev) · Netlify: [https://asylbek.netlify.app](https://asylbek.netlify.app)

**Agent handoff:** see [`docs/HANDOFF.md`](docs/HANDOFF.md) on branch `feature/atlas-folio-redesign` for redesign status, design direction (Atlas Folio hybrid), and remaining tasks.

## Stack

- React 19
- Vite
- SCSS
- Netlify (static hosting, redirects, security headers)

## Architecture

Single-page site composed from section components. Copy, URLs, and stack labels live in [`src/content/site.js`](src/content/site.js). Screenshots live in `src/assets/work/`.

```
Header → Hero → Selected work → Background → Stack → Contact
```

Old routes (`/about`, `/projects`, `/contact`) redirect to `/` via [`public/_redirects`](public/_redirects).

## Local development

```bash
npm install
npm run dev
```

## Scripts

| Command | Purpose |
| --- | --- |
| `npm run dev` | Vite development server |
| `npm run build` | Production build to `dist/` |
| `npm run preview` | Preview the production build |
| `npm run lint` | ESLint |
| `npm test` | Content smoke tests |

## Production build

```bash
npm run build
npm run preview
```

Publish directory: `dist`.

## Deployment

Netlify builds with `npm run build` and publishes `dist`, configured in [`netlify.toml`](netlify.toml). Custom domain: `asylbek.dev` (and `www`).

## Content

Edit [`src/content/site.js`](src/content/site.js) for hero copy, product case notes, background, stack, and links. Replace WebP screenshots under `src/assets/work/` when product UIs change.

## Accessibility

- One `h1`, then section `h2`s and product `h3`s
- Skip link to Selected work
- Visible focus styles
- External links announce a new tab
- `prefers-reduced-motion` respected
- Sticky header offset via `scroll-padding-top`
