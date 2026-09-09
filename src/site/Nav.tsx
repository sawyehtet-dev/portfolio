import { useEffect, useState } from 'react';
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

    useEffect(() => {
        // Sync with attribute on mount
        const current = getInitialTheme();
        setTheme(current);
        applyTheme(current);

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

    return (
        <button
            type="button"
            className="ed-theme-toggle"
            onClick={toggleTheme}
            aria-label={`Switch to ${theme === 'light' ? 'dark' : 'light'} mode`}
            title={`Switch to ${theme === 'light' ? 'dark' : 'light'} mode`}
        >
            {theme === 'dark' ? <SunIcon /> : <MoonIcon />}
        </button>
    );
}

export function Nav() {
    const [isMenuOpen, setIsMenuOpen] = useState(false);

    useEffect(() => {
        if (!isMenuOpen) return;

        const handleKeyDown = (e: KeyboardEvent) => {
            if (e.key === 'Escape') {
                setIsMenuOpen(false);
            }
        };

        const prevOverflow = document.body.style.overflow;
        document.body.style.overflow = 'hidden';
        window.addEventListener('keydown', handleKeyDown);

        return () => {
            document.body.style.overflow = prevOverflow;
            window.removeEventListener('keydown', handleKeyDown);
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
