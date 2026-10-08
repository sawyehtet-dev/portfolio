// @vitest-environment node
//
// Node, not jsdom: this file only reads text and hashes it, and jsdom's `crypto`
// global has no `subtle`.
import { beforeAll, describe, expect, it } from 'vitest';
import indexHtml from '../../index.html?raw';
import netlifyConfig from '../../netlify.toml?raw';
import viteConfig from '../../vite.config.js?raw';

// index.html carries one classic inline <script>: the theme-init block that sets
// data-theme before first paint. CSP script-src is 'self', so that script only
// runs if its sha256 is whitelisted. It was not, and production silently blocked
// it - every dark-mode visitor got a light flash until React caught up.
//
// The hash now lives in two places (netlify.toml for production, vite.config.js
// for the dev mirror) and neither is generated, so editing the script would
// re-break it just as silently. This recomputes the hash from the source of
// truth and asserts both copies still match.
const INLINE_SCRIPT = /<script>([\s\S]*?)<\/script>/;

// Web Crypto rather than node:crypto, so the suite needs no @types/node.
async function sha256Base64(source: string): Promise<string> {
    const digest = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(source));
    return btoa(String.fromCharCode(...new Uint8Array(digest)));
}

describe('CSP hash for the inline theme-init script', () => {
    let hash: string;

    beforeAll(async () => {
        const match = indexHtml.match(INLINE_SCRIPT);
        if (!match) throw new Error('No inline <script> found in index.html');
        hash = `sha256-${await sha256Base64(match[1])}`;
    });

    it('is whitelisted in the production CSP (netlify.toml)', () => {
        expect(netlifyConfig).toContain(`'${hash}'`);
    });

    it('is whitelisted in the dev CSP mirror (vite.config.js)', () => {
        expect(viteConfig).toContain(`'${hash}'`);
    });
});
