'use server';

import { chat, ChatInput } from '@/ai/flows/chatbot';
import { z } from 'zod';

const schema = z.object({
  message: z.string().min(1, { message: 'Message cannot be empty.' }),
});

export interface ChatMessage {
    role: 'user' | 'assistant';
    content: string;
}

export interface ChatState {
  messages: ChatMessage[];
  error?: string;
}

export async function sendMessage(
  prevState: ChatState,
  formData: FormData,
): Promise<ChatState> {
    const validatedFields = schema.safeParse({
        message: formData.get('message'),
    });

    if (!validatedFields.success) {
        return {
            ...prevState,
            error: validatedFields.error.flatten().fieldErrors.message?.[0],
        };
    }
    
    const userMessage: ChatMessage = {
        role: 'user',
        content: validatedFields.data.message,
    };

    const newMessages: ChatMessage[] = [...prevState.messages, userMessage];

    try {
        const input: ChatInput = {
            message: validatedFields.data.message,
        };
        const result = await chat(input);
        
        const assistantMessage: ChatMessage = {
            role: 'assistant',
            content: result.response,
        };

        return {
            messages: [...newMessages, assistantMessage],
        };

    } catch (e) {
        console.error(e);
        const errorMessage: ChatMessage = {
            role: 'assistant',
            content: "Sorry, I encountered an error. Please try again."
        }
        return { 
            messages: [...newMessages, errorMessage],
            error: 'An unexpected error occurred. Please try again.' 
        };
    }
}
