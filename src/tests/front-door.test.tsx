import { render, screen } from '@testing-library/react';
import { afterEach, describe, expect, it } from 'vitest';
import netlifyConfig from '../../netlify.toml?raw';
import App from '../App';
import { ROUTE_PATHS, matchRoute, routeMeta } from '../site/routes';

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
        expect(screen.getByRole('link', { name: 'Mood Palette' })).toHaveAttribute(
            'href',
            '/projects/mood-palette/'
        );
        // Footer design credit is shown on home
        expect(screen.getByRole('link', { name: 'darioamodei.com' })).toBeInTheDocument();
    });

    it('renders a project page with its title as the h1 and a way home without the footer', () => {
        visit('/projects/tokey/');

        expect(screen.getByRole('heading', { level: 1, name: 'Tokey' })).toBeInTheDocument();
        expect(screen.getByRole('link', { name: 'Saw Ye Htet' })).toHaveAttribute('href', '/');
        expect(screen.getByRole('link', { name: 'All projects' })).toHaveAttribute('href', '/');
        expect(screen.queryByRole('link', { name: 'darioamodei.com' })).not.toBeInTheDocument();
    });

    it('wraps the previous and next project links around the ends of the list', () => {
        visit('/projects/mood-palette/');

        expect(screen.getByRole('link', { name: 'Jewelry Shop Robbery VR' })).toHaveAttribute(
            'href',
            '/projects/jewelry-robbery-vr/'
        );
        expect(screen.getByRole('link', { name: 'Job Helper for LinkedIn' })).toHaveAttribute(
            'href',
            '/projects/job-helper/'
        );
    });

    it('maps every prerendered path to a real page', () => {
        for (const path of ROUTE_PATHS) {
            expect(matchRoute(path).page, path).not.toBe('not-found');
        }
        expect(matchRoute('/projects/tokey').page).toBe('project');
        expect(matchRoute('/projects/nope').page).toBe('not-found');
    });

    it('keeps prerendered titles and meta descriptions concise for search snippets', () => {
        for (const path of ROUTE_PATHS) {
            const meta = routeMeta(matchRoute(path));
            if (!meta) continue;
            expect(meta.title.length, path).toBeLessThanOrEqual(65);
            expect(meta.description.length, path).toBeLessThanOrEqual(165);
        }
    });

    // Netlify 301s /projects/x to /projects/x/, so a bare path in a link, the
    // canonical tag or the sitemap is a redirect on every visit.
    it('links to every page by its trailing-slash URL', () => {
        for (const path of ROUTE_PATHS) {
            expect(path).toMatch(/\/$/);
            const { container, unmount } = visit(path);
            for (const link of container.querySelectorAll('a[href^="/"]')) {
                const href = link.getAttribute('href')!;
                if (/\.\w+$/.test(href)) continue; // files, like the résumé PDF
                expect(href, `${path} links to ${href}`).toMatch(/\/$/);
            }
            unmount();
        }
    });

    it('renders the streamlined contact section linking to the contact page', () => {
        visit('/');

        expect(screen.getByRole('link', { name: 'Email' })).toHaveAttribute(
            'href',
            'mailto:sawyehtet.dev@gmail.com'
        );
        expect(screen.getByRole('link', { name: 'Contact form and socials' })).toHaveAttribute(
            'href',
            '/contact/'
        );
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
