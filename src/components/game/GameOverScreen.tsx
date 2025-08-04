"use client";

import React from 'react';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { HighScore } from '@/lib/firebase';
import { Loader2, Zap } from 'lucide-react';

interface GameOverScreenProps {
  score: number;
  highScores: HighScore[];
  isLoading: boolean;
  onRestart: () => void;
  aiExplanation: string;
  difficulty: 'easy' | 'medium' | 'hard';
}

const GameOverScreen: React.FC<GameOverScreenProps> = ({ score, highScores, isLoading, onRestart, aiExplanation, difficulty }) => {
  return (
    <motion.div
      initial={{ opacity: 0, backdropFilter: 'blur(0px)' }}
      animate={{ opacity: 1, backdropFilter: 'blur(8px)' }}
      exit={{ opacity: 0, backdropFilter: 'blur(0px)' }}
      className="absolute inset-0 z-20 flex items-center justify-center p-4 bg-black/50"
    >
      <Card className="w-full max-w-md text-center">
        <CardHeader>
          <CardTitle className="text-4xl font-bold font-headline">Mission Failed</CardTitle>
          <CardDescription>Your final score is:</CardDescription>
          <p className="text-5xl font-bold text-primary">{score}</p>
        </CardHeader>
        <CardContent>
          <h3 className="text-xl font-semibold mb-2">High Scores ({difficulty})</h3>
          {isLoading ? (
            <div className="flex justify-center items-center h-24">
              <Loader2 className="animate-spin" />
            </div>
          ) : (
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead className="text-center">Rank</TableHead>
                  <TableHead>Player</TableHead>
                  <TableHead className="text-right">Score</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {highScores.map((hs, index) => (
                  <TableRow key={hs.id}>
                    <TableCell className="font-medium text-center">{index + 1}</TableCell>
                    <TableCell>{hs.name}</TableCell>
                    <TableCell className="text-right">{hs.score}</TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          )}

          {aiExplanation && (
             <div className="mt-6 text-left p-3 bg-secondary rounded-lg border border-border">
                <h4 className="font-semibold flex items-center gap-2"><Zap size={16} className="text-primary"/> AI Difficulty Tuning:</h4>
                <p className="text-sm text-muted-foreground mt-1">{aiExplanation}</p>
             </div>
          )}

        </CardContent>
        <CardFooter className="flex justify-center">
          <Button size="lg" onClick={onRestart}>
            Restart Mission
          </Button>
        </CardFooter>
      </Card>
    </motion.div>
  );
};

export default GameOverScreen;
