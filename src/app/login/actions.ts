
'use server';

import { z } from 'zod';
import { auth } from '@/lib/firebase';
import { signInWithEmailAndPassword } from 'firebase/auth';

const schema = z.object({
  email: z.string().email({ message: 'Please enter a valid email address.' }),
  password: z.string().min(6, { message: 'Password must be at least 6 characters.' }),
});

type State = {
  error?: string;
  message?: string;
  userId?: string;
};

export async function login(
  prevState: State,
  formData: FormData,
): Promise<State> {
  const validatedFields = schema.safeParse(Object.fromEntries(formData.entries()));

  if (!validatedFields.success) {
    const errors = validatedFields.error.flatten().fieldErrors;
    return {
      error: errors.email?.[0] || errors.password?.[0],
    };
  }

  const { email, password } = validatedFields.data;

  try {
    const userCredential = await signInWithEmailAndPassword(auth, email, password);
    return { message: 'Login successful!', userId: userCredential.user.uid };
  } catch (e: any) {
    let error = 'An unexpected error occurred.';
    if (e.code === 'auth/user-not-found' || e.code === 'auth/wrong-password' || e.code === 'auth/invalid-credential') {
      error = 'Invalid email or password.';
    }
    console.error(e);
    return { error };
  }
}
