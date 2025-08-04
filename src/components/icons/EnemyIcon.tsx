export function EnemyIcon() {
  return (
    <svg viewBox="0 0 80 80" xmlns="http://www.w3.org/2000/svg" className="w-full h-full">
      <defs>
        <radialGradient id="boss-grad" cx="50%" cy="50%" r="50%" fx="50%" fy="50%">
          <stop offset="0%" stopColor="hsl(var(--destructive))" />
          <stop offset="100%" stopColor="hsl(var(--destructive) / 0.5)" />
        </radialGradient>
        <filter id="boss-glow">
            <feGaussianBlur stdDeviation="3" result="coloredBlur"/>
            <feMerge>
                <feMergeNode in="coloredBlur"/>
                <feMergeNode in="SourceGraphic"/>
            </feMerge>
        </filter>
      </defs>
      <g transform="rotate(180 40 40)" style={{ filter: 'url(#boss-glow)' }}>
        {/* Main Body */}
        <path d="M40 10 L20 60 H60 Z" fill="hsl(var(--muted))" />
        {/* Cockpit */}
        <path d="M40 20 L30 40 H50 Z" fill="url(#boss-grad)" />
        {/* Wings */}
        <path d="M20 60 L10 50 L25 60" fill="hsl(var(--secondary))" />
        <path d="M60 60 L70 50 L55 60" fill="hsl(var(--secondary))" />
         {/* Engine */}
        <rect x="35" y="60" width="10" height="10" fill="hsl(var(--primary))" />
      </g>
    </svg>
  );
}
