import { PROJECTS } from '../config/editorial-data';
import type { Project } from '../types';

// Every page is a real URL with its own prerendered HTML file
// (scripts/prerender.mjs writes dist/<path>/index.html), and links between them
// are plain <a href> full page loads, as on darioamodei.com. So "routing" is
// just this lookup, run once on load by App and once per path by the prerender.
export type Route =
    | { page: 'home' }
    | { page: 'project'; project: Project }
    | { page: 'experience' }
    | { page: 'contact' }
    | { page: 'not-found' };

export const projectPath = (project: Project) => `/projects/${project.id}`;

/** Every path the prerender bakes and the sitemap lists. */
export const ROUTE_PATHS = ['/', ...PROJECTS.map(projectPath), '/experience', '/contact'];

export function matchRoute(pathname: string): Route {
    // Netlify serves /projects/x and /projects/x/ from the same file.
    const path = pathname.length > 1 ? pathname.replace(/\/+$/, '') : pathname;

    if (path === '/') return { page: 'home' };
    if (path === '/experience') return { page: 'experience' };
    if (path === '/contact') return { page: 'contact' };

    const project = PROJECTS.find(p => projectPath(p) === path);
    if (project) return { page: 'project', project };

    return { page: 'not-found' };
}

export interface RouteMeta {
    title: string;
    description: string;
}

/**
 * Head tags for a prerendered page. Null for the home page, whose title and
 * description are written by hand in index.html.
 */
export function routeMeta(route: Route): RouteMeta | null {
    switch (route.page) {
        case 'project':
            return {
                title: `${route.project.title}: ${route.project.subtitle} - Saw Ye Htet`,
                description: route.project.summary,
            };
        case 'experience':
            return {
                title: 'Experience - Saw Ye Htet',
                description:
                    'Work experience, education, and skills of Saw Ye Htet, a software engineer in Singapore.',
            };
        case 'contact':
            return {
                title: 'Contact - Saw Ye Htet',
                description: 'Email, social links, and a contact form for Saw Ye Htet.',
            };
        default:
            return null;
    }
}
