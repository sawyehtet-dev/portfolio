import type { Post } from '../types';

// Every markdown file in content/posts/ is one blog post. The file name is the
// URL slug (content/posts/my-post.md -> /blog/my-post/) and the header block at
// the top carries the title and date: see src/site/posts-markdown.ts.
// ponytail: every post's HTML ships in the one main bundle. Fine for tens of
// posts; switch to a lazy glob per post page if the bundle grows past that.
const files = import.meta.glob<Post>('../../content/posts/*.md', {
    eager: true,
    import: 'default',
});

/** Newest first. Empty until the first post is written. */
export const POSTS: Post[] = Object.values(files).sort((a, b) => b.date.localeCompare(a.date));

const formatDate = (date: string, options: Intl.DateTimeFormatOptions) =>
    new Date(`${date}T00:00:00Z`).toLocaleDateString('en-GB', { ...options, timeZone: 'UTC' });

/** "20 November 2026", for the post page. */
export const postDate = (post: Post) =>
    formatDate(post.date, { day: 'numeric', month: 'long', year: 'numeric' });

/** "November 2026", for the home list. */
export const postMonth = (post: Post) => formatDate(post.date, { month: 'long', year: 'numeric' });
