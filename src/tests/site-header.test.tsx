import { render, screen, fireEvent } from '@testing-library/react';
import { afterEach, describe, expect, it, vi } from 'vitest';
import App from '../App';

const visit = (path: string) => {
    window.history.pushState({}, '', path);
    return render(<App />);
};

afterEach(() => window.history.pushState({}, '', '/'));

describe('Editorial Header & Clean Reading Layout', () => {
    it('renders the wordmark link home and theme toggle on the home page', () => {
        visit('/');

        const heading = screen.getByRole('heading', { level: 1, name: 'Saw Ye Htet' });
        expect(heading).toBeInTheDocument();
        const homeLink = screen.getByRole('link', { name: 'Saw Ye Htet' });
        expect(homeLink).toHaveAttribute('href', '/');

        const themeToggle = screen.getByRole('button', { name: /switch/i });
        expect(themeToggle).toBeInTheDocument();

        // Option 1 minimalism: no extra header nav links or TOC
        expect(
            screen.queryByRole('button', { name: /table of contents/i })
        ).not.toBeInTheDocument();
    });

    it('renders the wordmark link home and theme toggle on project pages without TOC or margin notes', () => {
        visit('/projects/tokey/');

        const homeLink = screen.getByRole('link', { name: 'Saw Ye Htet' });
        expect(homeLink).toHaveAttribute('href', '/');

        const themeToggle = screen.getByRole('button', { name: /switch/i });
        expect(themeToggle).toBeInTheDocument();

        // Ensure TOC toggle and sidenote buttons are absent for a distraction-free layout
        expect(
            screen.queryByRole('button', { name: /table of contents/i })
        ).not.toBeInTheDocument();
        expect(screen.queryByRole('button', { name: /note/i })).not.toBeInTheDocument();
    });

    it('toggles dark and light mode on theme button click', () => {
        visit('/');

        const themeToggle = screen.getByRole('button', { name: /switch/i });
        fireEvent.click(themeToggle);

        // Document element reflects theme update
        expect(document.documentElement.getAttribute('data-theme')).toBe('dark');
    });

    it('saves a theme only once the visitor picks one, so the OS setting keeps applying until then', () => {
        localStorage.clear();
        document.documentElement.setAttribute('data-theme', 'light');
        visit('/');

        expect(localStorage.getItem('theme')).toBeNull();

        fireEvent.click(screen.getByRole('button', { name: /switch/i }));
        expect(localStorage.getItem('theme')).toBe('dark');
    });
});

describe('Back to Top & Privacy Policy', () => {
    it('renders Back to top link on project pages that scrolls to top on click', () => {
        const scrollToSpy = vi.fn();
        window.scrollTo = scrollToSpy;

        visit('/projects/mood-palette/');

        const backToTop = screen.getByRole('link', { name: 'Back to top' });
        expect(backToTop).toBeInTheDocument();
        expect(backToTop).toHaveAttribute('href', '#top');

        fireEvent.click(backToTop);
        expect(scrollToSpy).toHaveBeenCalledWith({ top: 0, behavior: 'smooth' });
    });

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
        expect(screen.getByText(/analytics:/i)).toBeInTheDocument();
        expect(screen.getByText(/contact:/i)).toBeInTheDocument();
        expect(screen.getByRole('link', { name: 'reach out' })).toHaveAttribute(
            'href',
            'mailto:sawyehtet.dev@gmail.com'
        );
    });
});
