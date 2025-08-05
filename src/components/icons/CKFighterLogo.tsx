
export function CKFighterLogo() {
    return (
        <svg width="300" height="100" viewBox="0 0 300 100" xmlns="http://www.w3.org/2000/svg">
            <defs>
                <linearGradient id="logo-grad" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="hsl(var(--primary))" />
                    <stop offset="100%" stopColor="hsl(var(--primary-foreground))" />
                </linearGradient>
                <filter id="logo-glow" x="-20%" y="-20%" width="140%" height="140%">
                    <feGaussianBlur in="SourceGraphic" stdDeviation="2" result="blur" />
                    <feComposite in="SourceGraphic" in2="blur" operator="over" />
                </filter>
            </defs>
            <text
                x="50%"
                y="55%"
                fontFamily="var(--font-headline), sans-serif"
                fontSize="48"
                fontWeight="bold"
                fill="url(#logo-grad)"
                textAnchor="middle"
                dominantBaseline="middle"
                letterSpacing="2"
                filter="url(#logo-glow)"
            >
                CK FIGHTER
            </text>
        </svg>
    );
}
