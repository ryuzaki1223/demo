'use server';

/**
 * @fileOverview An AI agent for dynamically adjusting the game difficulty.
 * 
 * - adjustDifficulty - A function that adjusts the game difficulty based on player performance.
 * - AdjustDifficultyInput - The input type for the adjustDifficulty function.
 * - AdjustDifficultyOutput - The return type for the adjustDifficulty function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const AdjustDifficultyInputSchema = z.object({
  playerScore: z.number().describe('The player score from the previous game session.'),
  enemySpawnDelay: z.number().describe('The current delay between enemy spawns.'),
  playerHealth: z.number().describe('The remaining health of the player when the game ended.'),
  minSpawnDelay: z.number().describe('The minimum allowed spawn delay for the current difficulty.'),
  maxSpawnDelay: z.number().describe('The maximum allowed spawn delay for the current difficulty.')
});
export type AdjustDifficultyInput = z.infer<typeof AdjustDifficultyInputSchema>;

const AdjustDifficultyOutputSchema = z.object({
  adjustedEnemySpawnDelay:
    z.number().describe('The adjusted delay between enemy spawns, lower values mean more frequent spawns.'),
  explanation: z.string().describe('The reasoning behind the difficulty adjustment.'),
});
export type AdjustDifficultyOutput = z.infer<typeof AdjustDifficultyOutputSchema>;

export async function adjustDifficulty(input: AdjustDifficultyInput): Promise<AdjustDifficultyOutput> {
  return adjustDifficultyFlow(input);
}

const adjustDifficultyPrompt = ai.definePrompt({
  name: 'adjustDifficultyPrompt',
  input: {schema: AdjustDifficultyInputSchema},
  output: {schema: AdjustDifficultyOutputSchema},
  prompt: `You are an expert game difficulty tuner. Based on the player's performance in the previous game session, you will adjust the enemy spawn rate to provide a balanced and challenging experience.

  Here is the player's performance data:
  - Score: {{{playerScore}}}
  - Current Enemy Spawn Delay: {{{enemySpawnDelay}}}
  - Remaining Health: {{{playerHealth}}}
  - Difficulty Range (Spawn Delay): {{{minSpawnDelay}}} (harder) to {{{maxSpawnDelay}}} (easier)

  Consider these factors when adjusting the enemy spawn delay:
  - A high score indicates the game is too easy, so decrease the enemy spawn delay.
  - A low score might mean the game is too hard, so you could slightly increase the enemy spawn delay.
  - If the player ended the game with high health, the game might be too easy.
  - If the player ended with low health (or zero), the difficulty might be just right or too hard.

  Explain the reasoning behind the adjustment in the 'explanation' field.
  Return the adjusted enemy spawn delay in the 'adjustedEnemySpawnDelay' field. 
  The adjustedEnemySpawnDelay must be an integer between {{{minSpawnDelay}}} and {{{maxSpawnDelay}}}.
  If the game seems well-balanced, slightly vary the difficulty to keep it engaging, but stay within the allowed range.
  `,
});

const adjustDifficultyFlow = ai.defineFlow(
  {
    name: 'adjustDifficultyFlow',
    inputSchema: AdjustDifficultyInputSchema,
    outputSchema: AdjustDifficultyOutputSchema,
  },
  async input => {
    const {output} = await adjustDifficultyPrompt(input);
    return output!;
  }
);
