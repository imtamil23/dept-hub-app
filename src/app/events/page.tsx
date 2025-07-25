import Image from 'next/image';
import { AppHeader } from '@/components/app-header';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { events } from '@/lib/placeholder-data';
import { CalendarDays } from 'lucide-react';

export default function EventsPage() {
  return (
    <div className="flex flex-col h-full">
      <AppHeader title="Events" description="Upcoming functions, webinars, and activities." />
      <main className="flex-1 p-4 md:p-6">
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {events.map((event) => (
            <Card key={event.id} className="flex flex-col">
              <CardHeader>
                <div className="aspect-video relative mb-4">
                    <Image
                      src={`https://placehold.co/600x400.png`}
                      alt={event.title}
                      fill
                      className="rounded-md object-cover"
                      data-ai-hint={event.imageHint}
                    />
                </div>
                <CardTitle className="font-headline">{event.title}</CardTitle>
                <div className="flex items-center gap-2 text-sm text-muted-foreground pt-1">
                    <CalendarDays className="h-4 w-4" />
                    <span>{event.date}</span>
                </div>
              </CardHeader>
              <CardContent className="flex-grow">
                <p className="text-muted-foreground">{event.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </main>
    </div>
  );
}
