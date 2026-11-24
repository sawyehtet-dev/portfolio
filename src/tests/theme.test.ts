import { afterEach, describe, expect, it, vi } from 'vitest';
import { applyTheme, getInitialTheme } from '../utils/theme';

// getInitialTheme is the app-side half of the flash-prevention pair: the inline
// script in index.html sets data-theme before first paint, and this reads it
// back so React never disagrees with what the user is already looking at. The
// precedence order is the whole contract - attribute first, then the stored
// choice, then the OS preference - so it is what gets asserted here.

function setPrefersDark(matches: boolean) {
    vi.stubGlobal(
        'matchMedia',
        vi.fn((query: string) => ({
            matches: matches && query === '(prefers-color-scheme: dark)',
            media: query,
            addEventListener: vi.fn(),
            removeEventListener: vi.fn(),
        }))
    );
}

afterEach(() => {
    document.documentElement.removeAttribute('data-theme');
    localStorage.clear();
    vi.unstubAllGlobals();
    vi.restoreAllMocks();
});

describe('getInitialTheme', () => {
    it('prefers the data-theme attribute the inline script already set', () => {
        document.documentElement.setAttribute('data-theme', 'dark');
        localStorage.setItem('theme', 'light');
        setPrefersDark(false);

        expect(getInitialTheme()).toBe('dark');
    });

    it('falls back to the stored choice when no attribute is set', () => {
        localStorage.setItem('theme', 'dark');
        setPrefersDark(false);

        expect(getInitialTheme()).toBe('dark');
    });

    it('falls back to the OS preference when nothing is stored', () => {
        setPrefersDark(true);

        expect(getInitialTheme()).toBe('dark');
    });

    it('defaults to light when nothing indicates otherwise', () => {
        setPrefersDark(false);

        expect(getInitialTheme()).toBe('light');
    });

    it('ignores an unrecognised attribute or stored value', () => {
        document.documentElement.setAttribute('data-theme', 'sepia');
        localStorage.setItem('theme', 'sepia');
        setPrefersDark(false);

        expect(getInitialTheme()).toBe('light');
    });
});

describe('applyTheme', () => {
    it('sets the attribute, persists the choice, and syncs theme-color metas', () => {
        const meta = document.createElement('meta');
        meta.name = 'theme-color';
        meta.content = '#f4f1ea';
        document.head.appendChild(meta);

        applyTheme('dark');

        expect(document.documentElement.getAttribute('data-theme')).toBe('dark');
        expect(localStorage.getItem('theme')).toBe('dark');
        expect(meta.getAttribute('content')).toBe('#171716');

        meta.remove();
    });

    it('still applies the theme when storage throws (Safari private mode)', () => {
        vi.spyOn(Storage.prototype, 'setItem').mockImplementation(() => {
            throw new Error('QuotaExceededError');
        });

        expect(() => applyTheme('dark')).not.toThrow();
        expect(document.documentElement.getAttribute('data-theme')).toBe('dark');
    });
});
