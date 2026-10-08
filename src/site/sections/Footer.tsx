// One quiet line: the design credit. The typography and layout follow
// darioamodei.com closely, so the site says so. No copyright, no back-to-top.
export function Footer() {
    return (
        <footer className="ed-footer">
            <p className="ed-footer-inner ed-container">
                Typography and layout after{' '}
                <a href="https://www.darioamodei.com" target="_blank" rel="noopener noreferrer">
                    darioamodei.com
                </a>
                . Built from scratch in React and TypeScript.
            </p>
        </footer>
    );
}
