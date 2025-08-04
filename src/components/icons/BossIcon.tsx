export function BossIcon() {
    return (
        <svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg" className="w-full h-full">
            <defs>
                <linearGradient id="boss-body-grad" x1="0%" y1="0%" x2="0%" y2="100%">
                    <stop offset="0%" stopColor="#4B0082" />
                    <stop offset="100%" stopColor="#8A2BE2" />
                </linearGradient>
                <linearGradient id="boss-wing-grad" x1="0%" y1="0%" x2="100%" y2="0%">
                    <stop offset="0%" stopColor="#333" />
                    <stop offset="100%" stopColor="#555" />
                </linearGradient>
                <filter id="boss-glow">
                    <feGaussianBlur stdDeviation="3" result="coloredBlur" />
                    <feMerge>
                        <feMergeNode in="coloredBlur" />
                        <feMergeNode in="SourceGraphic" />
                    </feMerge>
                </filter>
            </defs>

            <g style={{ filter: 'url(#boss-glow)' }}>
                {/* Main Body */}
                <polygon points="50,10 20,40 30,90 70,90 80,40" fill="url(#boss-body-grad)" stroke="#E6E6FA" strokeWidth="1.5" />

                {/* Wings */}
                <polygon points="20,40 5,60 30,90" fill="url(#boss-wing-grad)" />
                <polygon points="80,40 95,60 70,90" fill="url(#boss-wing-grad)" />

                {/* Cockpit */}
                <circle cx="50" cy="35" r="10" fill="hsl(var(--destructive))" stroke="white" strokeWidth="1" />
                
                {/* Cannons */}
                <rect x="25" y="75" width="10" height="20" fill="#333" />
                <rect x="65" y="75" width="10" height="20" fill="#333" />
            </g>
        </svg>
    );
}
