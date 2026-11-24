import { describe, it, expect, vi, beforeAll } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { renderToStaticMarkup } from 'react-dom/server';
import { LazyVideo } from '../components/LazyVideo';

// jsdom does not implement playback; the component only needs the call to be
// made and not to throw.
beforeAll(() => {
    vi.spyOn(HTMLMediaElement.prototype, 'play').mockImplementation(() => Promise.resolve());
});

describe('LazyVideo', () => {
    it('does not fetch or autoplay the video until the visitor asks', () => {
        const { container } = render(
            <LazyVideo src="/clip.mp4" poster="/clip.jpg" ariaLabel="Demo video for Tokey" />
        );

        const video = container.querySelector('video')!;
        // No src means no request: autoplaying four of these cost ~1.7 MB and
        // failed WCAG 2.2.2, since there was no way to stop them.
        expect(video).not.toHaveAttribute('src');
        expect(video).not.toHaveAttribute('controls');
        expect(HTMLMediaElement.prototype.play).not.toHaveBeenCalled();
    });

    it('puts the poster in the first render, so the prerendered HTML carries it', () => {
        // The poster is a project page's largest paint. Gating it behind an
        // effect kept it out of the prerendered HTML, so the browser found it late.
        const html = renderToStaticMarkup(
            <LazyVideo src="/clip.mp4" poster="/clip.jpg" ariaLabel="Demo video for Tokey" />
        );
        expect(html).toContain('poster="/clip.jpg"');
    });

    it('loads the clip with native controls once play is pressed', async () => {
        const { container } = render(
            <LazyVideo src="/clip.mp4" poster="/clip.jpg" ariaLabel="Demo video for Tokey" />
        );

        await userEvent.click(screen.getByRole('button', { name: 'Play preview' }));

        const video = container.querySelector('video')!;
        expect(video).toHaveAttribute('src', '/clip.mp4');
        // Controls are the WCAG 2.2.2 pause mechanism, so they must arrive with
        // the clip, not after it.
        expect(video).toHaveAttribute('controls');
        expect(video).toHaveFocus();
        expect(screen.queryByRole('button', { name: /^Play/ })).not.toBeInTheDocument();
    });

    it('also starts playback when clicking the poster video element directly', async () => {
        const { container } = render(
            <LazyVideo src="/clip.mp4" poster="/clip.jpg" ariaLabel="Demo video for Tokey" />
        );

        const video = container.querySelector('video')!;
        await userEvent.click(video);

        expect(video).toHaveAttribute('src', '/clip.mp4');
        expect(video).toHaveAttribute('controls');
        expect(screen.queryByRole('button', { name: /^Play/ })).not.toBeInTheDocument();
    });
});
