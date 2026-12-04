import { PROJECTS } from '../config/editorial-data';
import { POSTS } from '../config/posts';
import type { Post, Project } from '../types';

// Every page is a real URL with its own prerendered HTML file
// (scripts/prerender.mjs writes dist/<path>/index.html), and links between them
// are plain <a href> full page loads, as on darioamodei.com. So "routing" is
// just this lookup, run once on load by App and once per path by the prerender.
export type Route =
    | { page: 'home' }
    | { page: 'project'; project: Project }
    | { page: 'post'; post: Post }
    | { page: 'experience' }
    | { page: 'contact' }
    | { page: 'privacy-policy' }
    | { page: 'not-found' };

// Every page path ends in a slash. Each page is a folder holding index.html, and
// Netlify 301s /projects/x to /projects/x/, so the slash form is the real URL:
// links, canonical tags and the sitemap must all use it or each one is a redirect.
export const projectPath = (project: Project) => `/projects/${project.id}/`;
export const postPath = (post: Post) => `/blog/${post.slug}/`;

/** Every path the prerender bakes and the sitemap lists. */
export const ROUTE_PATHS = [
    '/',
    ...PROJECTS.map(projectPath),
    ...POSTS.map(postPath),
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

    const post = POSTS.find(p => postPath(p) === path);
    if (post) return { page: 'post', post };

    return { page: 'not-found' };
}

export interface RouteMeta {
    title: string;
    description: string;
    ogType?: 'website' | 'article';
    ogImageAlt?: string;
    jsonLd?: Record<string, unknown>;
}

function summarizeMeta(text: string, maxLength = 165): string {
    if (text.length <= maxLength) return text;
    const slice = text.slice(0, maxLength + 1);
    const sentenceEnd = Math.max(
        slice.lastIndexOf('. '),
        slice.lastIndexOf('! '),
        slice.lastIndexOf('? ')
    );
    if (sentenceEnd >= 60) return slice.slice(0, sentenceEnd + 1);
    const wordEnd = slice.lastIndexOf(' ');
    return `${(wordEnd > 0 ? slice.slice(0, wordEnd) : text.slice(0, maxLength - 3)).trimEnd()}...`;
}

/**
 * Head tags for a prerendered page. Null for the home page, whose title and
 * description are written by hand in index.html.
 */
export function routeMeta(route: Route): RouteMeta | null {
    switch (route.page) {
        case 'project':
            return {
                title: `${route.project.title} - Saw Ye Htet`,
                description: summarizeMeta(route.project.summary),
                ogImageAlt: `${route.project.title} - ${route.project.subtitle}`,
                jsonLd: {
                    '@context': 'https://schema.org',
                    '@type': 'CreativeWork',
                    name: route.project.title,
                    description: route.project.summary,
                    url: `https://sawyehtet.com${projectPath(route.project)}`,
                    author: {
                        '@type': 'Person',
                        name: 'Saw Ye Htet',
                        url: 'https://sawyehtet.com',
                    },
                    keywords: route.project.tools.join(', '),
                },
            };
        case 'post':
            return {
                title: `${route.post.title} - Saw Ye Htet`,
                description: summarizeMeta(route.post.description),
                ogType: 'article',
                ogImageAlt: `${route.post.title} - Saw Ye Htet`,
                jsonLd: {
                    '@context': 'https://schema.org',
                    '@type': 'BlogPosting',
                    headline: route.post.title,
                    description: route.post.description,
                    datePublished: route.post.date,
                    url: `https://sawyehtet.com${postPath(route.post)}`,
                    author: {
                        '@type': 'Person',
                        name: 'Saw Ye Htet',
                        url: 'https://sawyehtet.com',
                    },
                },
            };
        case 'experience':
            return {
                title: 'Experience - Saw Ye Htet',
                description:
                    'Work experience, education, and skills of Saw Ye Htet, a software engineer in Singapore.',
                ogImageAlt: 'Experience, education, and skills - Saw Ye Htet',
            };
        case 'contact':
            return {
                title: 'Contact - Saw Ye Htet',
                description: 'Email address and a contact form for Saw Ye Htet.',
                ogImageAlt: 'Contact Saw Ye Htet - Software Engineer',
            };
        case 'privacy-policy':
            return {
                title: 'Privacy policy - Saw Ye Htet',
                description: 'Privacy policy and data collection practices for Saw Ye Htet.',
                ogImageAlt: 'Privacy policy - Saw Ye Htet',
            };
        default:
            return null;
    }
}
