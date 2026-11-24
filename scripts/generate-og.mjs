/**
 * OG Image Generator
 * Generates the 1200x630 Open Graph preview for sawyehtet.com, set like the
 * top of a page on the site: ivory paper, Newsreader at its 24pt optical
 * size, a big bold title, an italic subtitle, and a slate meta line. No rules,
 * accents or labels, the same as the site. Fonts are embedded from
 * assets-src/fonts (no external requests). Run: npm run generate:og
 */

import puppeteer from 'puppeteer';
import { readFileSync, statSync } from 'fs';
import { execFileSync } from 'child_process';
import { fileURLToPath } from 'url';
import { dirname, join } from 'path';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

/** Shrink to a 256-colour PNG in place. Null if ImageMagick is missing - the
 *  unoptimized PNG is still valid, just larger. */
function quantize(file) {
    const before = statSync(file).size;
    for (const bin of ['magick', 'convert']) {
        try {
            execFileSync(
                bin,
                [file, '-strip', '-colors', '256', '-define', 'png:compression-level=9', file],
                { stdio: 'ignore' }
            );
            const after = statSync(file).size;
            return `${Math.round(before / 1024)} kB -> ${Math.round(after / 1024)} kB`;
        } catch {
            /* try the next binary name */
        }
    }
    return null;
}

const b64 = (rel, mime) =>
    `data:${mime};base64,${readFileSync(join(__dirname, rel)).toString('base64')}`;

// The same files the site gets from Google Fonts (Latin subset, opsz pinned
// to 24, weights 400-700), kept outside public/ so they are never shipped.
const roman = b64('../assets-src/fonts/Newsreader24pt-Variable.woff2', 'font/woff2');
const italic = b64('../assets-src/fonts/Newsreader24pt-Variable-Italic.woff2', 'font/woff2');

// Palette and proportions mirror src/site/editorial.css (light theme).
const html = /* html */ `<!DOCTYPE html>
<html>
<head>
<meta charset="utf-8">
<style>
  @font-face { font-family: 'Newsreader'; src: url('${roman}') format('woff2'); font-weight: 400 700; font-style: normal; }
  @font-face { font-family: 'Newsreader'; src: url('${italic}') format('woff2'); font-weight: 400 700; font-style: italic; }

  :root { --paper: #f4f1ea; --ink: #191918; --ink-3: #5c5a54; --accent: #1d4d3b; }
  * { margin: 0; padding: 0; box-sizing: border-box; }
  html, body { width: 1200px; height: 630px; overflow: hidden; }
  body {
    background: var(--paper);
    color: var(--ink);
    font-family: 'Newsreader', serif;
    font-variation-settings: 'opsz' 24;
    -webkit-font-smoothing: antialiased;
  }

  .card { width: 1200px; height: 630px; padding: 96px 104px; display: flex; flex-direction: column; }
  h1 { font-size: 112px; font-weight: 700; letter-spacing: -0.02em; line-height: 1.08; }
  .subtitle { margin-top: 20px; max-width: 30ch; font-size: 44px; font-style: italic; line-height: 1.35; text-wrap: balance; }
  .nowrap { white-space: nowrap; }
  .meta { margin-top: auto; font-size: 32px; color: var(--ink-3); }
  .domain { color: var(--accent); }
</style>
</head>
<body>
  <div class="card">
    <h1>Saw Ye Htet</h1>
    <p class="subtitle">Software engineer building <span class="nowrap">full-stack</span> web apps and developer tooling</p>
    <p class="meta">Singapore · <span class="domain">sawyehtet.com</span></p>
  </div>
</body>
</html>`;

async function main() {
    const browser = await puppeteer.launch({
        headless: true,
        args: [
            '--no-sandbox',
            '--disable-setuid-sandbox',
            '--disable-dev-shm-usage',
            '--font-render-hinting=none',
        ],
    });
    try {
        const page = await browser.newPage();
        await page.setViewport({ width: 1200, height: 630, deviceScaleFactor: 2 });
        await page.setContent(html, { waitUntil: 'networkidle0', timeout: 30_000 });
        await new Promise(r => setTimeout(r, 400));
        const outputPath = join(__dirname, '../public/images/og-preview.png');
        await page.screenshot({
            path: outputPath,
            type: 'png',
            clip: { x: 0, y: 0, width: 1200, height: 630 },
        });

        // Puppeteer writes a 24-bit PNG; the card is flat type on one
        // background, so a 256-colour palette is visually identical at a
        // fraction of the bytes. Skipped silently if ImageMagick is absent -
        // the raw screenshot still works.
        const quantized = quantize(outputPath);
        console.log(
            `OG image generated: ${outputPath}${quantized ? ` (${quantized})` : ' (not quantized: ImageMagick not found)'}`
        );
    } finally {
        await browser.close();
    }
}

main().catch(err => {
    console.error('Failed to generate OG image:', err.message);
    process.exit(1);
});
