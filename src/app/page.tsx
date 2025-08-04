"use client";

import React, { useState, useEffect, useRef, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Button } from '@/components/ui/button';
import StarfieldBackground from '@/components/game/StarfieldBackground';
import GameUI from '@/components/game/GameUI';
import GameOverScreen from '@/components/game/GameOverScreen';
import { PlayerIcon } from '@/components/icons/PlayerIcon';
import { EnemyIcon } from '@/components/icons/EnemyIcon';
import type { GameObject } from '@/types';
import { signIn, saveScore, getHighScores, HighScore } from '@/lib/firebase';
import { adjustDifficulty } from '@/ai/flows/dynamic-difficulty-tuning';
import { useToast } from '@/hooks/use-toast';

const GAME_WIDTH = 480;
const GAME_HEIGHT = 640;
const PLAYER_WIDTH = 50;
const PLAYER_HEIGHT = 50;
const ENEMY_WIDTH = 40;
const ENEMY_HEIGHT = 40;
const PLAYER_SPEED = 7;
const BULLET_SPEED = 10;
const ENEMY_BULLET_SPEED = 5;
const PLAYER_SHOOT_DELAY = 200;
const ENEMY_SHOOT_DELAY = 1500;
const INITIAL_HEALTH = 100;
const INITIAL_SPAWN_DELAY = 50;

type GameState = 'menu' | 'playing' | 'gameOver';

export default function AstroDefenderPage() {
  const [gameState, setGameState] = useState<GameState>('menu');
  const [userId, setUserId] = useState<string | null>(null);
  const { toast } = useToast();

  // Game state
  const [score, setScore] = useState(0);
  const [health, setHealth] = useState(INITIAL_HEALTH);
  const [playerPos, setPlayerPos] = useState({ x: GAME_WIDTH / 2 - PLAYER_WIDTH / 2, y: GAME_HEIGHT - 70 });
  const [enemies, setEnemies] = useState<GameObject[]>([]);
  const [bullets, setBullets] = useState<GameObject[]>([]);
  const [enemyBullets, setEnemyBullets] = useState<GameObject[]>([]);
  const [highScores, setHighScores] = useState<HighScore[]>([]);
  const [isLoading, setIsLoading] = useState({ scores: false, ai: false });
  
  // AI Difficulty state
  const [enemySpawnDelay, setEnemySpawnDelay] = useState(INITIAL_SPAWN_DELAY);
  const [difficultyExplanation, setDifficultyExplanation] = useState("");

  const keysPressed = useRef<Record<string, boolean>>({});
  const lastPlayerShotTime = useRef(0);
  const lastEnemySpawnTime = useRef(0);
  const lastEnemyShotTime = useRef(0);
  const gameLoopRef = useRef<number>();
  
  const resetGame = useCallback(() => {
    setScore(0);
    setHealth(INITIAL_HEALTH);
    setPlayerPos({ x: GAME_WIDTH / 2 - PLAYER_WIDTH / 2, y: GAME_HEIGHT - 70 });
    setEnemies([]);
    setBullets([]);
    setEnemyBullets([]);
    lastPlayerShotTime.current = 0;
    lastEnemySpawnTime.current = 0;
    lastEnemyShotTime.current = 0;
    setGameState('playing');
  }, []);

  useEffect(() => {
    const handleSignIn = async () => {
      try {
        const user = await signIn();
        if (user) {
          setUserId(user.uid);
        }
      } catch (error) {
        toast({
          variant: "destructive",
          title: "Firebase Auth Error",
          description: "Could not sign in anonymously. High scores will not be saved.",
        });
      }
    };
    handleSignIn();
  }, [toast]);
  
  const handleGameOver = useCallback(async () => {
    if (!userId) {
       toast({
          variant: "destructive",
          title: "Not Signed In",
          description: "Cannot save score.",
        });
    } else {
       saveScore(userId, score);
    }
   
    setIsLoading({ scores: true, ai: true });
    
    getHighScores()
      .then(setHighScores)
      .catch(() =>  toast({ variant: "destructive", title: "Error", description: "Could not fetch high scores." }))
      .finally(() => setIsLoading(prev => ({ ...prev, scores: false })));
      
    adjustDifficulty({ playerScore: score, playerHealth: health, enemySpawnDelay })
      .then(res => {
        setEnemySpawnDelay(res.adjustedEnemySpawnDelay);
        setDifficultyExplanation(res.explanation);
      })
      .catch(() => toast({ variant: "destructive", title: "Error", description: "AI difficulty tuner failed." }))
      .finally(() => setIsLoading(prev => ({ ...prev, ai: false })));

  }, [userId, score, health, enemySpawnDelay, toast]);

  const gameLoop = useCallback(() => {
    if (gameState !== 'playing') return;

    // Player Movement
    setPlayerPos(prev => {
      let newX = prev.x;
      if (keysPressed.current['ArrowLeft']) newX -= PLAYER_SPEED;
      if (keysPressed.current['ArrowRight']) newX += PLAYER_SPEED;
      return { ...prev, x: Math.max(0, Math.min(GAME_WIDTH - PLAYER_WIDTH, newX)) };
    });

    // Player Shooting
    if (Date.now() - lastPlayerShotTime.current > PLAYER_SHOOT_DELAY) {
      lastPlayerShotTime.current = Date.now();
      setBullets(b => [...b, { id: Date.now(), x: playerPos.x + PLAYER_WIDTH / 2 - 2.5, y: playerPos.y, width: 5, height: 15 }]);
    }
    
    // Enemy Spawning
    if (Date.now() - lastEnemySpawnTime.current > enemySpawnDelay * 10) {
        lastEnemySpawnTime.current = Date.now();
        setEnemies(e => [...e, { id: Date.now(), x: Math.random() * (GAME_WIDTH - ENEMY_WIDTH), y: -ENEMY_HEIGHT, width: ENEMY_WIDTH, height: ENEMY_HEIGHT }]);
    }

    // Enemy Movement & Shooting
    if (Date.now() - lastEnemyShotTime.current > ENEMY_SHOOT_DELAY && enemies.length > 0) {
      lastEnemyShotTime.current = Date.now();
      const randomEnemy = enemies[Math.floor(Math.random() * enemies.length)];
      setEnemyBullets(eb => [...eb, { id: Date.now(), x: randomEnemy.x + ENEMY_WIDTH / 2 - 2.5, y: randomEnemy.y + ENEMY_HEIGHT, width: 5, height: 25 }]);
    }
    
    setEnemies(e => e.map(en => ({ ...en, y: en.y + 2 })).filter(en => en.y < GAME_HEIGHT));
    setBullets(b => b.map(bu => ({ ...bu, y: bu.y - BULLET_SPEED })).filter(bu => bu.y > -bu.height));
    setEnemyBullets(eb => eb.map(bu => ({ ...bu, y: bu.y + ENEMY_BULLET_SPEED })).filter(bu => bu.y < GAME_HEIGHT));
    
    // Collision Detection
    setEnemies(prevEnemies => {
      const newBullets: GameObject[] = [];
      const remainingEnemies = prevEnemies.filter(enemy => {
        const hit = bullets.some(bullet => {
          const collision = bullet.x < enemy.x + enemy.width &&
            bullet.x + bullet.width > enemy.x &&
            bullet.y < enemy.y + enemy.height &&
            bullet.y + bullet.height > enemy.y;
          if (collision) newBullets.push(bullet);
          return collision;
        });
        if (hit) {
          setScore(s => s + 10);
        }
        return !hit;
      });
      setBullets(b => b.filter(bu => !newBullets.find(nb => nb.id === bu.id)));
      return remainingEnemies;
    });

    if (health > 0) {
      const playerRect = { ...playerPos, width: PLAYER_WIDTH, height: PLAYER_HEIGHT };
      
      enemies.forEach(enemy => {
        if (playerRect.x < enemy.x + enemy.width && playerRect.x + playerRect.width > enemy.x &&
            playerRect.y < enemy.y + enemy.height && playerRect.y + playerRect.height > enemy.y) {
          setHealth(h => Math.max(0, h - 30));
          setEnemies(e => e.filter(en => en.id !== enemy.id));
        }
      });

      enemyBullets.forEach(bullet => {
        if (playerRect.x < bullet.x + bullet.width && playerRect.x + playerRect.width > bullet.x &&
            playerRect.y < bullet.y + bullet.height && playerRect.y + playerRect.height > bullet.y) {
          setHealth(h => Math.max(0, h - 10));
          setEnemyBullets(eb => eb.filter(b => b.id !== bullet.id));
        }
      });
    }

    if (health <= 0) {
      setGameState('gameOver');
      handleGameOver();
    }

    gameLoopRef.current = requestAnimationFrame(gameLoop);
  }, [gameState, playerPos, bullets, enemies, enemyBullets, health, enemySpawnDelay, handleGameOver]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => { keysPressed.current[e.key] = true; };
    const handleKeyUp = (e: KeyboardEvent) => { keysPressed.current[e.key] = false; };
    window.addEventListener('keydown', handleKeyDown);
    window.addEventListener('keyup', handleKeyUp);

    if (gameState === 'playing') {
      gameLoopRef.current = requestAnimationFrame(gameLoop);
    }

    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      window.removeEventListener('keyup', handleKeyUp);
      if (gameLoopRef.current) {
        cancelAnimationFrame(gameLoopRef.current);
      }
    };
  }, [gameState, gameLoop]);

  return (
    <div className="flex flex-col items-center justify-center h-screen bg-background select-none">
      <AnimatePresence>
        {gameState === 'menu' && (
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.8 }}
            className="flex flex-col items-center text-center z-10 p-8 bg-card/50 backdrop-blur-sm rounded-xl shadow-2xl"
          >
            <h1 className="text-6xl font-bold font-headline text-primary-foreground mb-2">Astro Defender</h1>
            <p className="text-muted-foreground mb-8">The fate of the galaxy is in your hands.</p>
            <Button size="lg" onClick={() => setGameState('playing')}>Start Mission</Button>
          </motion.div>
        )}
      </AnimatePresence>

      <div
        className="relative overflow-hidden rounded-lg shadow-2xl shadow-primary/20 border-2 border-primary/50"
        style={{ width: GAME_WIDTH, height: GAME_HEIGHT }}
      >
        <StarfieldBackground />
        
        <AnimatePresence>
        {gameState === 'playing' && (
          <motion.div initial={{opacity: 0}} animate={{opacity: 1}} exit={{opacity: 0}}>
            <GameUI score={score} health={health} initialHealth={INITIAL_HEALTH} />
            <div style={{ position: 'absolute', left: playerPos.x, top: playerPos.y, width: PLAYER_WIDTH, height: PLAYER_HEIGHT }}>
              <PlayerIcon />
            </div>
            {enemies.map(enemy => (
              <div key={enemy.id} style={{ position: 'absolute', left: enemy.x, top: enemy.y, width: enemy.width, height: enemy.height }}>
                <EnemyIcon />
              </div>
            ))}
            {bullets.map(bullet => (
              <div key={bullet.id} className="bg-accent rounded-full" style={{ position: 'absolute', left: bullet.x, top: bullet.y, width: bullet.width, height: bullet.height, boxShadow: '0 0 8px hsl(var(--accent))' }} />
            ))}
            {enemyBullets.map(bullet => (
              <div key={bullet.id} className="bg-red-500 rounded-sm" style={{ position: 'absolute', left: bullet.x, top: bullet.y, width: bullet.width, height: bullet.height, boxShadow: '0 0 8px #f00' }} />
            ))}
          </motion.div>
        )}
        </AnimatePresence>

        <AnimatePresence>
          {gameState === 'gameOver' && (
             <GameOverScreen
              score={score}
              highScores={highScores}
              isLoading={isLoading.scores || isLoading.ai}
              onRestart={resetGame}
              aiExplanation={difficultyExplanation}
            />
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
