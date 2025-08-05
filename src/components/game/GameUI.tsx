
"use client";

import React from 'react';
import { Star, Heart, Shield } from 'lucide-react';

interface GameUIProps {
  score: number;
  health: number;
  maxHealth: number;
  hasShield: boolean;
  shieldTimeLeft: number;
}

const GameUI: React.FC<GameUIProps> = ({ score, health, maxHealth, hasShield, shieldTimeLeft }) => {
  return (
    <div className="absolute top-0 left-0 right-0 p-4 z-10 text-white flex justify-between items-center bg-black/20 backdrop-blur-sm">
      <div className="flex items-center gap-2 font-bold text-lg">
        <Star className="text-yellow-400" />
        <span>{score}</span>
      </div>
      <div className="flex items-center gap-4">
        {hasShield && (
            <div className="flex items-center gap-2 font-bold text-lg text-cyan-400">
                 <Shield className="animate-pulse" />
                 <span>{shieldTimeLeft > 0 ? shieldTimeLeft : ''}</span>
            </div>
        )}
        <div className="flex items-center gap-1">
          {Array.from({ length: maxHealth }).map((_, i) => (
            <Heart key={i} className={i < health ? 'text-red-500 fill-red-500' : 'text-gray-500'} />
          ))}
        </div>
      </div>
    </div>
  );
};

export default GameUI;
