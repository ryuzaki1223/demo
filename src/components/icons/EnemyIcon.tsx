export function EnemyIcon() {
  return (
    <svg viewBox="0 0 40 40" xmlns="http://www.w3.org/2000/svg" className="w-full h-full animate-spin" style={{ animationDuration: '15s' }}>
      <defs>
        <radialGradient id="asteroid-grad" cx="50%" cy="50%" r="50%" fx="50%" fy="50%">
          <stop offset="0%" style={{ stopColor: 'hsl(var(--muted-foreground))' }} />
          <stop offset="100%" style={{ stopColor: 'hsl(var(--muted))' }} />
        </radialGradient>
      </defs>
      <circle cx="20" cy="20" r="18" fill="url(#asteroid-grad)" />
      <circle cx="12" cy="12" r="4" fill="hsl(var(--muted-foreground))" opacity="0.5" />
      <circle cx="28" cy="15" r="3" fill="hsl(var(--muted-foreground))" opacity="0.5" />
      <circle cx="25" cy="28" r="5" fill="hsl(var(--muted-foreground))" opacity="0.5" />
    </svg>
  );
}
