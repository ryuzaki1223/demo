"use client";

import React, { useMemo } from 'react';

const Star = ({ x, y, size, speed }: { x: number; y: number; size: number, speed: number }) => {
  const style: React.CSSProperties = {
    position: 'absolute',
    left: `${x}%`,
    top: `${y}%`,
    width: `${size}px`,
    height: `${size}px`,
    backgroundColor: 'white',
    borderRadius: '50%',
    animation: `scroll ${speed}s linear infinite`,
    animationDelay: `-${Math.random() * speed}s`,
  };
  return <div style={style}></div>;
};

const StarfieldBackground = () => {
  const stars = useMemo(() => {
    const starArray = [];
    for (let i = 0; i < 50; i++) starArray.push({ size: 1, speed: 20 });
    for (let i = 0; i < 30; i++) starArray.push({ size: 2, speed: 15 });
    for (let i = 0; i < 20; i++) starArray.push({ size: 3, speed: 10 });
    return starArray.map((s, i) => ({
      id: i,
      x: Math.random() * 100,
      y: Math.random() * 100,
      ...s
    }));
  }, []);

  return (
    <div className="absolute inset-0 w-full h-full bg-background overflow-hidden">
      <style>
        {`
          @keyframes scroll {
            from { transform: translateY(-100px); opacity: 0; }
            to { transform: translateY(calc(640px + 100px)); opacity: 1; }
          }
        `}
      </style>
      {stars.map(star => (
        <Star key={star.id} x={star.x} y={-10} size={star.size} speed={star.speed} />
      ))}
    </div>
  );
};

export default StarfieldBackground;
