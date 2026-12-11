import { Component, type ReactNode, type ErrorInfo } from 'react';

interface Props {
    children: ReactNode;
}

interface State {
    hasError: boolean;
}

// The site's colour tokens from editorial.css, which follow the OS light or
// dark setting. The fallbacks (the light values) keep the screen readable even
// if the stylesheet failed to load.
const palette = {
    paper: 'var(--paper, #f5f4ee)',
    ink: 'var(--ink, #141413)',
    ink3: 'var(--ink-3, #5e5d59)',
};

const SERIF = "'Merriweather', Georgia, 'Times New Roman', serif";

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

        return (
            <div
                style={{
                    position: 'fixed',
                    inset: 0,
                    overflowY: 'auto',
                    background: palette.paper,
                    color: palette.ink,
                    fontFamily: SERIF,
                    fontSize: '1.125rem',
                    fontWeight: 'var(--weight-regular, 360)',
                    lineHeight: 1.8,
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
                                fontWeight: 'var(--weight-semibold, 700)',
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
                                fontWeight: 'var(--weight-semibold, 700)',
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
                                    borderRadius: 8,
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
