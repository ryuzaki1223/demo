"use client";

import React from 'react';
import { Star } from 'lucide-react';

interface GameUIProps {
  score: number;
}

const GameUI: React.FC<GameUIProps> = ({ score }) => {
  return (
    <div className="absolute top-0 left-0 right-0 p-4 z-10 text-white flex justify-between items-center bg-black/20 backdrop-blur-sm">
      <div className="flex items-center gap-2 font-bold text-lg">
        <Star className="text-yellow-400" />
        <span>{score}</span>
      </div>
    </div>
  );
};

export default GameUI;
