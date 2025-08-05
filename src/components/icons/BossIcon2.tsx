export function BossIcon2() {
    return (
        <svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg" className="w-full h-full">
            <defs>
                <linearGradient id="boss2-body-grad" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#2E7D32" />
                    <stop offset="100%" stopColor="#81C784" />
                </linearGradient>
                 <filter id="boss2-glow">
                    <feGaussianBlur stdDeviation="3" result="coloredBlur" />
                    <feMerge>
                        <feMergeNode in="coloredBlur" />
                        <feMergeNode in="SourceGraphic" />
                    </feMerge>
                </filter>
            </defs>
            <g style={{ filter: 'url(#boss2-glow)' }}>
                <path d="M50,15 C 20,20 20,70 50,85 C 80,70 80,20 50,15 Z" fill="url(#boss2-body-grad)" stroke="#C8E6C9" strokeWidth="2"/>
                <path d="M50,15 Q 60,40 70,20 L 30,20 Q 40,40 50,15" fill="#4CAF50"/>
                <circle cx="50" cy="55" r="8" fill="hsl(var(--primary))" stroke="white" strokeWidth="1" />
                <polygon points="20,60 10,70 30,70" fill="#2E7D32" />
                <polygon points="80,60 90,70 70,70" fill="#2E7D32" />
            </g>
        </svg>
    );
}
