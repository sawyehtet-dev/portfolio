import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';
import { fireEvent } from '@testing-library/react';
import { enhanceLazyVideos } from '../site/enhance';

describe('enhanceLazyVideos', () => {
    beforeEach(() => {
        vi.spyOn(HTMLMediaElement.prototype, 'play').mockImplementation(() => Promise.resolve());
    });

    afterEach(() => {
        vi.restoreAllMocks();
        document.body.innerHTML = '';
    });

    it('loads the clip from data-src with controls when Play is clicked', () => {
        document.body.innerHTML = `
            <div class="ed-case-media">
                <video class="ed-case-video" data-src="/clip.mp4" poster="/clip.jpg"></video>
                <button type="button" class="ed-video-play"><span>Play preview</span></button>
            </div>
        `;

        const cleanup = enhanceLazyVideos();
        const video = document.querySelector('video')!;
        const button = document.querySelector<HTMLButtonElement>('.ed-video-play')!;

        expect(video).not.toHaveAttribute('src');
        fireEvent.click(button);

        expect(video).toHaveAttribute('src', '/clip.mp4');
        expect(video).toHaveAttribute('controls');
        expect(document.querySelector('.ed-video-play')).toBeNull();
        expect(HTMLMediaElement.prototype.play).toHaveBeenCalledTimes(1);

        cleanup();
    });
});
