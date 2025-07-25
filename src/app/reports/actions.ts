'use server';

import { generateDepartmentReport, GenerateDepartmentReportInput } from '@/ai/flows/generate-department-report';
import { z } from 'zod';

const schema = z.object({
  data: z.string().min(50, { message: 'Please enter at least 50 characters of data to summarize.' }),
});

type State = {
  summary?: string;
  error?: string;
};

export async function generate(
  prevState: State,
  formData: FormData,
): Promise<State> {
  const validatedFields = schema.safeParse({
    data: formData.get('data'),
  });

  if (!validatedFields.success) {
    return {
      error: validatedFields.error.flatten().fieldErrors.data?.[0],
    };
  }

  try {
    const input: GenerateDepartmentReportInput = {
      data: validatedFields.data.data,
    };
    const result = await generateDepartmentReport(input);
    return { summary: result.summary };
  } catch (e) {
    return { error: 'An unexpected error occurred while generating the report. Please try again.' };
  }
}
