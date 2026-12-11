import './editorial.css';
import type { Route } from './routes';
import { Nav } from './Nav';
import { Footer } from './sections/Footer';
import { HomePage } from './pages/HomePage';
import { ProjectPage } from './pages/ProjectPage';
import { PostPage } from './pages/PostPage';
import { ExperiencePage } from './pages/ExperiencePage';
import { ContactPage } from './pages/ContactPage';
import { PrivacyPolicyPage } from './pages/PrivacyPolicyPage';

function Page({ route }: { route: Route }) {
    switch (route.page) {
        case 'home':
            return <HomePage />;
        case 'project':
            return <ProjectPage project={route.project} />;
        case 'post':
            return <PostPage post={route.post} />;
        case 'experience':
            return <ExperiencePage />;
        case 'contact':
            return <ContactPage />;
        case 'privacy-policy':
            return <PrivacyPolicyPage />;
        case 'not-found':
            return (
                <div className="ed-container ed-post">
                    <h1 className="ed-post-title">Page not found</h1>
                    <p>
                        <a href="/">Go to the home page</a>.
                    </p>
                </div>
            );
    }
}

export function Site({ route }: { route: Route }) {
    const isHome = route.page === 'home';

    return (
        <div className="ed">
            <Nav isHome={isHome} />
            <main id="main-content">
                <Page route={route} />
            </main>
            {isHome ? (
                <Footer />
            ) : (
                // The privacy page carries no footer: it would only link to itself.
                route.page !== 'privacy-policy' && (
                    <footer className="ed-footer ed-footer-center">
                        <p>
                            <a href="/privacy-policy/">Privacy policy</a>
                        </p>
                    </footer>
                )
            )}
        </div>
    );
}
