interface Props {
    height?: number;
    className?: string;
}

/** Reusable product wordmark for authentication and onboarding pages. */
export default function ClawithWordmark({ height = 32, className }: Props) {
    return (
        <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 360 80"
            height={height}
            className={className}
            aria-label="Mosaic"
            role="img"
        >
            <rect x="4" y="4" width="30" height="30" rx="5" fill="currentColor" />
            <rect x="4" y="42" width="30" height="30" rx="5" fill="currentColor" opacity="0.42" />
            <rect x="42" y="4" width="30" height="68" rx="5" fill="currentColor" opacity="0.72" />
            <text
                x="92"
                y="53"
                fill="currentColor"
                fontFamily="system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif"
                fontSize="38"
                fontWeight="700"
                letterSpacing="-1"
            >
                Mosaic
            </text>
        </svg>
    );
}
