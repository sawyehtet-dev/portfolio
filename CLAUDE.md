# CLAUDE.md - Repository Guide

> Quick-reference for any AI assistant or new contributor working on this codebase.

## Current architecture (read first)

This is a **small multi-page portfolio** set after darioamodei.com's redesign, taken from its live stylesheet: one 580px column, ivory paper (`#f5f4ee`) and slate ink (`#141413`), links underlined in ink that fade to light slate on hover, medium-weight headings, and meta lines in light slate. His Anthropic Serif is Anthropic's own font (copyright Anthropic, no licence), so never copy it; Merriweather stands in. Of 40 free serifs measured against his, it has the closest letter width, x-height and cap height, so every size in `editorial.css` is his size (18px body on 32.4px lines, 1.62rem name, 55.8px page titles, 2.7rem on phones). Merriweather's weights run lighter than his, so the `--weight-*` tokens map his 400 / 500 / 600 to 360 / 580 / 700 (330 / 520 / 670 in dark mode, his 370 / 470 / 570). No cards, pills or nav bar: whitespace separates, and the only shadow is a soft one under demo videos. Light and dark follow the visitor's OS setting in CSS alone, with no switch and no script, as on his site. Everything lives in `src/site/`.

- **Home (`/`)** is his index: a two-paragraph first-person bio about who I am (it does not name the projects: the lists do), then plain bulleted lists where every bullet is a link:
  Projects (full-stack and tooling), Earlier VR work, Blog, and Experience and contact (the `/experience` page, the résumé PDF, email, GitHub, LinkedIn, `/contact`). One idea is said once on a page, not again in the bio, a list and a subtitle.
- **`/projects/<id>`** is one page per project, set like his essays: big title, italic
  subtitle, meta line, then the project's links: his dark button for the thing itself (`Open the live app`, `Add to Chrome`, `View on GitHub`) and a quiet grey link for the LinkedIn write-up (`secondary: true` in the data); a project with no public link shows none. Then the demo video as a figure aligned with the text column (soft shadow, no outline, no caption), a first paragraph (`summary`) that adds to the subtitle instead of repeating it, How I built it / Outcome (start Outcome with a result, not a restated link), a quiet "Built with ..." line, and Previous project / Next project / All projects at the foot. Prev/next stop at the ends of the list: the first project has no Previous link, the last no Next. Project pages are two screens long, so they carry no Contents list.
- **`/blog/<slug>`** is one page per blog post, set like a project page (title, optional italic subtitle, date as the meta line, prose). Each post is a markdown file in `content/posts/`. Home lists posts under a "Blog" heading between Earlier VR work and Experience and contact; the heading is hidden while there are no posts. There is no `/blog/` index page: home is the index.
- **`/experience`** is work, education and skills in one column, in the same first-person voice as the rest of the site: each place is a name, one grey line (role, dates), then prose (`about`); each skill group is a name and one grey line. No résumé bullets, no grid. **`/contact`** is one line with the email address (and a Copy button), then the form; socials live on home only. No page says "available for roles": I work at AETHER now.
- The header is a top bar with the name (links to `/`; the h1 on home only), relative on desktop and sticky on mobile/tablet <= 991px like darioamodei.com. There is no Contents list: his sits beside 10,000-word essays, and no page here is longer than about two screens. It was removed in December 2026 (it is in git history if a long post ever needs it). The home footer carries only the design credit (no Privacy policy link, like darioamodei.com); other pages carry a centered Privacy policy footer, except the privacy page itself, where it would only link to itself.
- No client router: every page is its own prerendered HTML file and links are full page loads.
- Legacy routes (`/work`, `/writing`, `/writing/*`, `/blog`, `/blog/*`) 301-redirect to `/` at the CDN. The `/blog/*` rule is not forced, so a real post file at `/blog/<slug>/` wins over it; never add `force = true` there.
- Unmatched paths get the static `404.html` (real 404 status), not a client-rendered page.

Styles live in `src/site/editorial.css` (scoped under `.ed`, self-contained: it declares
its own CSS custom-property tokens and `@font-face` rules for the self-hosted
Merriweather variable fonts in `public/fonts/`). Portfolio content comes from
`src/config/editorial-data.ts` + `src/config/profile.ts`.

## Positioning (content rule - do not drift)

This site positions Saw Ye Htet as a **Software Engineer focused on full-stack web development and developer tooling**. Unity/XR is real experience but secondary: it always appears below the full-stack work, never ahead of it (home lists it as "Earlier VR work"; `kind: 'vr'` projects sort after `kind: 'software'`).

- **Primary positioning:** Software Engineer (full-stack)
- **Core Narrative:** Full-stack software engineer based in Singapore building web applications end to end (React and TypeScript front ends, Node.js and Express APIs, MongoDB) and developer tooling, with test suites guarding the flows that matter. The Unity VR internship and VR projects are earlier experience.
- **Target Roles:** Software Engineer, Full-Stack / Backend / Web / Java Developer. Unity / XR roles are a secondary fit, not a headline.
- **Background:** Fresh graduate with one year of technical engineering experience at SP CEMS (Methanol Bunkering VR research). Singapore Polytechnic IT Diploma, 2026. S-Pass eligible.
- **Typography Rule:** Never use em dashes (`—`) anywhere in code, markdown, comments, or documentation. Use standard hyphens (`-`), en dashes (`–`), colons (`:`), or pipes (`|`).
- The OG image (`scripts/generate-og.mjs`) bakes this positioning too, set like a page head on the site (bold name, italic subtitle, slate meta line, ivory paper, Merriweather): keep it in sync and regenerate with `npm run generate:og` when the headline/role copy changes.

## Stack & Key Dependencies

| Layer     | Technology                                 | Version | Notes                                                                                                    |
| --------- | ------------------------------------------ | ------- | -------------------------------------------------------------------------------------------------------- |
| Framework | React                                      | 19      | StrictMode enabled                                                                                       |
| Language  | TypeScript                                 | 6       | Strict, `noEmit`, bundler module resolution                                                              |
| Bundler   | Vite                                       | 8       | Dev on `:3000`, builds to `dist/`                                                                        |
| Styling   | Vanilla CSS                                | -       | `src/site/editorial.css`, scoped under `.ed`. No Tailwind, no CSS-in-JS                                  |
| Routing   | None - static pages                        | -       | `src/site/routes.ts` maps the path once on load; links are full page loads. 301s and 404 live in Netlify |
| Forms     | None - plain React state                   | -       | The `/contact` form validates in ~20 lines against HTML constraints. No heavy third-party libraries      |
| Fonts     | Merriweather variable serif (self-hosted)  | -       | Latin WOFF2 files in `public/fonts/`; `@font-face` in `editorial.css`, preload in `index.html`           |
| Testing   | Vitest + Testing Library + jsdom           | 5 / 16  | `vmForks` pool, globals enabled                                                                          |
| Linting   | ESLint flat config + Prettier              | 10 / 3  | 4-space indent, single quotes, trailing comma es5                                                        |
| Analytics | Plausible                                  | -       | Script tag in index.html, domain `sawyehtet.com`                                                         |
| Deploy    | Netlify                                    | -       | Build: `npm run build`, publish: `dist/`; 301s, no SPA catch-all; SSR prerender + sitemap at build       |
| PWA       | Service worker (`public/sw.js`) + manifest | -       | Per-build cache version (`__BUILD_HASH__`); registered in `main.tsx` (prod) / unregistered (dev)         |

## Entry Point & Routing

```
index.html                       <- Vite HTML entry, loads /src/main.tsx
  └─ src/main.tsx                <- runs enhance.ts on static pages; dynamically loads client-app.tsx (React) on /contact/ & dev
       └─ src/App.tsx            <- ErrorBoundary + Site(matchRoute(location.pathname))
            └─ Site              <- src/site/Site.tsx: Nav + the page + Footer

Pages (each prerendered to dist/<path>/index.html):
  /                    HomePage
  /projects/<id>       ProjectPage   (one per PROJECTS entry)
  /blog/<slug>         PostPage      (one per markdown file in content/posts/)
  /experience          ExperiencePage
  /contact             ContactPage

Everything else is CDN-level (netlify.toml):
  /work, /writing, /writing/*, /blog, /blog/*  -> 301 -> /
  anything else                                -> 404.html (static, no JS)
```

`ROUTE_PATHS` in `src/site/routes.ts` is the single list of pages: the prerender bakes exactly it and the sitemap lists exactly it. Every path ends in a slash (`/projects/tokey/`): Netlify 301s the bare form, so links, canonicals and the sitemap all use the slash form, guarded by `front-door.test.tsx`. Adding a page means adding it there and to `matchRoute`. The dev server serves `index.html` for every path, so `Site` also has a small not-found page that production never reaches.

## Project Layout

```
src/
  main.tsx               <- lightweight progressive-enhancement entry; lazy-loads React for /contact/ and dev, registers SW
  client-app.tsx         <- hydrateRoot / createRoot + axe in dev
  App.tsx                <- ErrorBoundary + Site for the current path (no router, no providers)
  entry-server.tsx       <- render(path) + ROUTE_PATHS for the build-time prerender
  site/                  <- THE SITE
    Site.tsx             <- layout (Nav, main, Footer on home) and the page switch
    enhance.ts           <- vanilla click-to-play for the demo video on static pages (matches LazyVideo)
    routes.ts            <- ROUTE_PATHS, matchRoute, routeMeta (per-page title/description/JSON-LD)
    posts-markdown.ts    <- build-time only: parsePost (markdown + header -> Post) and the Vite plugin
    Nav.tsx              <- header: the name (h1 on home only), linking home
    pages/               <- HomePage, ProjectPage, PostPage, ExperiencePage, ContactPage
    sections/            <- Contact (email line + form), Footer
    editorial.css        <- the entire design system, scoped .ed, self-contained
  config/
    editorial-data.ts    <- PROJECTS, EXPERIENCE, EDUCATION, SKILLS
    profile.ts           <- PROFILE (name, role, email, resume paths) + SOCIAL_LINKS
    posts.ts             <- POSTS (every content/posts/*.md, newest first) + date formatters
  types/index.ts         <- front-door content types (Project, ExperienceItem, EducationItem, SkillGroup, etc.)
  components/
    ErrorBoundary.tsx    <- generic error boundary, wraps Site in App
    LazyVideo.tsx        <- click-to-play demo video; poster ships in the prerendered HTML
  tests/                 <- Vitest test suites
```

## Data & Config

- **`src/config/editorial-data.ts`** - the single source of truth for portfolio content:
    - `PROJECTS` (`Project[]`) - id (URL slug), title (short name), subtitle (italic dek), year, kind (`'software'` leads, `'vr'` is earlier work), summary, context (the meta line), whatIBuilt, tools, outcome, optional videoPreview, links. Array order is page order (Next project follows it).
    - `EXPERIENCE` (`ExperienceItem[]`) - org, role, period, about (first-person prose; a blank line starts a paragraph).
    - `EDUCATION` (`EducationItem[]`) - institution, degree, period, about.
    - `SKILLS` (`SkillGroup[]`) - categorized skill groups (Full-Stack & Web, Programming Languages, Engineering & DevOps, Interactive & Systems).
- **Blog posts** - one markdown file per post in `content/posts/` (create the folder with the first post). The file name is the URL slug: `content/posts/my-post.md` is `/blog/my-post/`. Each file starts with a header block, then normal markdown:

    ```md
    ---
    title: The post title
    date: 2026-11-20
    subtitle: Optional italic line under the title
    description: Optional text for search results (falls back to subtitle, then title)
    ---
    ```

    `title` and a `YYYY-MM-DD` `date` are required; a bad header fails the build. `posts-markdown.ts` turns markdown into HTML at build time with `marked` (a dev dependency), so no markdown parser ships to the browser. Post images go in `public/images/blog/` and are referenced with an absolute path. Adding a post needs no code change: the route, home list, prerender and sitemap all read `POSTS`.

- **`src/config/profile.ts`** - `PROFILE` (name, role, email, resume path) and `SOCIAL_LINKS`. Education lives in `EDUCATION` (`editorial-data.ts`); do not duplicate it in other sections.

## Build & Deploy

- **Build:** `npm run build` -> typecheck -> `vite build` -> `build:ssr` (`vite build --ssr src/entry-server.tsx` -> `dist-ssr/`) -> `scripts/prerender.mjs`.
- **Manual chunks (eager vendors ONLY):**
    - `vendor-react` (react, react-dom, scheduler)
- **Multi-page:** Vite builds `index.html`, `offline.html`, and `404.html` as entries.
- **Prerender + sitemap:** `scripts/prerender.mjs` renders every path in `ROUTE_PATHS` via `src/entry-server.tsx` (compiled to `dist-ssr/` by `build:ssr`) into a copy of `dist/index.html` at `dist/<path>/index.html`, swaps in that page's title, description, canonical, and OG/Twitter URL and text (`routeMeta`; home keeps index.html's), and writes `dist/sitemap.xml` from the same list. There is no `public/sitemap.xml`.
- **Absolute URLs in `index.html`:** it is copied to nested paths like `/projects/tokey/`, so every asset reference must start with `/` (a relative `manifest.json` 404s there).
- **Netlify** (`netlify.toml`): publish `dist/`. `/work`, `/writing`, `/writing/*`, `/blog`, `/blog/*` are 301 redirects to `/`. There is deliberately **no** SPA catch-all, so unmatched paths serve `dist/404.html` with a real 404 status.
- **PWA:** `main.tsx` registers `public/sw.js` in production and unregisters stale workers in dev.

## Scripts Reference

```bash
npm run dev              # Vite dev server on :3000, auto-opens browser
npm run lint             # ESLint on src/**/*.{ts,tsx}
npm run lint:fix
npm run typecheck        # tsc --noEmit
npm run test             # Vitest run (single pass)
npm run test:watch
npm run validate         # audit -> lint -> typecheck -> test (full CI gate)
npm run audit            # scripts/audit-ci.mjs security gate (runs in validate)
npm run format           # Prettier write
npm run format:check
npm run build            # typecheck -> vite build -> build:ssr -> prerender -> dist/
npm run preview          # Serve dist/ locally
npm run build:ssr        # Compile src/entry-server.tsx -> dist-ssr/ (runs in build)
npm run prerender        # Bake every page into dist/<path>/index.html + dist/sitemap.xml (runs in build)
npm run generate:og      # Puppeteer script to regenerate the OG preview image
python3 scripts/generate_resume.py  # Export the résumé DOCX to personal/public PDFs (or: uv run scripts/generate_resume.py)
```

## Tests

- **`src/tests/front-door.test.tsx`** - home renders with the name as h1 and links to project pages, a project page renders with its title as h1 and links home, prev/next stop at the ends of the list, the stack is a quiet line on project pages, home ends with one all-links list and no "available" line, every `ROUTE_PATHS` entry maps to a real page, the legacy 301s are still declared in `netlify.toml`, and no SPA catch-all has been re-added.
- **`src/tests/blog.test.tsx`** - the post header parser (good header, and each bad header fails the build), the post page, the home Blog list (hidden with no posts), and one route per post.
- **`src/tests/lazy-video.test.tsx`** - the demo video fetches nothing and never autoplays until play is pressed, then loads with native controls.
- **`src/tests/error-boundary.test.tsx`** - crash screen, error logging, and pass-through when nothing throws.
- **`src/tests/contact-form.test.tsx`** - validation (empty, whitespace-only, bad email, short message), trimmed POST body, success/failure states, and honeypot drop.
- **`src/tests/site-header.test.tsx`** - the name links home, no theme switch, no Contents list on any page, and the privacy policy page (no self-linking footer) and the footer link on other pages.
- **`src/tests/enhance.test.ts`** - the static click-to-play video.
- **No inline scripts.** `index.html` has none, so the CSP `script-src` carries no hash. An inline `<script>` added later is blocked in production until its sha256 goes into both `netlify.toml` and the dev mirror in `vite.config.js`.
- **Setup** (`src/tests/setup.ts`): imports `@testing-library/jest-dom`.
- **Environment:** jsdom with `vmForks` pool.

## Conventions & Non-Obvious Details

1. **No em dashes anywhere** in the project - use a standard hyphen, en dash, colon, or pipe.
2. **`editorial.css` is the whole design system** - scoped `.ed`, self-contained, declares its own tokens; no `@font-face`.
3. **Contact form** - plain `useState` plus a ~20-line `validate()`, POSTing to Formspree via native `fetch()` with a 15 s abort timeout. Includes an off-screen honeypot (`_gotcha`).
4. **Fonts** - Merriweather variable WOFF2 files (Latin subset, weights 300-700) are self-hosted in `public/fonts/` with `@font-face` in `editorial.css` and `404.html` and preloaded in `index.html`. They are cut from Google Fonts' Merriweather with the optical size fixed at its 18pt text design (`fonttools varLib.instancer <file> opsz=18 wght=300:700`, then `pyftsubset` to the Latin range and the `kern,liga,calt,ccmp,locl,mark,mkmk` features): its display design is thin and would make big headings look lighter than his. `assets-src/fonts/` holds the bold files used ONLY by favicon generation (`Newsreader24pt-Bold.woff2`, `Newsreader24pt-Bold-S.woff2`), with the Newsreader OFL licence alongside.
5. **One 404, and it is `404.html`** - static, JS-free, self-contained styles (same pattern as `offline.html`). Both copy the site's tokens and layout (name header, page title, body text) rather than having a look of their own.
6. **`google0e39a960e13ab711.html`** - Google Search Console verification. Do not delete.
7. **No pre-React splash in `index.html`.** `scripts/prerender.mjs` bakes each real page into `#root`.
8. **Images are palette-quantized.**
9. **`SOCIAL_LINKS` (GitHub, LinkedIn) renders on home only**, in the Experience and contact list. `/contact` has the email line and the form, nothing else. X was dropped in December 2026. Keep the JSON-LD `sameAs` in `index.html` in sync. Footer design credit sits on the home page with no privacy link; other pages except the privacy page carry a minimal centered `/privacy-policy` footer.
10. **CI security gate is `scripts/audit-ci.mjs`.**
11. **PR titles and descriptions** follow `.github/pull_request_template.md` and describe what the diff actually changes, checked against `git diff main...HEAD`, not inferred from file names or commit subjects (a generated description once claimed colours were removed from `editorial.css` when they were removed from the OG image). The em dash ban applies here too, and `.github/workflows/pr-text.yml` fails any PR whose title or description contains one.
12. **Résumé** - the source is `~/Downloads/My Personal Stuff/Saw_Ye_Htet_Resume.docx`, edited by hand. `python3 scripts/generate_resume.py` exports it twice: a personal PDF next to the DOCX (phone included, for emailing) and `public/resume/Saw_Ye_Htet_Resume.pdf` with the phone number stripped. Never commit a public PDF that contains the phone number. Project links in the résumé point at `/projects/<id>` pages.
