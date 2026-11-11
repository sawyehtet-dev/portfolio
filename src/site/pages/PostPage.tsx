import { POSTS, postDate } from '../../config/posts';
import type { Post } from '../../types';
import { BackToTop } from '../../components/BackToTop';
import { postPath } from '../routes';

/**
 * One blog post, set like a project page: big title, optional italic dek, the
 * date as the quiet meta line, then the prose.
 */
export function PostPage({ post }: { post: Post }) {
    // POSTS is newest first, so the newer post sits one place earlier.
    const index = POSTS.indexOf(post);
    const newer = POSTS[index - 1];
    const older = POSTS[index + 1];

    return (
        <article className="ed-container ed-post">
            <header className="ed-post-head">
                <h1 className="ed-post-title">{post.title}</h1>
                {post.subtitle && <p className="ed-post-subtitle">{post.subtitle}</p>}
                <p className="ed-post-meta">
                    <time dateTime={post.date}>{postDate(post)}</time>
                </p>
            </header>

            {/* Trusted: the HTML is built from this repo's own markdown files. */}
            <div className="ed-prose" dangerouslySetInnerHTML={{ __html: post.html }} />

            <footer className="ed-post-foot">
                {newer && (
                    <p>
                        Newer post: <a href={postPath(newer)}>{newer.title}</a>
                    </p>
                )}
                {older && (
                    <p>
                        Older post: <a href={postPath(older)}>{older.title}</a>
                    </p>
                )}
                <p>
                    <a href="/">All posts</a>
                </p>
            </footer>

            <BackToTop />
        </article>
    );
}
