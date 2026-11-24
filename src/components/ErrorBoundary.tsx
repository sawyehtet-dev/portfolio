import { Component, type ReactNode, type ErrorInfo } from 'react';

interface Props {
    children: ReactNode;
}

interface State {
    hasError: boolean;
}

// Editorial palette (mirrors src/site/editorial.css), inlined so the boundary
// has no stylesheet dependency and renders correctly even if CSS failed to load.
const LIGHT_PALETTE = {
    paper: '#f4f1ea',
    ink: '#191918',
    ink3: '#5c5a54',
};

const DARK_PALETTE = {
    paper: '#171716',
    ink: '#efece4',
    ink3: '#aba89e',
};

const SERIF =
    "'Newsreader', 'Newsreader 24 Pt', Charter, 'Iowan Old Style', 'Times New Roman', Georgia, serif";

function isDarkMode(): boolean {
    if (typeof document !== 'undefined') {
        const attr = document.documentElement.getAttribute('data-theme');
        if (attr === 'dark') return true;
        if (attr === 'light') return false;
    }
    if (
        typeof window !== 'undefined' &&
        typeof window.matchMedia === 'function' &&
        window.matchMedia('(prefers-color-scheme: dark)').matches
    ) {
        return true;
    }
    return false;
}

// Wraps the whole router, so anything it catches has taken the page down and a
// reload is the only honest recovery. Don't add a Retry button - it re-throws.
export class ErrorBoundary extends Component<Props, State> {
    state: State = { hasError: false };

    static getDerivedStateFromError(): State {
        return { hasError: true };
    }

    componentDidCatch(error: Error, info: ErrorInfo) {
        console.error('[ErrorBoundary]', error, info.componentStack);
    }

    render() {
        if (!this.state.hasError) return this.props.children;

        const dark = isDarkMode();
        const palette = dark ? DARK_PALETTE : LIGHT_PALETTE;

        return (
            <div
                style={{
                    position: 'fixed',
                    inset: 0,
                    overflowY: 'auto',
                    background: palette.paper,
                    color: palette.ink,
                    fontFamily: SERIF,
                    fontSize: '1.25rem',
                    fontVariationSettings: "'opsz' 24",
                    lineHeight: 1.6,
                    padding: '0 20px',
                    boxSizing: 'border-box',
                }}
            >
                <div
                    style={{
                        maxWidth: 620,
                        margin: '0 auto',
                        paddingBottom: 40,
                    }}
                >
                    <header style={{ padding: '16px 0' }}>
                        <a
                            href="/"
                            style={{
                                fontSize: '1.44em',
                                fontWeight: 600,
                                lineHeight: 1,
                                textDecoration: 'none',
                                color: palette.ink,
                            }}
                        >
                            Saw Ye Htet
                        </a>
                    </header>
                    <main>
                        <h1
                            style={{
                                fontSize: '3.1em',
                                fontWeight: 700,
                                lineHeight: 1.1,
                                margin: '1.5rem 0 1.5rem',
                            }}
                        >
                            Something went wrong
                        </h1>
                        <p style={{ margin: '0 0 24px' }}>
                            The application encountered an unexpected error.
                        </p>
                        <div style={{ display: 'flex', gap: 16, alignItems: 'center' }}>
                            <button
                                type="button"
                                onClick={() => window.location.reload()}
                                style={{
                                    display: 'inline-flex',
                                    alignItems: 'center',
                                    justifyContent: 'center',
                                    padding: '8px 24px',
                                    minHeight: 44,
                                    background: palette.ink,
                                    color: palette.paper,
                                    border: `1px solid ${palette.ink}`,
                                    borderRadius: 4,
                                    cursor: 'pointer',
                                    fontFamily: 'inherit',
                                    fontSize: '1rem',
                                }}
                            >
                                Reload
                            </button>
                            <a
                                href="/"
                                style={{
                                    color: palette.ink3,
                                    textDecoration: 'underline',
                                    textUnderlineOffset: 2,
                                    fontSize: '1rem',
                                }}
                            >
                                Back to home
                            </a>
                        </div>
                    </main>
                </div>
            </div>
        );
    }
}
