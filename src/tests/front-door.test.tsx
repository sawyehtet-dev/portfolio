import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it } from 'vitest';
import netlifyConfig from '../../netlify.toml?raw';
import App from '../App';

// The app has no client router: / is the only page, and the legacy URLs are
// redirected by Netlify before the bundle loads. So there are two things worth
// guarding - that the front door still renders, and that those 301s still exist
// in netlify.toml (deleting them would silently break every old inbound link).
describe('Front door', () => {
    it('renders the portfolio hero', async () => {
        render(<App />);

        expect(await screen.findByText(/PORTFOLIO · SINGAPORE/)).toBeInTheDocument();
    });

    it('supports mobile navigation toggle and interaction', async () => {
        const user = userEvent.setup();
        render(<App />);

        const toggle = screen.getByRole('button', { name: /open navigation menu/i });
        expect(toggle).toHaveAttribute('aria-expanded', 'false');

        // Open menu
        await user.click(toggle);
        expect(screen.getByRole('dialog', { name: /mobile navigation/i })).toBeInTheDocument();
        expect(screen.getByRole('button', { name: /close navigation menu/i })).toHaveAttribute(
            'aria-expanded',
            'true'
        );

        // Close menu by clicking a mobile link
        const mobileLinks = screen.getAllByRole('link', { name: /work/i });
        const mobileWorkLink = mobileLinks[mobileLinks.length - 1];
        await user.click(mobileWorkLink);
        expect(
            screen.queryByRole('dialog', { name: /mobile navigation/i })
        ).not.toBeInTheDocument();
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
