'use server';

/**
 * @fileOverview This file defines a Genkit flow to suggest content for a PDF report based on AI governance assessment results.
 *
 * - `suggestPdfReportContent` -  A function that takes assessment data and returns suggested content for a PDF report.
 * - `SuggestPdfReportContentInput` - The input type for the `suggestPdfReportContent` function.
 * - `SuggestPdfReportContentOutput` - The output type for the `suggestPdfReportContent` function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

// Define the input schema
const SuggestPdfReportContentInputSchema = z.object({
  domainScores: z.record(z.string(), z.number()).describe('A map of domain names to their maturity scores (0-100).'),
  recommendations: z.record(z.string(), z.array(z.string())).describe('A map of domain names to lists of actionable recommendations.'),
  clientName: z.string().describe('The name of the client or organization.'),
});
export type SuggestPdfReportContentInput = z.infer<typeof SuggestPdfReportContentInputSchema>;

// Define the output schema
const SuggestPdfReportContentOutputSchema = z.object({
  suggestedSections: z.array(z.string()).describe('An array of suggested section titles and content snippets for the PDF report.'),
});
export type SuggestPdfReportContentOutput = z.infer<typeof SuggestPdfReportContentOutputSchema>;

// Exported function to call the flow
export async function suggestPdfReportContent(input: SuggestPdfReportContentInput): Promise<SuggestPdfReportContentOutput> {
  return suggestPdfReportContentFlow(input);
}

// Define the prompt
const suggestPdfReportContentPrompt = ai.definePrompt({
  name: 'suggestPdfReportContentPrompt',
  input: {schema: z.object({
    domainScores: z.string(),
    recommendations: z.string(),
    clientName: z.string(),
  })},
  output: {schema: SuggestPdfReportContentOutputSchema},
  prompt: `You are an AI report writer specializing in AI governance and maturity assessments. Your task is to generate suggestions for the content of a PDF report based on the assessment data provided.

  Here's the client's assessment data:
  Client Name: {{{clientName}}}
  Domain Scores: {{{domainScores}}}
  Recommendations: {{{recommendations}}}

  Based on this data, suggest several sections that would be valuable to include in the PDF report, including titles and brief descriptions of the content. Focus on key findings, areas for improvement, and the overall maturity level.  Structure the suggestions to be clear, concise, and actionable for executive leadership.

  The suggested sections should cover the high level concepts in the assessment, and not repeat items in the recommendations.
  Return the suggested sections as an array of strings.
  `,
});

// Define the flow
const suggestPdfReportContentFlow = ai.defineFlow(
  {
    name: 'suggestPdfReportContentFlow',
    inputSchema: SuggestPdfReportContentInputSchema,
    outputSchema: SuggestPdfReportContentOutputSchema,
  },
  async input => {
    const {output} = await suggestPdfReportContentPrompt({
      ...input,
      domainScores: JSON.stringify(input.domainScores),
      recommendations: JSON.stringify(input.recommendations),
    });
    return output!;
  }
);
