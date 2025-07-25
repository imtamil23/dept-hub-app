'use server';

/**
 * @fileOverview A chatbot that can answer questions about department data.
 * - chat - A function that handles the chatbot conversation.
 * - ChatInput - The input type for the chat function.
 * - ChatOutput - The return type for the chat function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';
import { newsItems, classSchedule, deadlines, events, teachers, students } from '@/lib/placeholder-data';

// Combine all data into a single searchable object
const departmentData = {
    news: newsItems,
    classSchedule,
    deadlines,
    events,
    teachers,
    students,
};

const searchDepartmentDataTool = ai.defineTool(
    {
        name: 'searchDepartmentData',
        description: 'Searches through department data to answer user questions. The data includes news, class schedules, deadlines, events, teachers, and students.',
        inputSchema: z.object({
            query: z.string().describe('The search query to find relevant information.'),
        }),
        outputSchema: z.string().describe('A JSON string containing the search results.'),
    },
    async (input) => {
        const { query } = input;
        const lowerCaseQuery = query.toLowerCase();
        
        const results: any = {};

        // A simple text search across all data.
        // This could be improved with more sophisticated search algorithms like Fuse.js
        for (const key in departmentData) {
            const data = (departmentData as any)[key];
            const filteredData = data.filter((item: any) => 
                Object.values(item).some(value => 
                    String(value).toLowerCase().includes(lowerCaseQuery)
                )
            );
            if (filteredData.length > 0) {
                results[key] = filteredData;
            }
        }
        
        return JSON.stringify(results);
    }
);


const ChatInputSchema = z.object({
  message: z.string().describe('The user\'s message to the chatbot.'),
});
export type ChatInput = z.infer<typeof ChatInputSchema>;

const ChatOutputSchema = z.object({
  response: z.string().describe('The chatbot\'s response.'),
});
export type ChatOutput = z.infer<typeof ChatOutputSchema>;

export async function chat(input: ChatInput): Promise<ChatOutput> {
  return chatFlow(input);
}

const prompt = ai.definePrompt({
  name: 'chatbotPrompt',
  input: {schema: ChatInputSchema},
  output: {schema: ChatOutputSchema},
  tools: [searchDepartmentDataTool],
  prompt: `You are a friendly and helpful chatbot for a university department hub.
  
  Your goal is to answer the user's questions based on the information available in the department data. Use the searchDepartmentData tool to find relevant information.
  
  If you can't find an answer, say so politely. Do not make up information.

  User's message: {{{message}}}
  `,
});

const chatFlow = ai.defineFlow(
  {
    name: 'chatFlow',
    inputSchema: ChatInputSchema,
    outputSchema: ChatOutputSchema,
  },
  async (input) => {
    const llmResponse = await prompt(input);
    const response = llmResponse.output?.response || "I'm sorry, I couldn't generate a response. Please try again.";
    return { response };
  }
);
