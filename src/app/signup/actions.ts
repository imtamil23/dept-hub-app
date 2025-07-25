
'use server';

import { z } from 'zod';
import { auth } from '@/lib/firebase';
import { createUserWithEmailAndPassword, updateProfile } from 'firebase/auth';

const schema = z.object({
    firstName: z.string().min(1, { message: 'First name is required.' }),
    lastName: z.string().min(1, { message: 'Last name is required.' }),
    email: z.string().email({ message: 'Please enter a valid email address.' }),
    password: z.string().min(6, { message: 'Password must be at least 6 characters.' }),
});

type State = {
  error?: string;
  message?: string;
  userId?: string;
};

export async function signup(
  prevState: State,
  formData: FormData,
): Promise<State> {
  const validatedFields = schema.safeParse(Object.fromEntries(formData.entries()));

  if (!validatedFields.success) {
    const errors = validatedFields.error.flatten().fieldErrors;
    return {
      error: errors.firstName?.[0] || errors.lastName?.[0] || errors.email?.[0] || errors.password?.[0],
    };
  }

  const { firstName, lastName, email, password } = validatedFields.data;

  try {
    const userCredential = await createUserWithEmailAndPassword(auth, email, password);
    await updateProfile(userCredential.user, {
        displayName: `${firstName} ${lastName}`,
    });
    return { message: 'Account created successfully!', userId: userCredential.user.uid };
  } catch (e: any) {
    let error = 'An unexpected error occurred.';
    if (e.code === 'auth/email-already-in-use') {
        error = 'This email address is already in use.';
    }
    console.error(e);
    return { error };
  }
}
