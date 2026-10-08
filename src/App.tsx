import { ErrorBoundary } from './components/ErrorBoundary';
import { Site } from './site/Site';
import { matchRoute } from './site/routes';

// No client router: every page is its own prerendered HTML file and links are
// full page loads, so the path is read once here. Legacy URLs (/work,
// /writing, /blog) are 301'd by Netlify and unknown paths get the static
// 404.html - see netlify.toml.
function App() {
    return (
        <ErrorBoundary>
            <Site route={matchRoute(window.location.pathname)} />
        </ErrorBoundary>
    );
}

export default App;
