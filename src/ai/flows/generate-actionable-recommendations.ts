'use server';
/**
 * @fileOverview Generates actionable recommendations based on assessment responses.
 *
 * - generateActionableRecommendations - A function that generates actionable recommendations.
 * - GenerateActionableRecommendationsInput - The input type for the generateActionableRecommendations function.
 * - GenerateActionableRecommendationsOutput - The return type for the generateActionableRecommendations function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GenerateActionableRecommendationsInputSchema = z.object({
  domainName: z.string().describe('The name of the AI governance domain.'),
  maturityScore: z.number().describe('The maturity score for the domain (0-100).'),
  assessmentResponses: z.string().describe('The assessment responses as a stringified JSON.'),
});

export type GenerateActionableRecommendationsInput = z.infer<typeof GenerateActionableRecommendationsInputSchema>;

const GenerateActionableRecommendationsOutputSchema = z.object({
  recommendations: z.array(z.string()).describe('An array of actionable recommendations to improve AI governance, ethics, and security.'),
});

export type GenerateActionableRecommendationsOutput = z.infer<typeof GenerateActionableRecommendationsOutputSchema>;

export async function generateActionableRecommendations(input: GenerateActionableRecommendationsInput): Promise<GenerateActionableRecommendationsOutput> {
  return generateActionableRecommendationsFlow(input);
}

const prompt = ai.definePrompt({
  name: 'generateActionableRecommendationsPrompt',
  input: {
    schema: GenerateActionableRecommendationsInputSchema,
  },
  output: {
    schema: GenerateActionableRecommendationsOutputSchema,
  },
  prompt: `You are an AI governance expert. Based on the AI governance domain, its maturity score, and the assessment responses, generate actionable recommendations to improve AI governance, ethics, and security.

AI Governance Domain: {{{domainName}}}
Maturity Score: {{{maturityScore}}}
Assessment Responses: {{{assessmentResponses}}}

Please provide a list of actionable recommendations. Each recommendation should be concise and directly related to improving the specific domain. Return the list as a JSON array of strings.
`,
});

const generateActionableRecommendationsFlow = ai.defineFlow(
  {
    name: 'generateActionableRecommendationsFlow',
    inputSchema: GenerateActionableRecommendationsInputSchema,
    outputSchema: GenerateActionableRecommendationsOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
