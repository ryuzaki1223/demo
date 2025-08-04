export function EnemyIcon() {
  return (
    <svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg" className="w-full h-full">
      <defs>
        <radialGradient id="asteroid-grad" cx="40%" cy="40%" r="60%" fx="30%" fy="30%">
          <stop offset="0%" stopColor="hsl(var(--muted-foreground) / 0.8)" />
          <stop offset="100%" stopColor="hsl(var(--muted-foreground) / 0.2)" />
        </radialGradient>
        <filter id="asteroid-glow">
            <feGaussianBlur stdDeviation="1.5" result="coloredBlur"/>
            <feMerge>
                <feMergeNode in="coloredBlur"/>
                <feMergeNode in="SourceGraphic"/>
            </feMerge>
        </filter>
      </defs>
      <g style={{ filter: 'url(#asteroid-glow)' }} transform="rotate(25 50 50)">
        {/* Main Asteroid Body */}
        <path 
          d="M 20,50 C 20,20 80,20 80,50 C 90,70 80,90 50,90 C 20,90 10,70 20,50 Z" 
          fill="url(#asteroid-grad)"
        />
        {/* Craters */}
        <circle cx="35" cy="45" r="8" fill="hsl(var(--muted) / 0.2)" />
        <circle cx="65" cy="60" r="12" fill="hsl(var(--muted) / 0.25)" />
        <circle cx="50" cy="75" r="5" fill="hsl(var(--muted) / 0.15)" />
      </g>
    </svg>
  );
}
