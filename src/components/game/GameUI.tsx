"use client";

import React from 'react';
import { Progress } from "@/components/ui/progress";
import { Heart, Star } from 'lucide-react';

interface GameUIProps {
  score: number;
  health: number;
  initialHealth: number;
}

const GameUI: React.FC<GameUIProps> = ({ score, health, initialHealth }) => {
  const healthPercentage = (health / initialHealth) * 100;

  return (
    <div className="absolute top-0 left-0 right-0 p-4 z-10 text-white flex justify-between items-center bg-black/20 backdrop-blur-sm">
      <div className="flex items-center gap-2 font-bold text-lg">
        <Star className="text-yellow-400" />
        <span>{score}</span>
      </div>
      <div className="flex items-center gap-2 w-1/3">
        <Heart className="text-red-500" />
        <Progress value={healthPercentage} className="h-4 [&>div]:bg-red-500" />
      </div>
    </div>
  );
};

export default GameUI;
