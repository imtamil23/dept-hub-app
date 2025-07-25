'use server';

import { suggestAchievements, SuggestAchievementsInput } from '@/ai/flows/achievement-auto-suggest';
import { z } from 'zod';

const MAX_FILE_SIZE = 5 * 1024 * 1024; // 5MB
const ACCEPTED_IMAGE_TYPES = ["image/jpeg", "image/jpg", "image/png", "image/webp"];


const schema = z.object({
  text: z.string().min(10, { message: 'Please enter at least 10 characters.' }),
  photo: z
    .instanceof(File)
    .optional()
    .refine((file) => !file || file.size <= MAX_FILE_SIZE, `Max image size is 5MB.`)
    .refine(
        (file) => !file || ACCEPTED_IMAGE_TYPES.includes(file.type),
        "Only .jpg, .jpeg, .png and .webp formats are supported."
    ),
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
    photo: formData.get('photo') instanceof File && (formData.get('photo') as File).size > 0 ? formData.get('photo') : undefined,
  });

  if (!validatedFields.success) {
    const fieldErrors = validatedFields.error.flatten().fieldErrors;
    return {
      error: fieldErrors.text?.[0] || fieldErrors.photo?.[0],
    };
  }

  try {
    const { text, photo } = validatedFields.data;
    const input: SuggestAchievementsInput = { text };

    if (photo) {
      const buffer = await photo.arrayBuffer();
      const base64 = Buffer.from(buffer).toString('base64');
      input.photoDataUri = `data:${photo.type};base64,${base64}`;
    }

    const result = await suggestAchievements(input);
    if (!result.achievements || result.achievements.length === 0) {
        return { message: 'No achievements found in the provided text.' };
    }
    return { achievements: result.achievements };
  } catch (e) {
    console.error(e);
    return { error: 'An unexpected error occurred. Please try again.' };
  }
}
