
"use client";

import React, { useState, useEffect, useRef } from 'react';

interface CelestialObject {
  id: number;
  x: number;
  y: number;
  size: number;
  color: string;
  speed: number;
  hasRing?: boolean;
}

const Star = React.memo(({ x, y, size, opacity }: { x: number; y: number; size: number; opacity: number; }) => {
  const style: React.CSSProperties = {
    position: 'absolute',
    left: `${x}%`,
    top: `${y}%`,
    width: `${size}px`,
    height: `${size}px`,
    backgroundColor: 'white',
    borderRadius: '50%',
    opacity: opacity,
    transition: 'top 2s linear' 
  };
  return <div style={style}></div>;
});
Star.displayName = 'Star';


const PlanetaryBackground = ({ animate }: { animate: boolean }) => {
  const [stars, setStars] = useState<any[]>([]);
  const [planets, setPlanets] = useState<CelestialObject[]>([]);
  const animationFrameRef = useRef<number>();

  useEffect(() => {
    let initialStars: any[] = [];
    for (let i = 0; i < 100; i++) {
        initialStars.push({ 
            id: `star-${i}`,
            x: Math.random() * 100,
            y: Math.random() * 100,
            size: Math.random() * 1.5 + 0.5,
            opacity: Math.random() * 0.4 + 0.1
        });
    }
    setStars(initialStars);

    let initialPlanets: CelestialObject[] = [
      { id: 1, x: 20, y: -20, size: 80, color: '#4A5568', speed: 0.02, hasRing: true },
      { id: 2, x: 70, y: -30, size: 40, color: '#C05621', speed: 0.03 },
      { id: 3, x: 50, y: -50, size: 20, color: '#A0AEC0', speed: 0.05 },
    ];
    setPlanets(initialPlanets);

  }, []);

  const moveElements = () => {
    setStars(prevStars => 
      prevStars.map(star => {
        let newY = star.y + star.size * 0.03;
        if (newY > 110) {
          newY = -10;
          star.x = Math.random() * 100;
        }
        return { ...star, y: newY };
      })
    );
    setPlanets(prevPlanets => 
      prevPlanets.map(planet => {
        let newY = planet.y + planet.speed;
        if (newY > 120) {
          newY = -20 - Math.random() * 30;
          planet.x = Math.random() * 80 + 10;
        }
        return { ...planet, y: newY };
      })
    );
    animationFrameRef.current = requestAnimationFrame(moveElements);
  };

  useEffect(() => {
    if (animate) {
      animationFrameRef.current = requestAnimationFrame(moveElements);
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
    <div className="absolute inset-0 w-full h-full bg-slate-900 overflow-hidden">
      {stars.map(star => (
        <Star key={star.id} x={star.x} y={star.y} size={star.size} opacity={star.opacity} />
      ))}
      {planets.map(planet => (
        <div 
          key={planet.id} 
          className="absolute rounded-full"
          style={{
            left: `${planet.x}%`,
            top: `${planet.y}%`,
            width: `${planet.size}px`,
            height: `${planet.size}px`,
            backgroundColor: planet.color,
            boxShadow: `inset -10px -10px 20px rgba(0,0,0,0.3)`,
            transition: 'top 2s linear'
          }}
        >
          {planet.hasRing && (
            <div 
              className="absolute border-2 rounded-full"
              style={{
                top: '50%',
                left: '-25%',
                width: '150%',
                height: '20%',
                borderColor: `${planet.color}80`,
                transform: 'translateY(-50%) rotate(-30deg)'
              }}
            />
          )}
        </div>
      ))}
    </div>
  );
};

export default PlanetaryBackground;
