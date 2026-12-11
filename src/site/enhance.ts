/**
 * Progressive enhancement for click-to-play demo videos on prerendered project
 * pages, matching LazyVideo.tsx without shipping React to the browser.
 */
export function enhanceLazyVideos(): () => void {
    const cleanups: Array<() => void> = [];

    document.querySelectorAll<HTMLElement>('.ed-case-media').forEach(container => {
        const video = container.querySelector<HTMLVideoElement>('video.ed-case-video');
        const button = container.querySelector<HTMLButtonElement>('.ed-video-play');
        const src = video?.dataset.src;
        if (!video || !src) return;

        const startPlay = () => {
            if (video.hasAttribute('src')) return;
            video.src = src;
            video.controls = true;
            video.tabIndex = 0;
            button?.remove();
            video.focus({ preventScroll: true });
            Promise.resolve(video.play()).catch(() => {
                /* playback blocked - native controls are visible */
            });
        };

        button?.addEventListener('click', startPlay);
        video.addEventListener('click', startPlay);

        cleanups.push(() => {
            button?.removeEventListener('click', startPlay);
            video.removeEventListener('click', startPlay);
        });
    });

    return () => {
        cleanups.forEach(fn => fn());
    };
}
