import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { POSTS } from '../config/posts';
import { HomePage } from '../site/pages/HomePage';
import { PostPage } from '../site/pages/PostPage';
import { parsePost } from '../site/posts-markdown';
import { matchRoute, postPath } from '../site/routes';

// A post is a markdown file with a small header. Worth guarding: the header
// parser (a bad header must fail the build, not ship a page titled
// "undefined"), the post page, and the home list, which stays hidden until the
// first post exists.
const source = `---
title: "Shipping a browser extension"
date: 2026-11-20
subtitle: What the store reviews taught me
---

First paragraph with a [link](https://example.com).

## A heading

- one
- two
`;

describe('parsePost', () => {
    it('reads the header and renders the body to HTML', () => {
        const post = parsePost(source, 'shipping-an-extension');

        expect(post).toMatchObject({
            slug: 'shipping-an-extension',
            title: 'Shipping a browser extension',
            date: '2026-11-20',
            subtitle: 'What the store reviews taught me',
            // Falls back to the subtitle when the header has no description.
            description: 'What the store reviews taught me',
        });
        expect(post.html).toContain(
            '<a target="_blank" rel="noopener noreferrer" href="https://example.com">link</a>'
        );
        expect(post.html).toContain('<h2>A heading</h2>');
        expect(post.html).toContain('<li>one</li>');
        expect(post.html).not.toContain('title:');
    });

    it.each([
        ['no header', 'Just text.'],
        ['no title', '---\ndate: 2026-11-20\n---\nText.'],
        ['no date', '---\ntitle: Hello\n---\nText.'],
        ['a date in the wrong shape', '---\ntitle: Hello\ndate: 20 Nov 2026\n---\nText.'],
        ['a date that does not exist', '---\ntitle: Hello\ndate: 2026-13-40\n---\nText.'],
        ['an impossible calendar date', '---\ntitle: Hello\ndate: 2026-02-31\n---\nText.'],
    ])('fails the build on %s', (_case, bad) => {
        expect(() => parsePost(bad, 'bad')).toThrow(/Post "bad"/);
    });
});

describe('Blog pages', () => {
    const post = parsePost(source, 'shipping-an-extension');

    it('renders a post with its title as the h1, the date, and the body', () => {
        render(<PostPage post={post} />);

        expect(
            screen.getByRole('heading', { level: 1, name: 'Shipping a browser extension' })
        ).toBeInTheDocument();
        expect(screen.getByText('20 November 2026')).toHaveAttribute('datetime', '2026-11-20');
        expect(screen.getByRole('heading', { level: 2, name: 'A heading' })).toBeInTheDocument();
        expect(screen.getByRole('link', { name: 'All posts' })).toHaveAttribute('href', '/');
    });

    it('shows the Blog list on home only when there are posts', () => {
        render(<HomePage />);

        const heading = screen.queryByRole('heading', { name: 'Blog' });
        if (POSTS.length === 0) {
            expect(heading).not.toBeInTheDocument();
        } else {
            expect(heading).toBeInTheDocument();
            expect(screen.getByRole('link', { name: POSTS[0].title })).toHaveAttribute(
                'href',
                postPath(POSTS[0])
            );
        }
    });

    it('gives every post its own page under /blog/', () => {
        for (const p of POSTS) {
            expect(matchRoute(postPath(p))).toEqual({ page: 'post', post: p });
        }
        expect(matchRoute('/blog/nope/').page).toBe('not-found');
    });
});
