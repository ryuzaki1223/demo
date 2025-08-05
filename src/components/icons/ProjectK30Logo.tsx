export function ProjectK30Logo() {
    return (
        <svg width="400" height="300" viewBox="0 0 400 300" xmlns="http://www.w3.org/2000/svg">
            <defs>
                <linearGradient id="gaming-red-grad" x1="0%" y1="0%" x2="0%" y2="100%">
                    <stop offset="0%" stopColor="#ff0000" />
                    <stop offset="100%" stopColor="#990000" />
                </linearGradient>
                <linearGradient id="gaming-gray-grad" x1="0%" y1="0%" x2="0%" y2="100%">
                    <stop offset="0%" stopColor="#444444" />
                    <stop offset="100%" stopColor="#222222" />
                </linearGradient>
                <filter id="logo-glow" x="-20%" y="-20%" width="140%" height="140%">
                    <feGaussianBlur in="SourceGraphic" stdDeviation="4" result="blur" />
                    <feDropShadow dx="0" dy="0" stdDeviation="5" floodColor="rgba(255,0,0,0.5)" />
                    <feComposite in="SourceGraphic" in2="blur" operator="over" />
                </filter>
                 <style>
                    {`
                        @import url('https://fonts.googleapis.com/css2?family=Teko:wght@700&display=swap');
                        @import url('https://fonts.googleapis.com/css2?family=Orbitron:wght@900&display=swap');
                    `}
                </style>
            </defs>
            <g filter="url(#logo-glow)">
                {/* Shield background */}
                <path d="M 25 10 L 375 10 L 350 150 L 200 290 L 50 150 Z" fill="url(#gaming-gray-grad)" stroke="#ff0000" strokeWidth="3" />
                <path d="M 40 20 L 360 20 L 340 140 L 200 270 L 60 140 Z" fill="#1a1a1a" />

                {/* Wolf Head */}
                <g transform="translate(125, 30) scale(0.6)">
                    <path d="M75 0 L0 50 L25 110 L75 90 L125 110 L150 50 Z" fill="url(#gaming-gray-grad)" />
                    <path d="M75 0 L30 55 L75 75 L120 55 Z" fill="#333" />
                    {/* Eyes */}
                    <circle cx="50" cy="50" r="5" fill="#ff0000" />
                    <circle cx="100" cy="50" r="5" fill="#ff0000" />
                    <path d="M40 45 L60 48" stroke="#ff0000" strokeWidth="2" />
                     {/* Snout */}
                    <polygon points="75,60 60,85 90,85" fill="#222" />
                    {/* Teeth */}
                    <polygon points="65,85 70,95 75,85" fill="white" />
                    <polygon points="85,85 80,95 75,85" fill="white" />
                </g>
                
                {/* Text */}
                <text
                    x="200"
                    y="190"
                    fontFamily="'Teko', sans-serif"
                    fontSize="70"
                    fontWeight="700"
                    fill="white"
                    textAnchor="middle"
                    stroke="#ff0000"
                    strokeWidth="1"
                    letterSpacing="5"
                >
                    PROJECT
                </text>
                 <text
                    x="200"
                    y="250"
                    fontFamily="'Orbitron', sans-serif"
                    fontSize="48"
                    fontWeight="900"
                    fill="#33bbff"
                    textAnchor="middle"
                    stroke="black"
                    strokeWidth="1"
                    letterSpacing="2"
                >
                    K-30
                </text>
            </g>
        </svg>
    );
}

    