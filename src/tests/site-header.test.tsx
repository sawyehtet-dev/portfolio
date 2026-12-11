import { render, screen } from '@testing-library/react';
import { afterEach, describe, expect, it } from 'vitest';
import App from '../App';

const visit = (path: string) => {
    window.history.pushState({}, '', path);
    return render(<App />);
};

afterEach(() => window.history.pushState({}, '', '/'));

describe('Header', () => {
    it('renders the name as the home h1 linking home, with no theme switch', () => {
        visit('/');

        expect(screen.getByRole('heading', { level: 1, name: 'Saw Ye Htet' })).toBeInTheDocument();
        expect(screen.getByRole('link', { name: 'Saw Ye Htet' })).toHaveAttribute('href', '/');

        // Light and dark follow the OS, as on darioamodei.com: no switch.
        expect(screen.queryByRole('button', { name: /switch/i })).not.toBeInTheDocument();
    });

    it('has no Contents list on any page: none is long enough to need one', () => {
        for (const path of ['/', '/projects/tokey/', '/experience/']) {
            const { unmount } = visit(path);
            expect(screen.queryByRole('navigation', { name: 'Contents' })).not.toBeInTheDocument();
            unmount();
        }
    });
});

describe('Privacy Policy', () => {
    it('leaves the Privacy policy link off the home page, like darioamodei.com', () => {
        visit('/');
        expect(screen.queryByRole('link', { name: 'Privacy policy' })).not.toBeInTheDocument();
    });

    it('renders Privacy policy link in the project page footer', () => {
        visit('/projects/job-helper/');
        const projectPrivacyLink = screen.getByRole('link', { name: 'Privacy policy' });
        expect(projectPrivacyLink).toHaveAttribute('href', '/privacy-policy/');
    });

    it('renders the Privacy policy page with clear information and contact link', () => {
        visit('/privacy-policy');

        expect(
            screen.getByRole('heading', { level: 1, name: 'Privacy policy' })
        ).toBeInTheDocument();
        expect(screen.getByText(/respect your privacy/i)).toBeInTheDocument();
        expect(screen.getByText(/plausible analytics/i)).toBeInTheDocument();
        expect(screen.getByText(/formspree/i)).toBeInTheDocument();
        // No footer here: it would only link back to this page.
        expect(screen.queryByRole('link', { name: 'Privacy policy' })).not.toBeInTheDocument();
        expect(screen.getByRole('link', { name: 'email me' })).toHaveAttribute(
            'href',
            'mailto:sawyehtet.dev@gmail.com'
        );
    });
});
