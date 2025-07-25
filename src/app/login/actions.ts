
'use server';

import { z } from 'zod';

const schema = z.object({
  email: z.string().email({ message: 'Please enter a valid email address.' }),
  password: z.string().min(6, { message: 'Password must be at least 6 characters.' }),
});

type State = {
  error?: string;
  message?: string;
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
  
  // In a real application, you would add your authentication logic here.
  // For this prototype, we'll just simulate a successful login.
  console.log('Login attempt with:', validatedFields.data);

  return { message: 'Login successful!' };
}
