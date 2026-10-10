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
    | { page: 'privacy-policy' }
    | { page: 'not-found' };

// Every page path ends in a slash. Each page is a folder holding index.html, and
// Netlify 301s /projects/x to /projects/x/, so the slash form is the real URL:
// links, canonical tags and the sitemap must all use it or each one is a redirect.
export const projectPath = (project: Project) => `/projects/${project.id}/`;

/** Every path the prerender bakes and the sitemap lists. */
export const ROUTE_PATHS = [
    '/',
    ...PROJECTS.map(projectPath),
    '/experience/',
    '/contact/',
    '/privacy-policy/',
];

export function matchRoute(pathname: string): Route {
    // The dev server answers /x and /x/ alike, so match both forms here.
    const path = pathname.replace(/\/*$/, '/');

    if (path === '/') return { page: 'home' };
    if (path === '/experience/') return { page: 'experience' };
    if (path === '/contact/') return { page: 'contact' };
    if (path === '/privacy-policy/') return { page: 'privacy-policy' };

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
                description: 'Email address and a contact form for Saw Ye Htet.',
            };
        case 'privacy-policy':
            return {
                title: 'Privacy policy - Saw Ye Htet',
                description: 'Privacy policy and data collection practices for Saw Ye Htet.',
            };
        default:
            return null;
    }
}
