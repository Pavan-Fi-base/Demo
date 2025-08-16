'use server';

/**
 * @fileOverview AI powered tool suggests optimal savings strategies, by analyzing user transaction history.
 *
 * - generateSavingsTips - A function that handles the generation of personalized savings tips.
 * - SavingsTipsInput - The input type for the generateSavingsTips function.
 * - SavingsTipsOutput - The return type for the generateSavingsTips function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const SavingsTipsInputSchema = z.object({
  transactionHistory: z
    .string()
    .describe(
      'A string containing the user transaction history.  Include dates, descriptions, and amounts.'
    ),
  financialGoals: z
    .string()
    .describe('A description of the users financial goals.'),
});
export type SavingsTipsInput = z.infer<typeof SavingsTipsInputSchema>;

const SavingsTipsOutputSchema = z.object({
  savingsTips: z.array(z.string()).describe('An array of personalized savings tips.'),
  reasoning: z.string().describe('The reasoning behind the suggested savings tips.'),
});
export type SavingsTipsOutput = z.infer<typeof SavingsTipsOutputSchema>;

export async function generateSavingsTips(input: SavingsTipsInput): Promise<SavingsTipsOutput> {
  return generateSavingsTipsFlow(input);
}

const prompt = ai.definePrompt({
  name: 'savingsTipsPrompt',
  input: {schema: SavingsTipsInputSchema},
  output: {schema: SavingsTipsOutputSchema},
  prompt: `You are a personal finance advisor specializing in providing personalized savings tips.

  Analyze the user's transaction history and financial goals to suggest optimal savings strategies. Balance risk and opportunity when creating these strategies. Be as specific as possible.

  Transaction History:
  {{transactionHistory}}

  Financial Goals:
  {{financialGoals}}

  Respond with an array of personalized savings tips and the reasoning behind the suggestions.
  `,
});

const generateSavingsTipsFlow = ai.defineFlow(
  {
    name: 'generateSavingsTipsFlow',
    inputSchema: SavingsTipsInputSchema,
    outputSchema: SavingsTipsOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
