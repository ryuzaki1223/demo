export function CKFighterLogo() {
    return (
        <svg width="300" height="100" viewBox="0 0 300 100" xmlns="http://www.w3.org/2000/svg">
            <defs>
                <linearGradient id="logo-grad" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="hsl(var(--primary))" />
                    <stop offset="100%" stopColor="hsl(var(--destructive))" />
                </linearGradient>
                <filter id="logo-glow" x="-20%" y="-20%" width="140%" height="140%">
                    <feGaussianBlur in="SourceGraphic" stdDeviation="3" result="blur" />
                    <feDropShadow dx="0" dy="0" stdDeviation="4" floodColor="hsl(var(--primary) / 0.5)" />
                    <feComposite in="SourceGraphic" in2="blur" operator="over" />
                </filter>
                 <style>
                    {`
                        @import url('https://fonts.googleapis.com/css2?family=Orbitron:wght@900&display=swap');
                    `}
                </style>
            </defs>
            <g filter="url(#logo-glow)">
            <text
                x="50%"
                y="55%"
                fontFamily="'Orbitron', sans-serif"
                fontSize="48"
                fontWeight="900"
                fill="url(#logo-grad)"
                textAnchor="middle"
                dominantBaseline="middle"
                letterSpacing="2"
                stroke="hsl(var(--primary-foreground))"
                strokeWidth="0.5"
            >
                CK FIGHTER
            </text>
            </g>
        </svg>
    );
}
