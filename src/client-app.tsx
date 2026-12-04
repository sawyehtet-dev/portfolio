import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';

export function mountApp(rootEl: HTMLElement) {
    if (import.meta.env.DEV) {
        import('@axe-core/react').then(axe => axe.default(React, ReactDOM, 1000));
    }

    const app = (
        <React.StrictMode>
            <App />
        </React.StrictMode>
    );

    if (rootEl.hasChildNodes()) {
        ReactDOM.hydrateRoot(rootEl, app);
    } else {
        ReactDOM.createRoot(rootEl).render(app);
    }
}
