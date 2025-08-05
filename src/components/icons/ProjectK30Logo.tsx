export function ProjectK30Logo() {
    return (
        <svg width="400" height="150" viewBox="0 0 400 150" xmlns="http://www.w3.org/2000/svg">
            <defs>
                <linearGradient id="logo-red-grad" x1="0%" y1="0%" x2="0%" y2="100%">
                    <stop offset="0%" stopColor="#D32F2F" />
                    <stop offset="100%" stopColor="#B71C1C" />
                </linearGradient>
                <linearGradient id="logo-yellow-grad" x1="0%" y1="0%" x2="0%" y2="100%">
                    <stop offset="0%" stopColor="#FBC02D" />
                    <stop offset="100%" stopColor="#F9A825" />
                </linearGradient>
                <filter id="logo-glow" x="-10%" y="-10%" width="120%" height="120%">
                    <feDropShadow dx="0" dy="2" stdDeviation="3" floodColor="rgba(66, 165, 245, 0.7)" />
                </filter>
                 <style>
                    {`
                        @import url('https://fonts.googleapis.com/css2?family=Orbitron:wght@900&display=swap');
                        @import url('https://fonts.googleapis.com/css2?family=Teko:wght@700&display=swap');
                    `}
                </style>
            </defs>

            <g filter="url(#logo-glow)">
                {/* Main container */}
                <path d="M 10 20 L 40 10 L 360 10 L 390 20 L 390 130 L 360 140 L 40 140 L 10 130 Z" fill="#37474F" />
                <path d="M 20 25 L 45 15 L 355 15 L 380 25 L 380 125 L 355 135 L 45 135 L 20 125 Z" fill="url(#logo-red-grad)" stroke="#F44336" strokeWidth="2" />
                
                {/* Wings */}
                <g className="left-wing">
                    <path d="M 45 25 L 85 45 L 85 105 L 45 125 Z" fill="#263238" />
                    <rect x="50" y="50" width="30" height="15" fill="url(#logo-yellow-grad)" stroke="#FFF176" strokeWidth="1" />
                    <rect x="50" y="70" width="30" height="15" fill="url(#logo-yellow-grad)" stroke="#FFF176" strokeWidth="1" />
                    <rect x="50" y="90" width="30" height="15" fill="url(#logo-yellow-grad)" stroke="#FFF176" strokeWidth="1" />
                </g>
                <g className="right-wing">
                    <path d="M 355 25 L 315 45 L 315 105 L 355 125 Z" fill="#263238" />
                    <rect x="320" y="50" width="30" height="15" fill="url(#logo-yellow-grad)" stroke="#FFF176" strokeWidth="1" />
                    <rect x="320" y="70" width="30" height="15" fill="url(#logo-yellow-grad)" stroke="#FFF176" strokeWidth="1" />
                    <rect x="320" y="90" width="30" height="15" fill="url(#logo-yellow-grad)" stroke="#FFF176" strokeWidth="1" />
                </g>
                
                {/* Text */}
                <text
                    x="200"
                    y="75"
                    fontFamily="'Orbitron', sans-serif"
                    fontSize="48"
                    fontWeight="900"
                    fill="#FFFFFF"
                    textAnchor="middle"
                    stroke="#BDBDBD"
                    strokeWidth="0.5"
                    letterSpacing="2"
                >
                    PROJECT
                </text>
                 <text
                    x="200"
                    y="115"
                    fontFamily="'Teko', sans-serif"
                    fontSize="48"
                    fontWeight="700"
                    fill="#FFFFFF"
                    textAnchor="middle"
                    stroke="#BDBDBD"
                    strokeWidth="0.5"
                    letterSpacing="4"
                >
                    K-30
                </text>
            </g>
        </svg>
    );
}