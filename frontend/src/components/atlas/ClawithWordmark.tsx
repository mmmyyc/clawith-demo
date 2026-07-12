interface Props {
    height?: number;
    className?: string;
}

/** Reusable demo brand mark for the Atlas pages. */
export default function ClawithWordmark({ height = 32, className }: Props) {
    return (
        <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 440 80"
            height={height}
            className={className}
            aria-label="demo演示版本"
            role="img"
        >
            <image href="/demo-logo.svg" x="0" y="0" width="80" height="80" />
            <text
                x="96"
                y="53"
                fill="currentColor"
                fontFamily="system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif"
                fontSize="36"
                fontWeight="700"
                letterSpacing="-1"
            >
                demo演示版本
            </text>
        </svg>
    );
}
