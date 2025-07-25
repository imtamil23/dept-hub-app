'use client';

import { useActionState } from 'react';
import { useFormStatus } from 'react-dom';
import { AppHeader } from '@/components/app-header';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Textarea } from '@/components/ui/textarea';
import { generate } from './actions';
import { FileText, Loader2, Sparkles } from 'lucide-react';

function SubmitButton() {
  const { pending } = useFormStatus();
  return (
    <Button type="submit" disabled={pending}>
      {pending ? (
        <>
          <Loader2 className="mr-2 h-4 w-4 animate-spin" />
          Generating...
        </>
      ) : (
        <>
          <Sparkles className="mr-2 h-4 w-4" />
          Generate Report Summary
        </>
      )}
    </Button>
  );
}

export default function ReportsPage() {
  const initialState = {};
  const [state, dispatch] = useActionState(generate, initialState);

  return (
    <div className="flex flex-col h-full">
      <AppHeader
        title="Department Report Generator"
        description="Create a concise summary for your department's annual report."
      />
      <main className="flex-1 p-4 md:p-6">
        <div className="max-w-2xl mx-auto">
            <form action={dispatch}>
            <Card>
                <CardHeader>
                <CardTitle className="font-headline">Summarize Report Data</CardTitle>
                <CardDescription>
                    Input raw data, key metrics, or highlights from the department's activities over the year. The AI will generate a draft summary for the annual report.
                </CardDescription>
                </CardHeader>
                <CardContent>
                <Textarea
                    name="data"
                    placeholder="e.g., The Computer Science department saw a 15% increase in enrollment for the 2023-2024 academic year. Our students won first place in the National Coding Olympiad. We published 25 papers in top-tier journals..."
                    rows={10}
                    required
                />
                {state?.error && (
                  <p className="text-sm font-medium text-destructive mt-2">{state.error}</p>
                )}
                </CardContent>
                <CardFooter>
                  <SubmitButton />
                </CardFooter>
            </Card>
            </form>

            {state?.summary && (
                <Card className="mt-6">
                    <CardHeader>
                        <CardTitle className="font-headline flex items-center gap-2">
                            <FileText className="text-primary" /> Generated Summary
                        </CardTitle>
                        <CardDescription>Here is the AI-generated summary. Please review and edit as needed.</CardDescription>
                    </CardHeader>
                    <CardContent>
                        <div className="space-y-4 text-muted-foreground">
                           <p>{state.summary}</p>
                        </div>
                    </CardContent>
                </Card>
            )}
        </div>
      </main>
    </div>
  );
}
