// Cache name is versioned per build: the inject-sw-cache-version plugin in
// vite.config.js fills in the build hash below (in dist/sw.js), so every
// deploy activates a fresh cache and the activate handler purges the old one.
// The placeholder must appear EXACTLY once in this file (the plugin replaces
// the first occurrence). In dev it stays literal, which is fine: main.tsx
// unregisters all service workers in dev mode.
const CACHE = 'portfolio-__BUILD_HASH__';

const PRECACHE_URLS = [
    '/offline.html',
    '/',
    '/experience/',
    '/contact/',
    '/resume/Saw_Ye_Htet_Resume.pdf',
];

// Hashed build output and self-hosted fonts never change at a given URL.
const IMMUTABLE_PATHS = /^\/(?:assets|fonts)\//;
const STATIC_EXTENSIONS = /\.(?:woff2?|ttf|otf|png|jpg|jpeg|webp|svg|ico|css|js|pdf)$/i;

self.addEventListener('install', event => {
    event.waitUntil(caches.open(CACHE).then(cache => cache.addAll(PRECACHE_URLS)));
    self.skipWaiting();
});

self.addEventListener('activate', event => {
    event.waitUntil(
        (async () => {
            if (self.registration.navigationPreload) {
                await self.registration.navigationPreload.enable().catch(() => {});
            }
            const names = await caches.keys();
            await Promise.all(
                names
                    .filter(n => n.startsWith('portfolio-') && n !== CACHE)
                    .map(n => caches.delete(n))
            );
            await self.clients.claim();
        })()
    );
});

self.addEventListener('fetch', event => {
    if (event.request.method !== 'GET') return;

    const url = new URL(event.request.url);
    if (url.origin !== self.location.origin) return;

    const isNavigation =
        event.request.mode === 'navigate' ||
        (event.request.headers.get('accept') || '').includes('text/html');

    // Navigations: network-first so fresh deploys appear immediately, while
    // visited pages (and core precached routes) stay readable offline.
    if (isNavigation) {
        event.respondWith(
            (async () => {
                try {
                    const preloaded = await event.preloadResponse;
                    const response = preloaded || (await fetch(event.request));
                    if (response.ok && response.type === 'basic' && !response.redirected) {
                        const cache = await caches.open(CACHE);
                        event.waitUntil(cache.put(event.request, response.clone()));
                    }
                    return response;
                } catch {
                    const cached = await caches.match(event.request);
                    if (cached) return cached;
                    return (await caches.match('/offline.html')) || Response.error();
                }
            })()
        );
        return;
    }

    // Hashed assets and self-hosted fonts: cache-first.
    if (IMMUTABLE_PATHS.test(url.pathname)) {
        event.respondWith(
            caches.match(event.request).then(cached => {
                if (cached) return cached;
                return fetch(event.request).then(response => {
                    if (response.ok) {
                        const cloned = response.clone();
                        event.waitUntil(
                            caches.open(CACHE).then(cache => cache.put(event.request, cloned))
                        );
                    }
                    return response;
                });
            })
        );
        return;
    }

    // Other static files (posters, icons, resume PDF): stale-while-revalidate.
    if (STATIC_EXTENSIONS.test(url.pathname)) {
        event.respondWith(
            (async () => {
                const cache = await caches.open(CACHE);
                const cached = await cache.match(event.request);
                const refresh = fetch(event.request)
                    .then(response => {
                        if (response.ok) {
                            return cache.put(event.request, response.clone()).then(() => response);
                        }
                        return response;
                    })
                    .catch(() => undefined);
                event.waitUntil(refresh.then(() => undefined));
                if (cached) return cached;
                const fresh = await refresh;
                return fresh || Response.error();
            })()
        );
        return;
    }

    event.respondWith(fetch(event.request));
});
