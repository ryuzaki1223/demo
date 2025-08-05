"use client";

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import { getHighScores, HighScore } from '@/lib/firebase';
import { useToast } from '@/hooks/use-toast';
import { Loader2 } from 'lucide-react';

type Difficulty = 'easy' | 'medium' | 'hard';

export default function HighScoresPage() {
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
    <div className="flex flex-col items-center justify-center h-screen bg-background p-4">
      <Card className="w-full max-w-lg">
        <CardHeader className="text-center">
          <CardTitle className="text-4xl font-bold font-headline">High Scores</CardTitle>
          <CardDescription>Top 5 players across all difficulty levels</CardDescription>
        </CardHeader>
        <CardContent>
          <Tabs defaultValue="medium" className="w-full">
            <TabsList className="grid w-full grid-cols-3">
              <TabsTrigger value="easy">Easy</TabsTrigger>
              <TabsTrigger value="medium">Medium</TabsTrigger>
              <TabsTrigger value="hard">Hard</TabsTrigger>
            </TabsList>
            <TabsContent value="easy">{renderScoreTable('easy')}</TabsContent>
            <TabsContent value="medium">{renderScoreTable('medium')}</TabsContent>
            <TabsContent value="hard">{renderScoreTable('hard')}</TabsContent>
          </Tabs>
        </CardContent>
      </Card>
      <Link href="/" passHref className="mt-6">
        <Button variant="outline">Back to Menu</Button>
      </Link>
    </div>
  );
}
