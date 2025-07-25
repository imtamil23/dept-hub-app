'use server';

import { suggestAchievements, SuggestAchievementsInput } from '@/ai/flows/achievement-auto-suggest';
import { z } from 'zod';

const schema = z.object({
  text: z.string().min(10, { message: 'Please enter at least 10 characters.' }),
});

type State = {
  achievements?: string[];
  error?: string;
  message?: string;
};

export async function suggest(
  prevState: State,
  formData: FormData,
): Promise<State> {
  const validatedFields = schema.safeParse({
    text: formData.get('text'),
  });

  if (!validatedFields.success) {
    return {
      error: validatedFields.error.flatten().fieldErrors.text?.[0],
    };
  }

  try {
    const input: SuggestAchievementsInput = {
      text: validatedFields.data.text,
    };
    const result = await suggestAchievements(input);
    if (!result.achievements || result.achievements.length === 0) {
        return { message: 'No achievements found in the provided text.' };
    }
    return { achievements: result.achievements };
  } catch (e) {
    return { error: 'An unexpected error occurred. Please try again.' };
  }
}
