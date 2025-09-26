'use server';

/**
 * @fileOverview Generates AI-powered investment tips based on the investment amount and time period.
 *
 * - generateInvestmentTips - A function that generates investment tips.
 * - GenerateInvestmentTipsInput - The input type for the generateInvestmentTips function.
 * - GenerateInvestmentTipsOutput - The return type for the generateInvestmentTips function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GenerateInvestmentTipsInputSchema = z.object({
  investmentAmount: z.number().describe('The total investment amount.'),
  timePeriod: z.number().describe('The investment time period in years.'),
});
export type GenerateInvestmentTipsInput = z.infer<typeof GenerateInvestmentTipsInputSchema>;

const GenerateInvestmentTipsOutputSchema = z.object({
  tips: z.array(z.string()).describe('AI-powered investment tips.'),
  isRelevant: z.boolean().describe('Whether the investment tips are relevant to the user.'),
});
export type GenerateInvestmentTipsOutput = z.infer<typeof GenerateInvestmentTipsOutputSchema>;

export async function generateInvestmentTips(input: GenerateInvestmentTipsInput): Promise<GenerateInvestmentTipsOutput> {
  return generateInvestmentTipsFlow(input);
}

const investmentTipsPrompt = ai.definePrompt({
  name: 'investmentTipsPrompt',
  input: {schema: GenerateInvestmentTipsInputSchema},
  output: {schema: GenerateInvestmentTipsOutputSchema},
  prompt: `You are an AI investment advisor. Based on the investment amount and time period, provide investment tips to the user.

Investment Amount: {{{investmentAmount}}}
Time Period: {{{timePeriod}}} years

Give a list of investment tips that are pertinent to the investment in the given time period.`, 
});

const generateInvestmentTipsFlow = ai.defineFlow(
  {
    name: 'generateInvestmentTipsFlow',
    inputSchema: GenerateInvestmentTipsInputSchema,
    outputSchema: GenerateInvestmentTipsOutputSchema,
  },
  async input => {
    const {output} = await investmentTipsPrompt(input);
    return output!;
  }
);
