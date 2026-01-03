'use server';

/**
 * @fileOverview Calculates a fair monetary reward for travelers based on factors like distance, item size/weight, and urgency.
 *
 * - calculateTravelerReward - A function that calculates the reward for a traveler.
 * - CalculateTravelerRewardInput - The input type for the calculateTravelerReward function.
 * - CalculateTravelerRewardOutput - The return type for the calculateTravelerReward function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const CalculateTravelerRewardInputSchema = z.object({
  distanceMiles: z.number().describe('The distance of the journey in miles.'),
  itemWeightKg: z.number().describe('The weight of the item in kilograms.'),
  isUrgent: z.boolean().describe('Whether the delivery is urgent.'),
  startLocation: z.string().describe('The starting location of the delivery.'),
  endLocation: z.string().describe('The destination of the delivery.'),
});
export type CalculateTravelerRewardInput = z.infer<typeof CalculateTravelerRewardInputSchema>;

const CalculateTravelerRewardOutputSchema = z.object({
  rewardAmountUSD: z.number().describe('The recommended reward amount in US dollars.'),
  reasoning: z.string().describe('The reasoning behind the reward amount calculation.'),
});
export type CalculateTravelerRewardOutput = z.infer<typeof CalculateTravelerRewardOutputSchema>;

export async function calculateTravelerReward(input: CalculateTravelerRewardInput): Promise<CalculateTravelerRewardOutput> {
  return calculateTravelerRewardFlow(input);
}

const prompt = ai.definePrompt({
  name: 'calculateTravelerRewardPrompt',
  input: {schema: CalculateTravelerRewardInputSchema},
  output: {schema: CalculateTravelerRewardOutputSchema},
  prompt: `You are an expert in determining fair compensation for delivery services.

  Based on the following information, calculate a fair reward amount in US dollars for a traveler delivering an item:

  Distance: {{distanceMiles}} miles
  Item Weight: {{itemWeightKg}} kg
  Urgent: {{#if isUrgent}}Yes{{else}}No{{/if}}
  Starting Location: {{startLocation}}
  Ending Location: {{endLocation}}

  Consider these factors when determining the reward:
  - Base compensation for distance traveled.
  - Additional compensation for heavier items.
  - Significantly increased compensation for urgent deliveries.
  - Location, factor in cost of living and average wages.

  Provide a reward amount that is fair to both the traveler and the requestor. Explain your reasoning behind the calculated reward amount. The rewardAmountUSD should be a number.
  `,
});

const calculateTravelerRewardFlow = ai.defineFlow(
  {
    name: 'calculateTravelerRewardFlow',
    inputSchema: CalculateTravelerRewardInputSchema,
    outputSchema: CalculateTravelerRewardOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
