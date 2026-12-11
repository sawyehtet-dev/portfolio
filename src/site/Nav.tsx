import { PROFILE } from '../config/profile';

// As on darioamodei.com: the name, which always leads home. Relative on
// desktop (scrolls away), sticky on tablets and phones (<= 991px). The name is
// the page's h1 on the home page only; elsewhere the page title is.
export function Nav({ isHome }: { isHome: boolean }) {
    const NameTag = isHome ? 'h1' : 'p';

    return (
        <header id="top" className="ed-nav">
            <div className="ed-nav-inner ed-container">
                <NameTag className="ed-wordmark">
                    <a href="/">{PROFILE.name}</a>
                </NameTag>
            </div>
        </header>
    );
}
