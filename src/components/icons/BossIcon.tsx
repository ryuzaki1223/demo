export function BossIcon1() {
    return (
        <svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg" className="w-full h-full">
            <defs>
                <linearGradient id="boss1-body-grad" x1="0%" y1="0%" x2="0%" y2="100%">
                    <stop offset="0%" stopColor="#0D47A1" />
                    <stop offset="100%" stopColor="#42A5F5" />
                </linearGradient>
                <filter id="boss1-glow">
                    <feGaussianBlur stdDeviation="3.5" result="coloredBlur" />
                    <feMerge>
                        <feMergeNode in="coloredBlur" />
                        <feMergeNode in="SourceGraphic" />
                    </feMerge>
                </filter>
            </defs>
            <g style={{ filter: 'url(#boss1-glow)' }}>
                <polygon points="50,10 20,50 35,90 65,90 80,50" fill="url(#boss1-body-grad)" stroke="#BBDEFB" strokeWidth="2"/>
                <circle cx="50" cy="40" r="12" fill="hsl(var(--destructive))" stroke="#E3F2FD" strokeWidth="1.5"/>
                <polygon points="15,40 30,55 20,50" fill="#42A5F5" />
                <polygon points="85,40 70,55 80,50" fill="#42A5F5" />
                <rect x="45" y="85" width="10" height="10" fill="#0D47A1" />
            </g>
        </svg>
    );
}
