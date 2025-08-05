export function MonsterBossIcon() {
    return (
        <svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg" className="w-full h-full">
            <defs>
                <radialGradient id="monster-grad" cx="50%" cy="50%" r="50%">
                    <stop offset="0%" stopColor="#8E24AA" />
                    <stop offset="100%" stopColor="#4A148C" />
                </radialGradient>
                <filter id="monster-glow">
                    <feGaussianBlur stdDeviation="3.5" result="coloredBlur" />
                    <feMerge>
                        <feMergeNode in="coloredBlur" />
                        <feMergeNode in="SourceGraphic" />
                    </feMerge>
                </filter>
            </defs>
            <g style={{ filter: 'url(#monster-glow)' }}>
                {/* Main Body */}
                <path d="M50 20 C 20 20, 20 80, 50 80 C 80 80, 80 20, 50 20 Z" fill="url(#monster-grad)" />
                {/* Eye */}
                <circle cx="50" cy="50" r="15" fill="hsl(var(--destructive))" />
                <circle cx="50" cy="50" r="5" fill="black" />
                {/* Tentacles */}
                <path d="M20 50 C 10 30, 10 70, 20 50" fill="none" stroke="#AB47BC" strokeWidth="4" strokeLinecap="round" />
                <path d="M80 50 C 90 30, 90 70, 80 50" fill="none" stroke="#AB47BC" strokeWidth="4" strokeLinecap="round" />
                <path d="M50 80 C 40 95, 60 95, 50 80" fill="none" stroke="#AB47BC" strokeWidth="4" strokeLinecap="round" />
                 <path d="M50 20 C 40 5, 60 5, 50 20" fill="none" stroke="#AB47BC" strokeWidth="4" strokeLinecap="round" />
            </g>
        </svg>
    );
}

    