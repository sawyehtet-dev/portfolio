import { useEffect, useRef, useState } from 'react';
import { PROFILE } from '../config/profile';
import { getInitialTheme, applyTheme, Theme } from '../utils/theme';
import { SunIcon, MoonIcon, MenuIcon, CloseIcon, ArrowUpRight } from '../components/Icons';

const NAV_LINKS = [
    { href: '#work', label: 'Work' },
    { href: '#experience', label: 'Experience' },
    { href: '#skills', label: 'Skills' },
    { href: '#contact', label: 'Contact' },
];

function ThemeToggle() {
    const [theme, setTheme] = useState<Theme>(getInitialTheme);
    // The prerender runs in Node, where getInitialTheme() can only answer
    // 'light'. A visitor who prefers dark gets the right colours (the inline
    // script in index.html sets data-theme before first paint) but would get a
    // moon icon and a "Switch to dark mode" label baked into the HTML until
    // hydration corrected them. The icon is withheld until mount instead; the
    // button is a fixed 36px square, so nothing shifts.
    const [isMounted, setMounted] = useState(false);

    useEffect(() => {
        // Sync with attribute on mount
        const current = getInitialTheme();
        setTheme(current);
        applyTheme(current);
        setMounted(true);

        // Listen for storage events (e.g. user changes theme in another tab)
        const handleStorage = (e: StorageEvent) => {
            if (e.key === 'theme' && (e.newValue === 'dark' || e.newValue === 'light')) {
                setTheme(e.newValue);
                applyTheme(e.newValue);
            }
        };

        window.addEventListener('storage', handleStorage);
        return () => window.removeEventListener('storage', handleStorage);
    }, []);

    const toggleTheme = () => {
        const nextTheme: Theme = theme === 'light' ? 'dark' : 'light';
        setTheme(nextTheme);
        applyTheme(nextTheme);
    };

    const label = isMounted
        ? `Switch to ${theme === 'light' ? 'dark' : 'light'} mode`
        : 'Switch colour theme';

    return (
        <button
            type="button"
            className="ed-theme-toggle"
            onClick={toggleTheme}
            aria-label={label}
            title={label}
        >
            {isMounted && (theme === 'dark' ? <SunIcon /> : <MoonIcon />)}
        </button>
    );
}

export function Nav() {
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const panelRef = useRef<HTMLDivElement>(null);
    const toggleRef = useRef<HTMLButtonElement>(null);

    useEffect(() => {
        if (!isMenuOpen) return;

        const panel = panelRef.current;
        const focusables = () =>
            panel
                ? Array.from(
                      panel.querySelectorAll<HTMLElement>('a[href], button:not([disabled])')
                  )
                : [];

        // The panel claims aria-modal, so focus has to start inside it and stay
        // there: without this, Tab walks straight into the page behind it.
        focusables()[0]?.focus();

        const handleKeyDown = (e: KeyboardEvent) => {
            if (e.key === 'Escape') {
                setIsMenuOpen(false);
                return;
            }
            if (e.key !== 'Tab') return;

            const items = focusables();
            if (items.length === 0) return;

            const first = items[0];
            const last = items[items.length - 1];
            const active = document.activeElement;
            const isOutside = !panel?.contains(active);

            if (e.shiftKey && (active === first || isOutside)) {
                e.preventDefault();
                last.focus();
            } else if (!e.shiftKey && (active === last || isOutside)) {
                e.preventDefault();
                first.focus();
            }
        };

        const prevOverflow = document.body.style.overflow;
        document.body.style.overflow = 'hidden';
        window.addEventListener('keydown', handleKeyDown);

        return () => {
            document.body.style.overflow = prevOverflow;
            window.removeEventListener('keydown', handleKeyDown);
            // Hand focus back to the control that opened the panel. On a
            // resize-close the toggle is display:none and this is a no-op.
            toggleRef.current?.focus();
        };
    }, [isMenuOpen]);

    useEffect(() => {
        const handleResize = () => {
            if (window.innerWidth >= 640) {
                setIsMenuOpen(false);
            }
        };
        window.addEventListener('resize', handleResize);
        return () => window.removeEventListener('resize', handleResize);
    }, []);

    const closeMenu = () => setIsMenuOpen(false);

    return (
        <header className="ed-nav">
            <div className="ed-nav-inner ed-container">
                <a className="ed-wordmark" href="#top" onClick={closeMenu}>
                    {PROFILE.name}
                </a>
                <div className="ed-nav-right">
                    <nav className="ed-nav-links" aria-label="Primary navigation">
                        {NAV_LINKS.map(link => (
                            <a key={link.href} className="ed-nav-link" href={link.href}>
                                {link.label}
                            </a>
                        ))}
                    </nav>
                    <ThemeToggle />
                    <button
                        ref={toggleRef}
                        type="button"
                        className="ed-menu-toggle"
                        onClick={() => setIsMenuOpen(prev => !prev)}
                        aria-expanded={isMenuOpen}
                        aria-controls="ed-mobile-menu"
                        aria-label={isMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
                    >
                        {isMenuOpen ? <CloseIcon /> : <MenuIcon />}
                    </button>
                </div>
            </div>

            {isMenuOpen && (
                <div
                    ref={panelRef}
                    id="ed-mobile-menu"
                    className="ed-mobile-menu"
                    role="dialog"
                    aria-modal="true"
                    aria-label="Mobile navigation"
                >
                    <div
                        className="ed-mobile-menu-backdrop"
                        onClick={closeMenu}
                        aria-hidden="true"
                    />
                    <div className="ed-mobile-menu-panel">
                        <nav className="ed-mobile-nav-links" aria-label="Mobile navigation links">
                            {NAV_LINKS.map((link, idx) => (
                                <a
                                    key={link.href}
                                    className="ed-mobile-nav-link"
                                    href={link.href}
                                    onClick={closeMenu}
                                >
                                    <span className="ed-mobile-nav-num">0{idx + 1}</span>
                                    <span className="ed-mobile-nav-label">{link.label}</span>
                                </a>
                            ))}
                        </nav>
                        <div className="ed-mobile-menu-footer">
                            <a
                                className="ed-btn ed-btn-secondary ed-mobile-resume-btn"
                                href={PROFILE.resumePath}
                                target="_blank"
                                rel="noopener noreferrer"
                                onClick={closeMenu}
                            >
                                <span>Résumé (PDF)</span>
                                <ArrowUpRight className="ed-btn-icon" size={14} />
                            </a>
                        </div>
                    </div>
                </div>
            )}
        </header>
    );
}
