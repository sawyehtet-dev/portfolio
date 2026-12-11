import './site/editorial.css';
import { enhanceLazyVideos } from './site/enhance';

const rootEl = document.getElementById('root')!;
const path = window.location.pathname.replace(/\/*$/, '/');

// Static prerendered pages only need the click-to-play video handler (~1 KB). React is loaded only for the interactive /contact/ form
// and in dev / un-prerendered contexts.
const needsReact = import.meta.env.DEV || !rootEl.hasChildNodes() || path === '/contact/';

if (needsReact) {
    import('./client-app')
        .then(({ mountApp }) => mountApp(rootEl))
        .catch(() => enhanceLazyVideos());
} else {
    enhanceLazyVideos();
}

// Service worker: register in production for offline support (public/sw.js,
// versioned per build), and in dev unregister any stale worker so a cached
// build never shadows the dev server.
if ('serviceWorker' in navigator) {
    if (import.meta.env.DEV) {
        navigator.serviceWorker
            .getRegistrations()
            .then(registrations => {
                registrations.forEach(registration => {
                    registration.unregister().catch(() => {});
                });
            })
            .catch(() => {});
    } else {
        navigator.serviceWorker.register('/sw.js').catch(() => {});
    }
}
