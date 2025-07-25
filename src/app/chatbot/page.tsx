'use client';

import { useActionState, useEffect, useRef } from 'react';
import { useFormStatus } from 'react-dom';
import { AppHeader } from '@/components/app-header';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { sendMessage, ChatState } from './actions';
import { ArrowUp, Bot, Loader2, User } from 'lucide-react';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { cn } from '@/lib/utils';
import { ScrollArea } from '@/components/ui/scroll-area';

function SubmitButton() {
  const { pending } = useFormStatus();
  return (
    <Button type="submit" size="icon" disabled={pending} aria-label="Send message">
      {pending ? <Loader2 className="animate-spin" /> : <ArrowUp />}
    </Button>
  );
}

export default function ChatbotPage() {
  const initialState: ChatState = {
    messages: [
      { role: 'assistant', content: 'Hello! How can I help you today? Ask me about news, events, schedules, or people in the department.' }
    ],
  };
  const [state, dispatch] = useActionState(sendMessage, initialState);
  const formRef = useRef<HTMLFormElement>(null);
  const scrollAreaRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollAreaRef.current) {
        scrollAreaRef.current.scrollTo({
            top: scrollAreaRef.current.scrollHeight,
            behavior: 'smooth'
        });
    }
  }, [state.messages]);

  return (
    <div className="flex flex-col h-full">
      <AppHeader
        title="DeptHub Chatbot"
        description="Your AI assistant for department information."
      />
      <main className="flex-1 flex flex-col p-4 md:p-6">
        <div className="flex-1 max-w-2xl mx-auto w-full flex flex-col">
            <ScrollArea className="flex-1 pr-4" ref={scrollAreaRef}>
                <div className="space-y-6">
                {state.messages.map((message, index) => (
                    <div key={index} className={cn("flex items-start gap-4", message.role === 'user' ? 'justify-end' : '')}>
                        {message.role === 'assistant' && (
                            <Avatar className="w-8 h-8 border-2 border-primary">
                                <AvatarFallback><Bot /></AvatarFallback>
                            </Avatar>
                        )}
                        <div className={cn(
                            "rounded-lg p-3 max-w-[80%]", 
                            message.role === 'user' ? 'bg-primary text-primary-foreground' : 'bg-muted'
                        )}>
                            <p className="text-sm whitespace-pre-wrap">{message.content}</p>
                        </div>
                         {message.role === 'user' && (
                            <Avatar className="w-8 h-8">
                                <AvatarFallback><User /></AvatarFallback>
                            </Avatar>
                        )}
                    </div>
                ))}
                </div>
            </ScrollArea>
            <div className="mt-4">
                <form
                    ref={formRef}
                    action={async (formData) => {
                        await dispatch(formData);
                        formRef.current?.reset();
                    }}
                    className="flex items-center gap-2"
                >
                    <Input
                        name="message"
                        placeholder="Ask about events, schedules, news..."
                        className="flex-1"
                        autoComplete="off"
                    />
                    <SubmitButton />
                </form>
                {state?.error && (
                  <p className="text-sm font-medium text-destructive mt-2">{state.error}</p>
                )}
            </div>
        </div>
      </main>
    </div>
  );
}
