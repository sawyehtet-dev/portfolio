import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';
import { fireEvent } from '@testing-library/react';
import { enhanceLazyVideos, enhanceThemeToggle } from '../site/enhance';

describe('enhanceThemeToggle', () => {
    let mediaListeners: Array<(e: MediaQueryListEvent) => void> = [];
    let prefersDark = false;

    beforeEach(() => {
        mediaListeners = [];
        prefersDark = false;
        document.documentElement.removeAttribute('data-theme');
        localStorage.clear();
        document.body.innerHTML =
            '<button type="button" class="ed-theme-toggle" aria-label="Switch colour theme"></button>';
        vi.stubGlobal(
            'matchMedia',
            vi.fn((query: string) => ({
                matches: prefersDark && query === '(prefers-color-scheme: dark)',
                media: query,
                addEventListener: (_type: string, cb: (e: MediaQueryListEvent) => void) => {
                    mediaListeners.push(cb);
                },
                removeEventListener: (_type: string, cb: (e: MediaQueryListEvent) => void) => {
                    mediaListeners = mediaListeners.filter(item => item !== cb);
                },
            }))
        );
    });

    afterEach(() => {
        vi.unstubAllGlobals();
        document.body.innerHTML = '';
        document.documentElement.removeAttribute('data-theme');
        localStorage.clear();
    });

    it('toggles theme on click and persists the choice', () => {
        const cleanup = enhanceThemeToggle();
        const button = document.querySelector<HTMLButtonElement>('.ed-theme-toggle')!;

        expect(button).toHaveAttribute('aria-label', 'Switch to dark mode');
        fireEvent.click(button);

        expect(document.documentElement.getAttribute('data-theme')).toBe('dark');
        expect(localStorage.getItem('theme')).toBe('dark');
        expect(button).toHaveAttribute('aria-label', 'Switch to light mode');

        cleanup();
    });

    it('follows live OS colour-scheme changes while no choice is stored', () => {
        const cleanup = enhanceThemeToggle();

        mediaListeners.forEach(cb => cb({ matches: true } as MediaQueryListEvent));
        expect(document.documentElement.getAttribute('data-theme')).toBe('dark');

        localStorage.setItem('theme', 'dark');
        mediaListeners.forEach(cb => cb({ matches: false } as MediaQueryListEvent));
        expect(document.documentElement.getAttribute('data-theme')).toBe('dark');

        cleanup();
    });
});

describe('enhanceLazyVideos', () => {
    beforeEach(() => {
        vi.spyOn(HTMLMediaElement.prototype, 'play').mockImplementation(() => Promise.resolve());
    });

    afterEach(() => {
        vi.restoreAllMocks();
        document.body.innerHTML = '';
    });

    it('loads the clip from data-src with controls when Play is clicked', () => {
        document.body.innerHTML = `
            <div class="ed-case-media">
                <video class="ed-case-video" data-src="/clip.mp4" poster="/clip.jpg"></video>
                <button type="button" class="ed-video-play"><span>Play preview</span></button>
            </div>
        `;

        const cleanup = enhanceLazyVideos();
        const video = document.querySelector('video')!;
        const button = document.querySelector<HTMLButtonElement>('.ed-video-play')!;

        expect(video).not.toHaveAttribute('src');
        fireEvent.click(button);

        expect(video).toHaveAttribute('src', '/clip.mp4');
        expect(video).toHaveAttribute('controls');
        expect(document.querySelector('.ed-video-play')).toBeNull();
        expect(HTMLMediaElement.prototype.play).toHaveBeenCalledTimes(1);

        cleanup();
    });
});
