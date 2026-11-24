import { renderToString } from 'react-dom/server';
import { POSTS } from './config/posts';
import { Site } from './site/Site';
import { matchRoute, postPath, routeMeta, type RouteMeta } from './site/routes';

export { ROUTE_PATHS } from './site/routes';
export const ROUTE_LASTMOD: Record<string, string> = Object.fromEntries(
    POSTS.map(post => [postPath(post), post.date])
);

// Build-time prerender of every page, written to dist/<path>/index.html by
// scripts/prerender.mjs. Uses renderToString so the client can hydrate with
// hydrateRoot instead of tearing down and rebuilding the prerendered DOM.
export function render(path: string): { html: string; meta: RouteMeta | null } {
    const route = matchRoute(path);
    return { html: renderToString(<Site route={route} />), meta: routeMeta(route) };
}
