"use client";

import React, { useMemo } from 'react';

const Star = ({ x, y, size }: { x: number; y: number; size: number }) => {
  const style: React.CSSProperties = {
    position: 'absolute',
    left: `${x}%`,
    top: `${y}%`,
    width: `${size}px`,
    height: `${size}px`,
    backgroundColor: 'white',
    borderRadius: '50%',
    opacity: Math.random() * 0.5 + 0.2,
  };
  return <div style={style}></div>;
};

const StarfieldBackground = () => {
  const stars = useMemo(() => {
    const starArray = [];
    for (let i = 0; i < 150; i++) {
        starArray.push({ 
            id: i,
            x: Math.random() * 100,
            y: Math.random() * 100,
            size: Math.random() * 2 + 0.5 
        });
    }
    return starArray;
  }, []);

  return (
    <div className="absolute inset-0 w-full h-full bg-background overflow-hidden">
      {stars.map(star => (
        <Star key={star.id} x={star.x} y={star.y} size={star.size} />
      ))}
    </div>
  );
};

export default StarfieldBackground;
