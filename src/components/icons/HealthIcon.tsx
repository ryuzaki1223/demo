export function HealthIcon() {
    return (
      <svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg" className="w-full h-full">
        <defs>
          <filter id="health-glow">
              <feGaussianBlur stdDeviation="5" result="coloredBlur"/>
              <feMerge>
                  <feMergeNode in="coloredBlur"/>
                  <feMergeNode in="SourceGraphic"/>
              </feMerge>
          </filter>
        </defs>
        <g style={{ filter: 'url(#health-glow)' }}>
          <path 
            d="M50 15 L85 45 L50 85 L15 45 Z" 
            fill="hsl(var(--card-foreground))" 
            stroke="hsl(var(--primary))" 
            strokeWidth="5" 
          />
          <rect x="42.5" y="25" width="15" height="50" fill="hsl(var(--primary))" />
          <rect x="25" y="42.5" width="50" height="15" fill="hsl(var(--primary))" />
        </g>
      </svg>
    );
  }
  