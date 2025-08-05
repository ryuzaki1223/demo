export function SaviorBossIcon() {
    return (
        <svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg" className="w-full h-full">
            <defs>
                <linearGradient id="savior-body-grad" x1="0%" y1="0%" x2="0%" y2="100%">
                    <stop offset="0%" stopColor="#E0E0E0" />
                    <stop offset="100%" stopColor="#BDBDBD" />
                </linearGradient>
                 <linearGradient id="savior-wing-grad" x1="0%" y1="0%" x2="0%" y2="100%">
                    <stop offset="0%" stopColor="#4FC3F7" />
                    <stop offset="100%" stopColor="#03A9F4" />
                </linearGradient>
                <filter id="savior-glow">
                    <feGaussianBlur stdDeviation="3" result="coloredBlur" />
                    <feMerge>
                        <feMergeNode in="coloredBlur" />
                        <feMergeNode in="SourceGraphic" />
                    </feMerge>
                </filter>
            </defs>
            <g style={{ filter: 'url(#savior-glow)' }}>
                {/* Main Body */}
                <path d="M50 10 L 60 30 L 70 70 L 30 70 L 40 30 Z" fill="url(#savior-body-grad)" stroke="#FAFAFA" strokeWidth="2" />
                {/* Wings */}
                <path d="M40 30 L 10 20 L 30 70" fill="url(#savior-wing-grad)" stroke="#B3E5FC" strokeWidth="1.5"/>
                <path d="M60 30 L 90 20 L 70 70" fill="url(#savior-wing-grad)" stroke="#B3E5FC" strokeWidth="1.5"/>

                {/* Core */}
                <circle cx="50" cy="45" r="8" fill="hsl(var(--primary))" stroke="white" strokeWidth="1.5" />
            </g>
        </svg>
    );
}

    