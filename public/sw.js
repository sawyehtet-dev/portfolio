// Cache name is versioned per build: the inject-sw-cache-version plugin in
// vite.config.js fills in the build hash below (in dist/sw.js), so every
// deploy activates a fresh cache and the activate handler purges the old one.
// The placeholder must appear EXACTLY once in this file (the plugin replaces
// the first occurrence). In dev it stays literal, which is fine: main.tsx
// unregisters all service workers in dev mode.
const CACHE = 'portfolio-__BUILD_HASH__';

// Hashed build output never changes at a given URL, so cache-first is safe
// for it. Everything else static (unhashed images, icons, root-level scripts)
// is served from cache for speed but refreshed in the background, so an edit
// reaches returning visitors on their next view instead of never.
const IMMUTABLE_PATHS = /^\/assets\//;
const STATIC_EXTENSIONS = /\.(?:woff2?|ttf|otf|png|jpg|jpeg|webp|svg|ico|css|js)$/i;

self.addEventListener('install', event => {
    // Only what the offline fallback needs. HTML pages are deliberately not
    // precached: navigations are network-first and fall back to offline.html.
    event.waitUntil(
        caches.open(CACHE).then(cache =>
            cache.addAll([
                '/offline.html',
                // Any other static assets are runtime-cached (cache-first) on
                // first visit rather than precached. Web fonts come from the
                // Google Fonts CDN at runtime and are not cached here.
            ])
        )
    );
    self.skipWaiting();
});

self.addEventListener('activate', event => {
    event.waitUntil(
        caches
            .keys()
            .then(names =>
                Promise.all(
                    names
                        .filter(n => n.startsWith('portfolio-') && n !== CACHE)
                        .map(n => caches.delete(n))
                )
            )
            .then(() => self.clients.claim())
    );
});

self.addEventListener('fetch', event => {
    if (event.request.method !== 'GET') return;

    const url = new URL(event.request.url);
    if (url.origin !== self.location.origin) return;

    const isNavigation =
        event.request.mode === 'navigate' ||
        (event.request.headers.get('accept') || '').includes('text/html');

    // Navigations: network only, offline fallback. HTML is never cached, so a
    // deploy is visible on the next load.
    if (isNavigation) {
        event.respondWith(
            fetch(event.request).catch(() =>
                caches.match('/offline.html').then(res => res || Response.error())
            )
        );
        return;
    }

    // Hashed assets and fonts: cache-first.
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

    // Other static files: stale-while-revalidate.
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
