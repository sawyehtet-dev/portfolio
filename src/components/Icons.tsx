interface IconProps {
    className?: string;
    size?: number | string;
}

export function PlayIcon({ className = 'ed-icon-play', size = 16 }: IconProps) {
    return (
        <svg
            className={className}
            width={size}
            height={size}
            viewBox="0 0 24 24"
            fill="currentColor"
            aria-hidden="true"
        >
            <path d="M8 5.5v13a1 1 0 0 0 1.53.85l10-6.5a1 1 0 0 0 0-1.7l-10-6.5A1 1 0 0 0 8 5.5Z" />
        </svg>
    );
}

/** Marks a link that leaves the site; sized in em so it follows the text. */
export function ArrowUpRightIcon({ className = 'ed-icon-external', size = '0.68em' }: IconProps) {
    return (
        <svg
            className={className}
            width={size}
            height={size}
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.2"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
        >
            <path d="M7 17 17 7M8 7h9v9" />
        </svg>
    );
}
