import { useEffect, useRef, useState } from 'react';
import { PlayIcon } from './Icons';

interface LazyVideoProps {
    src: string;
    poster?: string;
    className?: string;
    ariaLabel?: string;
}

/**
 * Click-to-play case-study preview. The poster loads when the frame scrolls
 * into view; the video file itself is only fetched once the visitor asks for
 * it, and native `controls` appear with it.
 *
 * Nothing plays on its own. The previews run 10-39 s on a loop and total
 * ~1.7 MB: autoplaying them failed WCAG 2.2.2 (Pause, Stop, Hide), since CSS
 * `prefers-reduced-motion` can silence a transition but not a <video>, and it
 * spent the entire mobile data budget before anyone asked to see a demo.
 *
 * The poster stays gated on visibility because it is a plain attribute: left
 * set, every project fetched its ~30 kB still up front. The wrapper carries the
 * aspect ratio and a background colour (see .ed-case-media), so an unresolved
 * frame holds its space rather than shifting.
 */
export function LazyVideo({ src, poster, className, ariaLabel }: LazyVideoProps) {
    const ref = useRef<HTMLVideoElement>(null);
    const [isNear, setNear] = useState(false);
    const [isStarted, setStarted] = useState(false);

    useEffect(() => {
        const video = ref.current;
        if (!video) return;

        // jsdom and older browsers lack IntersectionObserver; show the poster eagerly.
        if (typeof IntersectionObserver === 'undefined') {
            setNear(true);
            return;
        }

        const observer = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting) {
                    setNear(true);
                    observer.disconnect();
                }
            },
            { rootMargin: '200px' }
        );

        observer.observe(video);
        return () => observer.disconnect();
    }, []);

    // `src` only lands on the element in the same commit that sets isStarted, so
    // play() has to wait for that commit rather than run inside the click.
    useEffect(() => {
        if (!isStarted) return;
        // Wrapped: older Safari (and jsdom) return undefined from play() rather
        // than a promise, so calling .catch() on it directly would throw.
        Promise.resolve(ref.current?.play()).catch(() => {
            /* playback blocked - the controls are visible, so it is still reachable */
        });
    }, [isStarted]);

    return (
        <>
            <video
                ref={ref}
                className={className}
                loop
                muted
                playsInline
                preload="none"
                aria-label={ariaLabel}
                controls={isStarted}
                {...(isNear && poster ? { poster } : {})}
                {...(isStarted ? { src } : {})}
            />
            {!isStarted && (
                <button
                    type="button"
                    className="ed-video-play"
                    onClick={() => setStarted(true)}
                    aria-label={ariaLabel ? `Play ${ariaLabel}` : 'Play preview'}
                >
                    <PlayIcon size={14} />
                    <span>Play preview</span>
                </button>
            )}
        </>
    );
}
