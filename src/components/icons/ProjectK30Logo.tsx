export function ProjectK30Logo() {
    return (
        <svg width="450" height="200" viewBox="0 0 450 200" xmlns="http://www.w3.org/2000/svg">
            <defs>
                <linearGradient id="logo-text-grad" x1="0%" y1="0%" x2="0%" y2="100%">
                    <stop offset="0%" stopColor="#80DEEA" />
                    <stop offset="100%" stopColor="#00BCD4" />
                </linearGradient>
                <filter id="logo-text-glow" x="-20%" y="-20%" width="140%" height="140%">
                    <feDropShadow dx="3" dy="3" stdDeviation="2" floodColor="#1A237E" />
                </filter>
                 <style>
                    {`
                        @import url('https://fonts.googleapis.com/css2?family=Orbitron:wght@900&display=swap');
                    `}
                </style>
            </defs>
            
            <g transform="skewX(-10) translate(20, 20)">
                 {/* Shadow/3D effect */}
                 <text 
                    fontFamily="'Orbitron', sans-serif"
                    fontWeight="900" 
                    fill="#283593"
                >
                    <tspan x="25" y="83">PROJECT</tspan>
                    <tspan x="100" y="158">K-30</tspan>
                </text>

                {/* Main Text */}
                <text 
                    fontFamily="'Orbitron', sans-serif"
                    fontWeight="900" 
                    fill="url(#logo-text-grad)"
                    stroke="#E1F5FE"
                    strokeWidth="2"
                >
                    <tspan x="20" y="80">PROJECT</tspan>
                    <tspan x="95" y="155">K-30</tspan>
                </text>

                {/* Star */}
                <g transform="translate(300, 100) rotate(15)">
                     {/* Star Shadow */}
                    <polygon points="25,0 33,17 50,17 37,28 42,45 25,35 8,45 13,28 0,17 17,17" fill="#F57F17" />
                    {/* Star Body */}
                    <polygon points="25,0 33,17 50,17 37,28 42,45 25,35 8,45 13,28 0,17 17,17" fill="#FFC107" stroke="#FFF9C4" strokeWidth="2" transform="translate(-3,-3)" />
                </g>
            </g>
        </svg>
    );
}
