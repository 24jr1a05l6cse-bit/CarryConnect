'use server';
/**
 * @fileOverview Matches delivery requests with travelers going to the same destination.
 *
 * - matchRequestsWithTravelers - A function that matches requests with travelers.
 * - MatchRequestsWithTravelersInput - The input type for the matchRequestsWithTravelers function.
 * - MatchRequestsWithTravelersOutput - The return type for the matchRequestsWithTravelers function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const MatchRequestsWithTravelersInputSchema = z.object({
  requestDetails: z
    .string()
    .describe('Details of the delivery request, including origin, destination, and item description.'),
  travelerRoutes: z
    .string()
    .array()
    .describe('An array of strings describing the routes of available travelers.'),
});
export type MatchRequestsWithTravelersInput = z.infer<typeof MatchRequestsWithTravelersInputSchema>;

const MatchRequestsWithTravelersOutputSchema = z.object({
  matchedTravelers: z
    .string()
    .array()
    .describe('An array of strings, each representing a traveler whose route matches the delivery request.'),
});
export type MatchRequestsWithTravelersOutput = z.infer<typeof MatchRequestsWithTravelersOutputSchema>;

export async function matchRequestsWithTravelers(
  input: MatchRequestsWithTravelersInput
): Promise<MatchRequestsWithTravelersOutput> {
  return matchRequestsWithTravelersFlow(input);
}

const prompt = ai.definePrompt({
  name: 'matchRequestsWithTravelersPrompt',
  input: {schema: MatchRequestsWithTravelersInputSchema},
  output: {schema: MatchRequestsWithTravelersOutputSchema},
  prompt: `You are an expert in logistics and route optimization. Given a delivery request and a list of traveler routes, identify the travelers whose routes best match the delivery request. The matching should be based on the origin and destination provided in the request details.

Delivery Request Details: {{{requestDetails}}}

Traveler Routes:
{{#each travelerRoutes}}
- {{{this}}}
{{/each}}

Output the travelers whose routes align with the delivery request.
`,
});

const matchRequestsWithTravelersFlow = ai.defineFlow(
  {
    name: 'matchRequestsWithTravelersFlow',
    inputSchema: MatchRequestsWithTravelersInputSchema,
    outputSchema: MatchRequestsWithTravelersOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
