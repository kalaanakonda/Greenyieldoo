'use server';

/**
 * @fileOverview An AI agent that assesses user risk profiles and provides tailored yield strategies.
 *
 * - assessRiskAndSuggestStrategies - A function that handles the risk assessment and strategy suggestion process.
 * - RiskAssessmentInput - The input type for the assessRiskAndSuggestStrategies function.
 * - RiskAssessmentOutput - The return type for the assessRiskAndSuggestStrategies function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const RiskAssessmentInputSchema = z.object({
  investmentExperience: z
    .string()
    .describe('The user\'s level of investment experience (e.g., none, beginner, intermediate, expert).'),
  riskTolerance: z
    .string()
    .describe('The user\'s risk tolerance (e.g., low, medium, high).'),
  investmentGoals: z
    .string()
    .describe('The user\'s investment goals (e.g., retirement, short-term gains, long-term growth).'),
  investmentAmount: z
    .number()
    .describe('The amount the user is planning to invest.'),
});
export type RiskAssessmentInput = z.infer<typeof RiskAssessmentInputSchema>;

const RiskAssessmentOutputSchema = z.object({
  riskProfile: z.string().describe('A summary of the user\'s risk profile based on their input.'),
  suggestedStrategies: z
    .string()
    .describe('Tailored yield strategies that align with the user\'s risk appetite.'),
});
export type RiskAssessmentOutput = z.infer<typeof RiskAssessmentOutputSchema>;

export async function assessRiskAndSuggestStrategies(
  input: RiskAssessmentInput
): Promise<RiskAssessmentOutput> {
  return assessRiskAndSuggestStrategiesFlow(input);
}

const prompt = ai.definePrompt({
  name: 'riskAssessmentPrompt',
  input: {schema: RiskAssessmentInputSchema},
  output: {schema: RiskAssessmentOutputSchema},
  prompt: `You are an AI assistant that assesses user risk profiles and suggests tailored yield strategies.

  Based on the following information, provide a summary of the user\'s risk profile and suggest yield strategies that align with their risk appetite.

  Investment Experience: {{{investmentExperience}}}
  Risk Tolerance: {{{riskTolerance}}}
  Investment Goals: {{{investmentGoals}}}
  Investment Amount: {{{investmentAmount}}}

  Respond in a clear and concise manner.
  Do not mention that you are an AI.
  Format your response as follows:

  Risk Profile: [Summary of risk profile]
  Suggested Strategies: [List of tailored yield strategies]`,
});

const assessRiskAndSuggestStrategiesFlow = ai.defineFlow(
  {
    name: 'assessRiskAndSuggestStrategiesFlow',
    inputSchema: RiskAssessmentInputSchema,
    outputSchema: RiskAssessmentOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
