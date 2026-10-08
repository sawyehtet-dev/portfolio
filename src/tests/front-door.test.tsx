import { render, screen } from '@testing-library/react';
import { afterEach, describe, expect, it } from 'vitest';
import netlifyConfig from '../../netlify.toml?raw';
import App from '../App';
import { ROUTE_PATHS, matchRoute } from '../site/routes';

// Every page is its own prerendered HTML file and App reads the path once on
// load. Worth guarding: each path in ROUTE_PATHS renders its page (the
// prerender bakes exactly that list), project pages link back home, and the
// legacy 301s still exist in netlify.toml (deleting them would silently break
// every old inbound link).
const visit = (path: string) => {
    window.history.pushState({}, '', path);
    return render(<App />);
};

afterEach(() => window.history.pushState({}, '', '/'));

describe('Pages', () => {
    it('renders the home index with the name as the h1 and links to each project', () => {
        visit('/');

        expect(screen.getByRole('heading', { level: 1, name: 'Saw Ye Htet' })).toBeInTheDocument();
        // Linked twice: from the bio and from the Projects list.
        for (const link of screen.getAllByRole('link', { name: 'Mood Palette' })) {
            expect(link).toHaveAttribute('href', '/projects/mood-palette');
        }
    });

    it('renders a project page with its title as the h1 and a way home', () => {
        visit('/projects/tokey/');

        expect(screen.getByRole('heading', { level: 1, name: 'Tokey' })).toBeInTheDocument();
        expect(screen.getByRole('link', { name: 'Saw Ye Htet' })).toHaveAttribute('href', '/');
        expect(screen.getByRole('link', { name: 'All projects' })).toHaveAttribute('href', '/');
    });

    it('maps every prerendered path to a real page', () => {
        for (const path of ROUTE_PATHS) {
            expect(matchRoute(path).page, path).not.toBe('not-found');
        }
        expect(matchRoute('/projects/nope').page).toBe('not-found');
    });
});

describe('Legacy URL redirects (netlify.toml)', () => {
    it.each([
        ['/work', /from = "\/work"\s+to = "\/"\s+status = 301/],
        ['/writing', /from = "\/writing"\s+to = "\/"\s+status = 301/],
        ['/writing/*', /from = "\/writing\/\*"\s+to = "\/"\s+status = 301/],
        ['/blog', /from = "\/blog"\s+to = "\/"\s+status = 301/],
        ['/blog/*', /from = "\/blog\/\*"\s+to = "\/"\s+status = 301/],
    ])('301s %s to /', (_from, pattern) => {
        expect(netlifyConfig).toMatch(pattern);
    });

    it('has no SPA catch-all, so unmatched paths get a real 404', () => {
        expect(netlifyConfig).not.toMatch(/from = "\/\*"/);
    });
});
