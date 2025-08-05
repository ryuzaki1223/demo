export function BossIcon3() {
    return (
        <svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg" className="w-full h-full">
            <defs>
                <radialGradient id="boss3-body-grad" cx="50%" cy="50%" r="50%">
                    <stop offset="0%" stopColor="#E65100" />
                    <stop offset="100%" stopColor="#FFB74D" />
                </radialGradient>
                 <filter id="boss3-glow">
                    <feGaussianBlur stdDeviation="4" result="coloredBlur" />
                    <feMerge>
                        <feMergeNode in="coloredBlur" />
                        <feMergeNode in="SourceGraphic" />
                    </feMerge>
                </filter>
            </defs>
            <g style={{ filter: 'url(#boss3-glow)' }}>
                <polygon points="50,5 95,40 80,95 20,95 5,40" fill="url(#boss3-body-grad)" stroke="#FFE0B2" strokeWidth="2"/>
                <polygon points="50,25 65,45 35,45" fill="hsl(var(--accent))" stroke="#FFCC80" strokeWidth="1.5" />
                <rect x="10" y="80" width="15" height="15" fill="#E65100" transform="rotate(-15 17.5 87.5)" />
                <rect x="75" y="80" width="15" height="15" fill="#E65100" transform="rotate(15 82.5 87.5)" />
            </g>
        </svg>
    );
}
