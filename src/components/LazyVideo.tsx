import { useEffect, useRef, useState } from 'react';
import { PlayIcon } from './Icons';

interface LazyVideoProps {
    src: string;
    poster?: string;
    className?: string;
    ariaLabel?: string;
}

/**
 * Click-to-play case-study preview. The poster loads with the page; the video
 * file itself is only fetched once the visitor asks for it, and native
 * `controls` appear with it.
 *
 * Nothing plays on its own. The previews run 10-39 s on a loop and total
 * ~2.6 MB: autoplaying them failed WCAG 2.2.2 (Pause, Stop, Hide), since CSS
 * `prefers-reduced-motion` can silence a transition but not a <video>, and it
 * spent the entire mobile data budget before anyone asked to see a demo.
 *
 * The poster is a plain attribute, so it ships in the prerendered HTML where
 * the browser finds it at once. It is the largest thing on a project page, and
 * each page has one video near the top: holding it back until a scroll watcher
 * fired only delayed it (mobile LCP 3.4 s). The wrapper carries the aspect
 * ratio and a background colour (see .ed-case-media), so an unresolved frame
 * holds its space rather than shifting.
 */
export function LazyVideo({ src, poster, className, ariaLabel }: LazyVideoProps) {
    const ref = useRef<HTMLVideoElement>(null);
    const [isStarted, setStarted] = useState(false);

    const startPlay = () => {
        if (!isStarted) setStarted(true);
    };

    // `src` only lands on the element in the same commit that sets isStarted, so
    // play() and focus() have to wait for that commit rather than run inside the click.
    useEffect(() => {
        if (!isStarted) return;
        ref.current?.focus({ preventScroll: true });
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
                tabIndex={isStarted ? 0 : undefined}
                poster={poster}
                data-src={src}
                onClick={!isStarted ? startPlay : undefined}
                {...(isStarted ? { src } : {})}
            />
            {/* No aria-label: the visible text is the name, so "click Play
                preview" works for voice control users (WCAG 2.5.3). */}
            {!isStarted && (
                <button type="button" className="ed-video-play" onClick={startPlay}>
                    <PlayIcon size={14} />
                    <span>Play preview</span>
                </button>
            )}
        </>
    );
}
