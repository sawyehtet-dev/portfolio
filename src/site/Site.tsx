import './editorial.css';
import type { Route } from './routes';
import { Nav } from './Nav';
import { Footer } from './sections/Footer';
import { HomePage } from './pages/HomePage';
import { ProjectPage } from './pages/ProjectPage';
import { ExperiencePage } from './pages/ExperiencePage';
import { ContactPage } from './pages/ContactPage';

function Page({ route }: { route: Route }) {
    switch (route.page) {
        case 'home':
            return <HomePage />;
        case 'project':
            return <ProjectPage project={route.project} />;
        case 'experience':
            return <ExperiencePage />;
        case 'contact':
            return <ContactPage />;
        case 'not-found':
            // Production never gets here: Netlify answers unknown paths with the
            // static 404.html before any JS loads. This covers the dev server,
            // which serves index.html for every path.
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
    return (
        <div className="ed">
            <Nav isHome={route.page === 'home'} />
            <main id="main-content">
                <Page route={route} />
            </main>
            <Footer />
        </div>
    );
}
