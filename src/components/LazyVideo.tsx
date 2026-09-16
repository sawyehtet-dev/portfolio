import { useEffect, useRef, useState } from 'react';

interface LazyVideoProps {
    src: string;
    poster?: string;
    className?: string;
    ariaLabel?: string;
}

/**
 * Lazy-loaded video that only starts loading when scrolled into view.
 * Pauses when scrolled out of view to save battery on mobile.
 * Uses IntersectionObserver with 200px rootMargin to start loading
 * slightly before the user reaches the element.
 *
 * The poster is gated on visibility alongside the video. `poster` is a plain
 * attribute, so leaving it set meant every project still fetched its ~30 kB
 * still image up front - the off-screen ones cost more than the lazy video
 * saved. The wrapper carries the aspect ratio and a background colour (see
 * .ed-case-media), so an unresolved frame holds its space rather than shifting.
 */
export function LazyVideo({ src, poster, className, ariaLabel }: LazyVideoProps) {
    const ref = useRef<HTMLVideoElement>(null);
    const [isVisible, setVisible] = useState(false);

    useEffect(() => {
        const video = ref.current;
        if (!video) return;

        // jsdom and older browsers lack IntersectionObserver; fall back to eager load.
        if (typeof IntersectionObserver === 'undefined') {
            setVisible(true);
            return;
        }

        // No isVisible dependency on purpose: it would tear down and rebuild the
        // observer the moment the video became visible, and the fresh observer
        // fires immediately, calling play() a second time. pause() on a video
        // that never played is a no-op, so no guard is needed either.
        const observer = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting) {
                    setVisible(true);
                    video.play().catch(() => {
                        /* autoplay blocked - that's fine */
                    });
                } else {
                    video.pause();
                }
            },
            { rootMargin: '200px' }
        );

        observer.observe(video);
        return () => observer.disconnect();
    }, []);

    return (
        <video
            ref={ref}
            className={className}
            loop
            muted
            playsInline
            preload="none"
            aria-label={ariaLabel}
            {...(isVisible ? { src, poster } : {})}
        />
    );
}
