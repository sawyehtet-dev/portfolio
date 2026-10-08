import { renderToStaticMarkup } from 'react-dom/server';
import { Site } from './site/Site';
import { matchRoute, routeMeta, type RouteMeta } from './site/routes';

export { ROUTE_PATHS } from './site/routes';

// Build-time prerender of every page, written to dist/<path>/index.html by
// scripts/prerender.mjs. The client boots with createRoot, which replaces this
// markup outright - switching to hydrateRoot would make mismatches matter.
export function render(path: string): { html: string; meta: RouteMeta | null } {
    const route = matchRoute(path);
    return { html: renderToStaticMarkup(<Site route={route} />), meta: routeMeta(route) };
}
