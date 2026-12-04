import { applyTheme, getInitialTheme, showTheme, type Theme } from '../utils/theme';

function hasStoredTheme(): boolean {
    try {
        const saved = localStorage.getItem('theme');
        return saved === 'dark' || saved === 'light';
    } catch {
        return false;
    }
}

function toggleLabel(theme: Theme): string {
    return `Switch to ${theme === 'light' ? 'dark' : 'light'} mode`;
}

/**
 * Progressive enhancement for the theme switch on prerendered pages that do not
 * load the React runtime. Mirrors Nav.tsx and tracks OS changes while unset.
 */
export function enhanceThemeToggle(): () => void {
    const button = document.querySelector<HTMLButtonElement>('.ed-theme-toggle');
    let current = getInitialTheme();
    showTheme(current);

    const syncButton = (theme: Theme) => {
        if (!button) return;
        const label = toggleLabel(theme);
        button.setAttribute('aria-label', label);
        button.setAttribute('title', label);
    };

    syncButton(current);

    const onClick = () => {
        current = current === 'light' ? 'dark' : 'light';
        applyTheme(current);
        syncButton(current);
    };

    const onStorage = (e: StorageEvent) => {
        if (e.key === 'theme' && (e.newValue === 'dark' || e.newValue === 'light')) {
            current = e.newValue;
            showTheme(current);
            syncButton(current);
        }
    };

    const mediaQuery =
        typeof window.matchMedia === 'function'
            ? window.matchMedia('(prefers-color-scheme: dark)')
            : null;

    const onMediaChange = (e: MediaQueryListEvent) => {
        if (hasStoredTheme()) return;
        current = e.matches ? 'dark' : 'light';
        showTheme(current);
        syncButton(current);
    };

    button?.addEventListener('click', onClick);
    window.addEventListener('storage', onStorage);
    mediaQuery?.addEventListener('change', onMediaChange);

    return () => {
        button?.removeEventListener('click', onClick);
        window.removeEventListener('storage', onStorage);
        mediaQuery?.removeEventListener('change', onMediaChange);
    };
}

/**
 * Progressive enhancement for click-to-play demo videos on prerendered project
 * pages, matching LazyVideo.tsx without shipping React to the browser.
 */
export function enhanceLazyVideos(): () => void {
    const cleanups: Array<() => void> = [];

    document.querySelectorAll<HTMLElement>('.ed-case-media').forEach(container => {
        const video = container.querySelector<HTMLVideoElement>('video.ed-case-video');
        const button = container.querySelector<HTMLButtonElement>('.ed-video-play');
        const src = video?.dataset.src;
        if (!video || !src) return;

        const startPlay = () => {
            if (video.hasAttribute('src')) return;
            video.src = src;
            video.controls = true;
            video.tabIndex = 0;
            button?.remove();
            video.focus({ preventScroll: true });
            Promise.resolve(video.play()).catch(() => {
                /* playback blocked - native controls are visible */
            });
        };

        button?.addEventListener('click', startPlay);
        video.addEventListener('click', startPlay);

        cleanups.push(() => {
            button?.removeEventListener('click', startPlay);
            video.removeEventListener('click', startPlay);
        });
    });

    return () => {
        cleanups.forEach(fn => fn());
    };
}

export function enhancePage(): () => void {
    const offTheme = enhanceThemeToggle();
    const offVideos = enhanceLazyVideos();
    return () => {
        offTheme();
        offVideos();
    };
}
