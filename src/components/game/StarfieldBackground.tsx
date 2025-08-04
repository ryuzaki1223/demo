"use client";

import React, { useState, useEffect } from 'react';

interface StarProps {
  id: number;
  x: number;
  y: number;
  size: number;
  opacity: number;
}

const Star = ({ x, y, size, opacity }: { x: number; y: number; size: number; opacity: number; }) => {
  const style: React.CSSProperties = {
    position: 'absolute',
    left: `${x}%`,
    top: `${y}%`,
    width: `${size}px`,
    height: `${size}px`,
    backgroundColor: 'white',
    borderRadius: '50%',
    opacity: opacity,
  };
  return <div style={style}></div>;
};

const StarfieldBackground = () => {
  const [stars, setStars] = useState<StarProps[]>([]);

  useEffect(() => {
    const starArray: StarProps[] = [];
    for (let i = 0; i < 150; i++) {
        starArray.push({ 
            id: i,
            x: Math.random() * 100,
            y: Math.random() * 100,
            size: Math.random() * 2 + 0.5,
            opacity: Math.random() * 0.5 + 0.2
        });
    }
    setStars(starArray);
  }, []);

  return (
    <div className="absolute inset-0 w-full h-full bg-background overflow-hidden">
      {stars.map(star => (
        <Star key={star.id} x={star.x} y={star.y} size={star.size} opacity={star.opacity} />
      ))}
    </div>
  );
};

export default StarfieldBackground;
