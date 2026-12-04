/**
 * Prerender every page into its own static HTML file, and write the sitemap.
 *
 * The site is client-rendered React: dist/index.html ships an empty
 * <div id="root">, so a fetch that does not run JS would see no page body. This
 * step renders each route (src/entry-server.tsx, built to dist-ssr by
 * `npm run build:ssr`) into a copy of dist/index.html:
 *
 *   /                 -> dist/index.html
 *   /projects/tokey/  -> dist/projects/tokey/index.html
 *
 * Netlify serves dist/<path>/index.html for /<path>/, so every page is a real URL
 * with a 200, and anything else still gets the static 404.html (there is no SPA
 * catch-all). Each page also gets its own title, description, canonical, and
 * Open Graph / Twitter URL and text; the home page keeps the ones written in
 * index.html.
 *
 * Runs LAST in the build: npm run build -> tsc && vite build && build:ssr &&
 * prerender. The client boots with hydrateRoot against this prerendered DOM.
 */

import { readFileSync, writeFileSync, existsSync, mkdirSync } from 'fs';
import { fileURLToPath, pathToFileURL } from 'url';
import { dirname, join } from 'path';

const __dirname = dirname(fileURLToPath(import.meta.url));
const DIST = join(__dirname, '../dist');
const SSR_ENTRY = join(__dirname, '../dist-ssr/entry-server.js');
const ROOT_TAG = '<div id="root"></div>';
const SITE_URL = 'https://sawyehtet.com';

if (!existsSync(SSR_ENTRY)) {
    throw new Error(
        `prerender: ${SSR_ENTRY} not found - run \`npm run build:ssr\` first (it builds the SSR entry).`
    );
}

const { render, ROUTE_PATHS, ROUTE_LASTMOD = {} } = await import(pathToFileURL(SSR_ENTRY).href);

const template = readFileSync(join(DIST, 'index.html'), 'utf8');
if (!template.includes(ROOT_TAG)) {
    throw new Error(
        `prerender: could not find ${ROOT_TAG} in dist/index.html - keep this in sync with index.html's root container.`
    );
}

const escapeHtml = text =>
    text.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

// Each pattern captures the text around the value it swaps. A pattern that no
// longer matches index.html is a build error rather than a page that silently
// ships the home page's title.
function setHead(html, { title, description, ogType = 'website', ogImageAlt, jsonLd }, url) {
    const swaps = [
        [/(<title>)[^<]*(<\/title>)/, title],
        [/(<meta\s+name="description"\s+content=")[^"]*(")/, description],
        [/(<meta\s+property="og:type"\s+content=")[^"]*(")/, ogType],
        [/(<meta\s+property="og:url"\s+content=")[^"]*(")/, url],
        [/(<meta\s+property="og:title"\s+content=")[^"]*(")/, title],
        [/(<meta\s+property="og:description"\s+content=")[^"]*(")/, description],
        [/(<meta\s+name="twitter:title"\s+content=")[^"]*(")/, title],
        [/(<meta\s+name="twitter:description"\s+content=")[^"]*(")/, description],
        [/(<meta\s+name="twitter:url"\s+content=")[^"]*(")/, url],
        [/(<link\s+rel="canonical"\s+href=")[^"]*(")/, url],
    ];
    if (ogImageAlt) {
        swaps.push(
            [/(<meta\s+property="og:image:alt"\s+content=")[^"]*(")/, ogImageAlt],
            [/(<meta\s+name="twitter:image:alt"\s+content=")[^"]*(")/, ogImageAlt]
        );
    }
    for (const [pattern, value] of swaps) {
        if (!pattern.test(html)) {
            throw new Error(`prerender: ${pattern} not found in dist/index.html`);
        }
        html = html.replace(pattern, (_, before, after) => before + escapeHtml(value) + after);
    }
    if (jsonLd) {
        const serialized = JSON.stringify(jsonLd).replace(/</g, '\\u003c');
        html = html.replace(
            '</head>',
            `        <script type="application/ld+json">${serialized}</script>\n    </head>`
        );
    }
    return html;
}

for (const path of ROUTE_PATHS) {
    const { html: body, meta } = render(path);
    const url = `${SITE_URL}${path}`;

    let html = template.replace(ROOT_TAG, () => `<div id="root">${body}</div>`);
    if (meta) html = setHead(html, meta, url);

    const outDir = path === '/' ? DIST : join(DIST, path);
    mkdirSync(outDir, { recursive: true });
    writeFileSync(join(outDir, 'index.html'), html, 'utf8');
    console.log(`Prerender: ${path} (${body.length} chars)`);
}

const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${ROUTE_PATHS.map(path => {
    const lastmod = ROUTE_LASTMOD[path];
    const lastmodLine = lastmod ? `\n    <lastmod>${lastmod}</lastmod>` : '';
    return `  <url>
    <loc>${SITE_URL}${path}</loc>${lastmodLine}
  </url>`;
}).join('\n')}
</urlset>
`;
writeFileSync(join(DIST, 'sitemap.xml'), sitemap, 'utf8');
console.log(`Prerender: wrote dist/sitemap.xml with ${ROUTE_PATHS.length} URLs`);
