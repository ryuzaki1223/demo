export function PlayerIcon() {
  return (
    <svg viewBox="0 0 60 60" xmlns="http://www.w3.org/2000/svg" className="w-full h-full">
      <defs>
        <linearGradient id="player-grad" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" style={{ stopColor: 'hsl(var(--accent-foreground))', stopOpacity: 1 }} />
          <stop offset="100%" style={{ stopColor: 'hsl(var(--accent))', stopOpacity: 1 }} />
        </linearGradient>
        <filter id="glow">
          <feGaussianBlur stdDeviation="2.5" result="coloredBlur" />
          <feMerge>
            <feMergeNode in="coloredBlur" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
      </defs>
      <g style={{ filter: 'url(#glow)' }}>
        <polygon points="30,0 0,60 60,60" fill="hsl(var(--secondary))" />
        <polygon points="30,5 10,60 50,60" fill="url(#player-grad)" />
        <polygon points="30,10 20,40 40,40" fill="hsl(var(--primary))" />
      </g>
    </svg>
  );
}
