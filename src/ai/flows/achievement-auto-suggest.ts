'use server';

/**
 * @fileOverview A flow that uses AI to suggest achievements from user notes or blogs.
 *
 * - suggestAchievements - A function that handles the achievement suggestion process.
 * - SuggestAchievementsInput - The input type for the suggestAchievements function.
 * - SuggestAchievementsOutput - The return type for the suggestAchievements function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const SuggestAchievementsInputSchema = z.object({
  text: z
    .string()
    .describe(
      'The text from which to extract achievements, this could be personal notes or a blog post.'
    ),
});
export type SuggestAchievementsInput = z.infer<typeof SuggestAchievementsInputSchema>;

const SuggestAchievementsOutputSchema = z.object({
  achievements: z
    .array(z.string())
    .describe('An array of suggested achievements extracted from the text.'),
});
export type SuggestAchievementsOutput = z.infer<typeof SuggestAchievementsOutputSchema>;

export async function suggestAchievements(input: SuggestAchievementsInput): Promise<SuggestAchievementsOutput> {
  return suggestAchievementsFlow(input);
}

const prompt = ai.definePrompt({
  name: 'suggestAchievementsPrompt',
  input: {schema: SuggestAchievementsInputSchema},
  output: {schema: SuggestAchievementsOutputSchema},
  prompt: `You are an AI assistant helping students extract achievements from their notes or blog posts.

  Analyze the following text and identify potential achievements. Return them as a list of strings.

  Text: {{{text}}}

  Achievements:`,
});

const suggestAchievementsFlow = ai.defineFlow(
  {
    name: 'suggestAchievementsFlow',
    inputSchema: SuggestAchievementsInputSchema,
    outputSchema: SuggestAchievementsOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
