import { useEffect, useState } from 'react';
import { PROFILE } from '../config/profile';
import { getInitialTheme, applyTheme, showTheme, Theme } from '../utils/theme';

function ThemeToggle() {
    const [theme, setTheme] = useState<Theme>(getInitialTheme);
    const [isMounted, setMounted] = useState(false);

    useEffect(() => {
        const current = getInitialTheme();
        setTheme(current);
        showTheme(current);
        setMounted(true);

        const handleStorage = (e: StorageEvent) => {
            if (e.key === 'theme' && (e.newValue === 'dark' || e.newValue === 'light')) {
                setTheme(e.newValue);
                showTheme(e.newValue);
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
        />
    );
}

// As on darioamodei.com: the name, which always leads home, and the theme
// switch. Relative on desktop (scrolls away), sticky on mobile and tablet (<= 991px).
// The name is the page's h1 on the home page only; elsewhere the page title is the h1.
export function Nav({ isHome }: { isHome: boolean }) {
    const NameTag = isHome ? 'h1' : 'p';

    return (
        <header id="top" className="ed-nav">
            <div className="ed-nav-inner ed-container">
                <NameTag className={isHome ? 'ed-wordmark' : 'ed-wordmark ed-wordmark-link'}>
                    <a href="/">{PROFILE.name}</a>
                </NameTag>
                <ThemeToggle />
            </div>
        </header>
    );
}
