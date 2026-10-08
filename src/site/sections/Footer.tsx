import { PROFILE } from '../../config/profile';

// Two quiet lines: copyright and a way back up, then the design credit. The
// typography and layout follow darioamodei.com closely, so the site says so.
export function Footer() {
    const year = new Date().getFullYear();

    return (
        <footer className="ed-footer">
            <div className="ed-footer-inner ed-container">
                <span>
                    © {year} {PROFILE.name} · Singapore
                </span>
                <a href="#top">Back to top</a>
                <p className="ed-footer-credit">
                    Typography and layout after{' '}
                    <a href="https://www.darioamodei.com" target="_blank" rel="noopener noreferrer">
                        darioamodei.com
                    </a>
                    . Built from scratch in React and TypeScript.
                </p>
            </div>
        </footer>
    );
}
