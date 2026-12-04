import './site/editorial.css';
import { enhancePage } from './site/enhance';

const rootEl = document.getElementById('root')!;
const path = window.location.pathname.replace(/\/*$/, '/');

// Static prerendered pages only need the theme switch and click-to-play video
// handlers (~2 KB). React is loaded only for the interactive /contact/ form
// and in dev / un-prerendered contexts.
const needsReact = import.meta.env.DEV || !rootEl.hasChildNodes() || path === '/contact/';

if (needsReact) {
    import('./client-app').then(({ mountApp }) => mountApp(rootEl)).catch(() => enhancePage());
} else {
    enhancePage();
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
