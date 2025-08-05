
"use client";

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import { getHighScores, HighScore } from '@/lib/firebase';
import { useToast } from '@/hooks/use-toast';
import { Loader2, ArrowLeft, Mouse, Move, Zap, Shield, Heart } from 'lucide-react';
import { CKGamingLogo } from '@/components/icons/CKGamingLogo';

type Difficulty = 'easy' | 'medium' | 'hard';

export default function WelcomePage() {
  const [scores, setScores] = useState<Record<Difficulty, HighScore[]>>({
    easy: [],
    medium: [],
    hard: [],
  });
  const [isLoading, setIsLoading] = useState(true);
  const { toast } = useToast();

  useEffect(() => {
    const fetchScores = async () => {
      setIsLoading(true);
      try {
        const [easyScores, mediumScores, hardScores] = await Promise.all([
          getHighScores('easy'),
          getHighScores('medium'),
          getHighScores('hard'),
        ]);
        setScores({
          easy: easyScores,
          medium: mediumScores,
          hard: hardScores,
        });
      } catch (error) {
        toast({
          variant: 'destructive',
          title: 'Error',
          description: 'Could not fetch high scores.',
        });
      } finally {
        setIsLoading(false);
      }
    };
    fetchScores();
  }, [toast]);

  const renderScoreTable = (difficulty: Difficulty) => {
    if (isLoading) {
      return (
        <div className="flex justify-center items-center h-48">
          <Loader2 className="animate-spin" size={32} />
        </div>
      );
    }
    if (scores[difficulty].length === 0) {
        return <p className="text-muted-foreground text-center py-8">No scores recorded for this difficulty yet.</p>
    }
    return (
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead className="w-[80px] text-center">Rank</TableHead>
            <TableHead>Player</TableHead>
            <TableHead className="text-right">Score</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {scores[difficulty].map((hs, index) => (
            <TableRow key={hs.id}>
              <TableCell className="font-medium text-center">{index + 1}</TableCell>
              <TableCell>{hs.name}</TableCell>
              <TableCell className="text-right">{hs.score}</TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    );
  }

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-background p-4">
       <Link href="/" className="absolute top-8">
         <CKGamingLogo />
       </Link>
      <Card className="w-full max-w-2xl mt-32">
        <CardHeader className="text-center">
          <CardTitle className="text-4xl font-bold font-headline">Instructions & High Scores</CardTitle>
          <CardDescription>Everything you need to know to become a CK Fighter ace!</CardDescription>
        </CardHeader>
        <CardContent>
          <Tabs defaultValue="instructions" className="w-full">
            <TabsList className="grid w-full grid-cols-4">
              <TabsTrigger value="instructions">How to Play</TabsTrigger>
              <TabsTrigger value="easy">Easy Scores</TabsTrigger>
              <TabsTrigger value="medium">Medium Scores</TabsTrigger>
              <TabsTrigger value="hard">Hard Scores</TabsTrigger>
            </TabsList>
            <TabsContent value="instructions" className="mt-4 p-4 border rounded-md">
                <h3 className="text-xl font-bold mb-4">Objective</h3>
                <p className="text-muted-foreground mb-6">Survive the asteroid field for as long as possible, destroy enemies, and defeat the powerful bosses that appear at every 100 points to achieve the highest score!</p>
                
                <h3 className="text-xl font-bold mb-4">Controls</h3>
                <ul className="space-y-3 text-muted-foreground">
                    <li className="flex items-center gap-3"><Move className="text-primary"/> Use the <kbd>Arrow Keys</kbd> on your keyboard to move your ship left and right.</li>
                    <li className="flex items-center gap-3"><Mouse className="text-primary"/> <kbd>Left-click</kbd> your mouse to fire your ship's laser cannons.</li>
                </ul>

                <h3 className="text-xl font-bold mt-6 mb-4">Power-Ups</h3>
                 <ul className="space-y-3 text-muted-foreground">
                    <li className="flex items-center gap-3"><Heart className="text-red-500"/> The Health pack restores one point of health.</li>
                    <li className="flex items-center gap-3"><Shield className="text-cyan-400"/> The Shield protects you from a single hit. Lasts for 10 seconds.</li>
                </ul>

                <h3 className="text-xl font-bold mt-6 mb-4">The Boss</h3>
                 <ul className="space-y-3 text-muted-foreground">
                    <li className="flex items-center gap-3"><Zap className="text-yellow-400"/> A powerful boss will appear every 100 points.</li>
                     <li className="flex items-center gap-3"><Zap className="text-yellow-400"/> Each boss is stronger than the last. Defeat it to earn a massive score bonus!</li>
                </ul>

            </TabsContent>
            <TabsContent value="easy">{renderScoreTable('easy')}</TabsContent>
            <TabsContent value="medium">{renderScoreTable('medium')}</TabsContent>
            <TabsContent value="hard">{renderScoreTable('hard')}</TabsContent>
          </Tabs>
        </CardContent>
      </Card>
      <Link href="/game" passHref className="mt-6">
        <Button size="lg" variant="default">Start Mission</Button>
      </Link>
    </div>
  );
}
