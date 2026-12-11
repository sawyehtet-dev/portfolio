# sawyehtet.com

Personal site of Saw Ye Htet: a small portfolio set in the style of darioamodei.com.

Live at [sawyehtet.com](https://sawyehtet.com), deployed on Netlify from `main`.

## What this is

A developer portfolio led by full-stack web applications and developer tooling, with earlier Unity VR work below. Fresh Singapore Polytechnic IT graduate.

| Route             | What you get                                                                  |
| ----------------- | ----------------------------------------------------------------------------- |
| `/`               | The index: a short bio, then lists of projects, experience, and contact links |
| `/projects/<id>`  | One page per project: title, demo video, how it was built, outcome, tools     |
| `/blog/<slug>`    | Optional markdown posts from `content/posts/` (listed on home once added)     |
| `/experience`     | Work experience, education, and skills                                        |
| `/contact`        | Email, social links, and the contact form                                     |
| `/privacy-policy` | Analytics, hosting, font loading, and contact data handling                   |

One design language throughout, after darioamodei.com's redesign: Merriweather in place of his private Anthropic Serif, a single 580px column of 18px text, slate ink on ivory paper (ivory on slate in dark mode, following the OS), and nothing else: no cards, and no shadow except a soft one under demo videos.

## Tech stack

- React 19 + TypeScript 6, built with Vite 8
- Vanilla CSS scoped under `.ed`; no CSS framework
- No form library: the contact form is plain React state over native HTML constraints, posting to Formspree
- Vitest + Testing Library; ESLint flat config + Prettier
- Netlify for hosting, GitHub Actions for CI

## Project structure

```text
portfolio/
├── src/
│   ├── main.tsx                # Progressive enhancement entry; lazy-loads React for /contact/ + SW
│   ├── client-app.tsx          # hydrateRoot / createRoot for /contact/ and dev
│   ├── App.tsx                 # ErrorBoundary + the page for the current path
│   ├── entry-server.tsx        # Build-time render of each page for the prerender
│   ├── site/                   # The portfolio site
│   │   ├── Site.tsx            # Layout and page switch
│   │   ├── enhance.ts          # Vanilla click-to-play for demo videos on static pages
│   │   ├── Nav.tsx             # Header wordmark
│   │   ├── routes.ts           # The page list, path matching, per-page meta & JSON-LD
│   │   ├── posts-markdown.ts   # Build-time markdown parser + Vite plugin
│   │   ├── pages/              # Home, Project, Post, Experience, Contact, PrivacyPolicy
│   │   ├── sections/           # Contact form, Footer
│   │   └── editorial.css       # The whole design system, scoped under .ed
│   ├── components/             # ErrorBoundary, LazyVideo, Icons
│   ├── config/                 # editorial-data.ts, profile.ts, posts.ts
│   └── tests/                  # Vitest suites
├── scripts/                    # Build-time generators (SSR prerender + sitemap, OG image, favicons, résumé)
├── assets-src/fonts/           # Local Newsreader bold font files used by favicon generation only
├── public/                     # Static assets, self-hosted fonts, media previews, resume PDF, sw.js
└── netlify.toml                # Headers, redirects, build config
```

## Development

```bash
npm install
npm run dev        # Vite dev server on :3000
```

`npm run build` prerenders every page into `dist/<path>/index.html` and writes `dist/sitemap.xml` from the same route list (`src/site/routes.ts`).

## Validation

```bash
npm run validate   # audit, lint, typecheck, tests
npm run build      # typecheck, production build, SSR prerender + sitemap
```

CI runs the same chain (plus build) on every push and PR to `main`.

## Deployment

Netlify builds with `npm run build` and publishes `dist/`. Routing in `netlify.toml`:

- `/work`, `/writing`, `/writing/*`, `/blog`, and `/blog/*` 301-redirect to `/`
- there is no SPA catch-all: unmatched paths serve the static `404.html` with a real 404 status

### Post-deploy checklist

1. Visit `/` and confirm the portfolio renders with no layout shifts.
2. Test OG preview at [opengraph.xyz](https://www.opengraph.xyz/).
3. Verify headers at [securityheaders.com](https://securityheaders.com/).
4. Run Lighthouse (Performance, Accessibility, Best Practices).
5. Submit the contact form with a real email to confirm Formspree delivery.

## Updating profile and projects

Portfolio content lives in two config files:

- **`src/config/profile.ts`**: name, role, email, résumé path, social links.
- **`src/config/editorial-data.ts`**: `PROJECTS`, `EXPERIENCE`, `EDUCATION`, `SKILLS`.

To add a project, append a `Project` object to the `PROJECTS` array in `editorial-data.ts`. After any content change run `npm run validate`.

## Design notes

The entire design system is `src/site/editorial.css`, scoped under `.ed` and self-contained: it declares its own tokens and `@font-face` rules for the self-hosted Merriweather variable fonts in `public/fonts/`, and depends on no CSS framework.

## Credits

The visual design follows [darioamodei.com](https://www.darioamodei.com) closely, and the site footer says so.

- **From darioamodei.com, taken from its live stylesheet:** the type scale (his exact sizes: Merriweather was the closest of 40 free serifs to his Anthropic Serif in letter width and height, with weights mapped so text looks as dark as his), the 580px text column that narrows to 80% and 95% of the window on tablets and phones, the ivory and slate colour values in light and dark, underlined ink links that fade to slate, medium-weight headings, and the home page as a bio followed by plain lists of links.
- **Built here:** all of the code (his site is not open source; nothing was copied from it), the per-project pages with click-to-play demo videos aligned to the text column, the experience, contact, blog, and privacy pages, the contact form, build-time prerendering of every page with its own title and social preview tags, the sitemap, and the dark-mode handling that avoids a flash on load.

## Security

- **Headers**: Netlify serves `X-Content-Type-Options: nosniff`, `X-Frame-Options: DENY`, two-year HSTS with preload, a deny-by-default `Permissions-Policy`, cross-origin isolation headers, and a strict Content Security Policy on every response.
- **CSP `style-src 'unsafe-inline'`**: required by React inline `style` props. An accepted trade-off.
- **Contact form**: an off-screen honeypot field (`_gotcha`) plus client-side validation on the trimmed values, backed by the native HTML constraints on each input. Submissions go through Formspree.
- **External links**: all `target="_blank"` links use `rel="noopener noreferrer"`.
- **Dependencies**: `npm run audit` (`scripts/audit-ci.mjs`) gates CI on high and critical advisories.

## OG image

The Open Graph preview image is generated by Puppeteer:

```bash
npm run generate:og    # outputs public/images/og-preview.png
```

The script palette-quantizes the screenshot to 256 colours itself (via ImageMagick, skipped with a note if it isn't installed), so there is no manual optimize step before committing.
