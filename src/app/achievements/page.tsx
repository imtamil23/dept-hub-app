'use client';

import { useActionState } from 'react';
import { useFormStatus } from 'react-dom';
import { AppHeader } from '@/components/app-header';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Textarea } from '@/components/ui/textarea';
import { suggest } from './actions';
import { Lightbulb, Loader2, Trophy, Upload } from 'lucide-react';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { Label } from '@/components/ui/label';
import { Input } from '@/components/ui/input';

function SubmitButton() {
  const { pending } = useFormStatus();
  return (
    <Button type="submit" disabled={pending}>
      {pending ? (
        <>
          <Loader2 className="mr-2 h-4 w-4 animate-spin" />
          Suggesting...
        </>
      ) : (
        <>
          <Lightbulb className="mr-2 h-4 w-4" />
          Suggest Achievements
        </>
      )}
    </Button>
  );
}

export default function AchievementsPage() {
  const initialState = {};
  const [state, dispatch] = useActionState(suggest, initialState);

  return (
    <div className="flex flex-col h-full">
      <AppHeader
        title="Achievements Auto-Suggest"
        description="Let AI help you identify your accomplishments."
      />
      <main className="flex-1 p-4 md:p-6">
        <div className="max-w-2xl mx-auto">
            <form action={dispatch}>
            <Card>
                <CardHeader>
                <CardTitle className="font-headline">Extract Your Wins</CardTitle>
                <CardDescription>
                    Paste in your personal notes, a blog post, or a project summary. Upload an optional photo for more context. Our AI will analyze them and suggest potential achievements.
                </CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="text">Notes or Summary</Label>
                    <Textarea
                        id="text"
                        name="text"
                        placeholder="e.g., I led a team of 4 to develop a mobile app for our capstone project. We used React Native and Firebase, and completed the project two weeks ahead of schedule, receiving an A grade."
                        rows={8}
                        required
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="photo">Achievement Photo (Optional)</Label>
                    <div className="flex items-center gap-2">
                        <Input id="photo" name="photo" type="file" accept="image/*" />
                    </div>
                  </div>
                  {state?.error && (
                    <p className="text-sm font-medium text-destructive mt-2">{state.error}</p>
                  )}
                </CardContent>
                <CardFooter>
                  <SubmitButton />
                </CardFooter>
            </Card>
            </form>

            {state?.achievements && (
                <Card className="mt-6">
                    <CardHeader>
                        <CardTitle className="font-headline flex items-center gap-2">
                            <Trophy className="text-amber-500" /> Suggested Achievements
                        </CardTitle>
                        <CardDescription>Here's what we found. Use these as a starting point!</CardDescription>
                    </CardHeader>
                    <CardContent>
                        <ul className="list-disc pl-5 space-y-2 text-muted-foreground">
                            {state.achievements.map((ach, index) => (
                                <li key={index}>{ach}</li>
                            ))}
                        </ul>
                    </CardContent>
                </Card>
            )}
             {state?.message && !state.achievements && (
                <Alert className="mt-6">
                    <AlertTitle>No Results</AlertTitle>
                    <AlertDescription>{state.message}</AlertDescription>
                </Alert>
            )}
        </div>
      </main>
    </div>
  );
}
