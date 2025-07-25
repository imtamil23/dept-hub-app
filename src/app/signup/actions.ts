
'use server';

import { z } from 'zod';

const schema = z.object({
    firstName: z.string().min(1, { message: 'First name is required.' }),
    lastName: z.string().min(1, { message: 'Last name is required.' }),
    email: z.string().email({ message: 'Please enter a valid email address.' }),
    password: z.string().min(6, { message: 'Password must be at least 6 characters.' }),
});

type State = {
  error?: string;
  message?: string;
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

  // In a real application, you would add your user creation logic here.
  // For this prototype, we'll just simulate a successful sign up.
  console.log('Signup attempt with:', validatedFields.data);

  return { message: 'Account created successfully!' };
}
