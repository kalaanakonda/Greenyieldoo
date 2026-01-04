'use server';

/**
 * @fileOverview AI-powered yield strategy suggestion flow.
 *
 * - suggestYieldStrategies - A function that suggests yield strategies.
 * - YieldStrategyInput - The input type for the suggestYieldStrategies function.
 * - YieldStrategyOutput - The return type for the suggestYieldStrategies function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const RiskToleranceSchema = z.enum(['low', 'medium', 'high']);

const InvestmentPortfolioSchema = z.object({
  stablecoins: z.number().describe('The amount of stablecoins in the portfolio.'),
  eth: z.number().describe('The amount of ETH in the portfolio.'),
  btc: z.number().describe('The amount of BTC in the portfolio.'),
  other: z.record(z.number()).describe('Other crypto assets in the portfolio and their amounts.'),
});

const YieldStrategyInputSchema = z.object({
  riskTolerance: RiskToleranceSchema.describe('The risk tolerance of the user (low, medium, or high).'),
  investmentPortfolio: InvestmentPortfolioSchema.describe('The user investment portfolio.'),
});

export type YieldStrategyInput = z.infer<typeof YieldStrategyInputSchema>;

const YieldStrategyOutputSchema = z.object({
  suggestedStrategies: z.array(
    z.object({
      protocol: z.string().describe('The name of the DeFi protocol.'),
      asset: z.string().describe('The asset to be deposited (e.g., USDT, ETH).'),
      apy: z.number().describe('The annual percentage yield (APY).'),
      riskScore: z.number().describe('The risk score associated with the strategy (0-10).'),
      description: z.string().describe('A brief description of the strategy.'),
    })
  ).describe('A list of suggested yield strategies based on risk tolerance and portfolio.'),
});

export type YieldStrategyOutput = z.infer<typeof YieldStrategyOutputSchema>;

export async function suggestYieldStrategies(input: YieldStrategyInput): Promise<YieldStrategyOutput> {
  return suggestYieldStrategiesFlow(input);
}

const prompt = ai.definePrompt({
  name: 'yieldStrategyPrompt',
  input: {schema: YieldStrategyInputSchema},
  output: {schema: YieldStrategyOutputSchema},
  prompt: `You are an AI-powered assistant that suggests optimal yield strategies in DeFi.

  Based on the user's risk tolerance ({{{riskTolerance}}}) and investment portfolio ({{{investmentPortfolio}}}), analyze various DeFi protocols and market conditions to suggest the best yield strategies.

  Consider factors like APY, risk score, and asset types to provide personalized recommendations.
  Return your answer as a json, according to the schema. Do not include any additional explanation.
  `,
});

const suggestYieldStrategiesFlow = ai.defineFlow(
  {
    name: 'suggestYieldStrategiesFlow',
    inputSchema: YieldStrategyInputSchema,
    outputSchema: YieldStrategyOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
