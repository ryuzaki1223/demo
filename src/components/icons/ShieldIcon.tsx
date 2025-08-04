export function ShieldIcon() {
    return (
        <svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg" className="w-full h-full">
            <defs>
                <radialGradient id="shield-grad" cx="50%" cy="50%" r="50%" fx="50%" fy="50%">
                    <stop offset="0%" stopColor="hsl(180, 100%, 85%)" />
                    <stop offset="100%" stopColor="hsl(180, 100%, 40%)" />
                </radialGradient>
                 <filter id="shield-glow">
                    <feGaussianBlur stdDeviation="4" result="coloredBlur"/>
                    <feMerge>
                        <feMergeNode in="coloredBlur"/>
                        <feMergeNode in="SourceGraphic"/>
                    </feMerge>
                </filter>
            </defs>
            <g style={{ filter: 'url(#shield-glow)' }}>
                <path 
                    d="M50,10 C50,10 90,20 90,50 C90,80 50,90 50,90 C50,90 10,80 10,50 C10,20 50,10 50,10 Z"
                    fill="url(#shield-grad)"
                    stroke="hsl(180, 100%, 95%)"
                    strokeWidth="4"
                />
            </g>
      </svg>
    );
  }
  