import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { readFileSync, writeFileSync } from 'fs';
import { fileURLToPath } from 'url';
import path from 'path';
import { postsPlugin } from './src/site/posts-markdown.ts';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const reactRefreshPreambleHash = "'sha256-Z2/iFzh9VMlVkEOar1f/oSHWwQk3ve1qk/C2WdsC4Xk='";
// Inline theme-init script in index.html. Must match the hash in netlify.toml's
// script-src; src/tests/csp-hash.test.ts recomputes both from index.html.
const themeInitHash = "'sha256-liXLF/11PCLfaLDLYvjyfDhTXsJzYX0yJPJ1/RCJDag='";

/**
 * Dev-only CSP meta tag - mirrors the production Netlify headers so CSP
 * violations surface during development, not only after deploy.
 */
const devCspPlugin = () => ({
    name: 'inject-dev-csp',
    transformIndexHtml(html, ctx) {
        if (!ctx.server) return html; // production builds use Netlify headers
        const csp = [
            "default-src 'self'",
            `script-src 'self' ${reactRefreshPreambleHash} ${themeInitHash} https://plausible.io`,
            "style-src 'self' 'unsafe-inline' https://fonts.googleapis.com",
            "font-src 'self' https://fonts.gstatic.com",
            "img-src 'self' data:",
            "connect-src 'self' https://formspree.io https://plausible.io ws://localhost:* http://localhost:* ws://127.0.0.1:* http://127.0.0.1:*",
            "worker-src 'self'",
            "manifest-src 'self'",
            "object-src 'none'",
            "base-uri 'self'",
            "form-action 'self' https://formspree.io",
        ].join('; ');
        return html.replace(
            '<head>',
            `<head>\n    <meta http-equiv="Content-Security-Policy" content="${csp}" />`
        );
    },
});

export default defineConfig(({ isSsrBuild }) => ({
    publicDir: isSsrBuild ? false : 'public',
    plugins: [
        react(),
        postsPlugin(),
        devCspPlugin(),
        {
            name: 'inject-sw-cache-version',
            closeBundle() {
                if (isSsrBuild) return;
                const swPath = path.resolve(__dirname, 'dist/sw.js');
                try {
                    const content = readFileSync(swPath, 'utf-8');
                    const hash = Date.now().toString(36);
                    writeFileSync(swPath, content.replace('__BUILD_HASH__', hash));
                } catch {
                    /* dev mode - sw.js not in dist */
                }
            },
        },
    ],
    root: '.',
    build: {
        outDir: 'dist',
        rollupOptions: {
            input: {
                main: './index.html',
                offline: './offline.html',
                notfound: './404.html',
            },
            output: {
                manualChunks(id) {
                    if (
                        id.includes('node_modules/react/') ||
                        id.includes('node_modules/react-dom/') ||
                        id.includes('node_modules/scheduler/')
                    ) {
                        return 'vendor-react';
                    }
                    // Only eager vendors (react above) get manual chunks.
                },
            },
        },
    },
    server: { port: 3000, open: true },
}));
