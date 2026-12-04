import { marked, Renderer } from 'marked';
import type { Plugin } from 'vite';

// Build-time only: imported by vite.config.js and vitest.config.js, never by
// the app. The browser receives each post as ready-made HTML, so the markdown
// parser stays out of the client bundle.

/** One blog post, built from a markdown file in content/posts/. */
export interface Post {
    /** URL slug, taken from the file name: the post lives at /blog/<slug>/. */
    slug: string;
    title: string;
    subtitle?: string;
    /** YYYY-MM-DD. */
    date: string;
    /** Text for search results and link previews. */
    description: string;
    /** The post body, already rendered from markdown at build time. */
    html: string;
}

/**
 * Turns one markdown file into a Post. The file starts with a small header:
 *
 *   ---
 *   title: What I learned shipping a browser extension
 *   date: 2026-11-20
 *   subtitle: Optional italic line under the title
 *   description: Optional text for search results and link previews
 *   ---
 *
 * A missing title or a date that is not YYYY-MM-DD fails the build, so a
 * half-written header never ships as a page titled "undefined".
 */
export function parsePost(source: string, slug: string): Post {
    const match = /^---\r?\n([\s\S]*?)\r?\n---\r?\n?/.exec(source);
    if (!match) throw new Error(`Post "${slug}": no header block between --- lines`);

    const header: Record<string, string> = {};
    for (const line of match[1].split(/\r?\n/)) {
        const colon = line.indexOf(':');
        if (colon === -1) continue;
        const value = line.slice(colon + 1).trim();
        header[line.slice(0, colon).trim()] = value.replace(/^(["'])(.*)\1$/, '$2');
    }

    const { title, date, subtitle, description } = header;
    if (!title) throw new Error(`Post "${slug}": header needs a title`);
    if (!isValidIsoDate(date)) {
        throw new Error(`Post "${slug}": header needs a date like 2026-11-20`);
    }

    const renderer = new Renderer();
    const defaultLink = renderer.link.bind(renderer);
    renderer.link = function (token) {
        const html = defaultLink(token);
        if (token.href && /^https?:\/\//i.test(token.href)) {
            return html.replace('<a ', '<a target="_blank" rel="noopener noreferrer" ');
        }
        return html;
    };

    return {
        slug,
        title,
        date: date!,
        ...(subtitle ? { subtitle } : {}),
        description: description || subtitle || title,
        html: marked.parse(source.slice(match[0].length), { async: false, renderer }),
    };
}

function isValidIsoDate(date?: string): boolean {
    if (!date || !/^\d{4}-\d{2}-\d{2}$/.test(date)) return false;
    const [year, month, day] = date.split('-').map(Number);
    const parsed = new Date(Date.UTC(year, month - 1, day));
    return (
        parsed.getUTCFullYear() === year &&
        parsed.getUTCMonth() + 1 === month &&
        parsed.getUTCDate() === day
    );
}

/** Lets `import post from './x.md'` return a Post. The file name is the URL slug. */
export function postsPlugin(): Plugin {
    return {
        name: 'posts-markdown',
        transform(code, id) {
            if (!id.endsWith('.md')) return null;
            const fileName = id.split(/[/\\]/).pop() ?? id;
            const slug = fileName.slice(0, -'.md'.length);
            const post = parsePost(code, slug);
            return { code: `export default ${JSON.stringify(post)};`, map: null };
        },
    };
}
