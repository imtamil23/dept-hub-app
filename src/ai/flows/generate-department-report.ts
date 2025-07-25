// This file is machine-generated - edit with care!

'use server';

/**
 * @fileOverview A flow to generate short summaries or abstracts for a department's annual report.
 *
 * - generateDepartmentReport - A function that generates the department report.
 * - GenerateDepartmentReportInput - The input type for the generateDepartmentReport function.
 * - GenerateDepartmentReportOutput - The return type for the generateDepartmentReport function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GenerateDepartmentReportInputSchema = z.object({
  data: z.string().describe('The data to summarize for the department report.'),
});
export type GenerateDepartmentReportInput = z.infer<typeof GenerateDepartmentReportInputSchema>;

const GenerateDepartmentReportOutputSchema = z.object({
  summary: z.string().describe('A short summary of the department report.'),
});
export type GenerateDepartmentReportOutput = z.infer<typeof GenerateDepartmentReportOutputSchema>;

export async function generateDepartmentReport(input: GenerateDepartmentReportInput): Promise<GenerateDepartmentReportOutput> {
  return generateDepartmentReportFlow(input);
}

const generateDepartmentReportPrompt = ai.definePrompt({
  name: 'generateDepartmentReportPrompt',
  input: {schema: GenerateDepartmentReportInputSchema},
  output: {schema: GenerateDepartmentReportOutputSchema},
  prompt: `You are an AI assistant helping to generate a department report.
  Please provide a concise summary of the following data:
  \n
  {{{data}}}
  `,
});

const generateDepartmentReportFlow = ai.defineFlow(
  {
    name: 'generateDepartmentReportFlow',
    inputSchema: GenerateDepartmentReportInputSchema,
    outputSchema: GenerateDepartmentReportOutputSchema,
  },
  async input => {
    const {output} = await generateDepartmentReportPrompt(input);
    return output!;
  }
);
