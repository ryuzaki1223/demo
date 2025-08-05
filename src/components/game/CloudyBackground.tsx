
"use client";

import React, { useState, useEffect, useRef } from 'react';

interface Raindrop {
  id: number;
  x: number;
  y: number;
  length: number;
  speed: number;
}

const Raindrop = React.memo(({ x, y, length }: { x: number; y: number; length: number; }) => {
  const style: React.CSSProperties = {
    position: 'absolute',
    left: `${x}%`,
    top: `${y}%`,
    width: '1px',
    height: `${length}px`,
    backgroundColor: 'rgba(255, 255, 255, 0.4)',
    transition: 'top 0.5s linear'
  };
  return <div style={style}></div>;
});
Raindrop.displayName = 'Raindrop';

const CloudyBackground = ({ animate }: { animate: boolean }) => {
  const [raindrops, setRaindrops] = useState<Raindrop[]>([]);
  const animationFrameRef = useRef<number>();

  useEffect(() => {
    let initialRaindrops: Raindrop[] = [];
    for (let i = 0; i < 100; i++) {
        initialRaindrops.push({ 
            id: i,
            x: Math.random() * 100,
            y: Math.random() * 100 - 100,
            length: Math.random() * 20 + 10,
            speed: Math.random() * 5 + 2,
        });
    }
    setRaindrops(initialRaindrops);
  }, []);

  const moveRain = () => {
    setRaindrops(prevRaindrops => 
      prevRaindrops.map(drop => {
        let newY = drop.y + drop.speed;
        if (newY > 100) {
          newY = -20;
          drop.x = Math.random() * 100;
        }
        return { ...drop, y: newY };
      })
    );
    animationFrameRef.current = requestAnimationFrame(moveRain);
  };

  useEffect(() => {
    if (animate) {
      animationFrameRef.current = requestAnimationFrame(moveRain);
    } else {
      if (animationFrameRef.current) {
        cancelAnimationFrame(animationFrameRef.current);
      }
    }
    return () => {
      if (animationFrameRef.current) {
        cancelAnimationFrame(animationFrameRef.current);
      }
    };
  }, [animate]);

  return (
    <div className="absolute inset-0 w-full h-full bg-gradient-to-b from-slate-600 to-slate-800 overflow-hidden">
      {/* Cloud Layers */}
      <div className="absolute top-0 left-0 w-full h-1/2 bg-slate-500/30 blur-2xl animate-[pulse_8s_ease-in-out_infinite]"></div>
      <div className="absolute top-10 left-[-20%] w-[140%] h-1/3 bg-slate-400/20 blur-xl animate-[pulse_10s_ease-in-out_infinite_2s]"></div>

      {raindrops.map(drop => (
        <Raindrop key={drop.id} x={drop.x} y={drop.y} length={drop.length} />
      ))}
    </div>
  );
};

export default CloudyBackground;
