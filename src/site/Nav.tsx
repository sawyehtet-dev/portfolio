import { useEffect, useState } from 'react';
import { PROFILE } from '../config/profile';
import { getInitialTheme, applyTheme, Theme } from '../utils/theme';

function ThemeToggle() {
    const [theme, setTheme] = useState<Theme>(getInitialTheme);
    // The prerender runs in Node, where getInitialTheme() can only answer
    // 'light'. A visitor who prefers dark gets the right colours and the right
    // switch position (both read data-theme, which the inline script in
    // index.html sets before first paint), but would get a "Switch to dark
    // mode" label baked into the HTML until hydration corrected it. The label
    // stays neutral until mount instead.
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
        />
    );
}

// As on darioamodei.com: the name, which always leads home, and the theme
// switch. No section links; the home page is a short index and every item on it
// is its own page. The name is the page's h1 on the home page only; elsewhere
// the page title is the h1.
export function Nav({ isHome }: { isHome: boolean }) {
    const NameTag = isHome ? 'h1' : 'p';

    return (
        <header className="ed-nav" id="top">
            <div className="ed-nav-inner ed-container">
                <NameTag className="ed-wordmark">
                    <a href="/">{PROFILE.name}</a>
                </NameTag>
                <ThemeToggle />
            </div>
        </header>
    );
}
