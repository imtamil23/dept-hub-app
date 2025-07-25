import { AppHeader } from '@/components/app-header';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { classSchedule, deadlines } from '@/lib/placeholder-data';
import { ListChecks, CalendarClock } from 'lucide-react';

export default function SchedulePage() {
  return (
    <div className="flex flex-col h-full">
      <AppHeader title="Schedules" description="View class schedules and important deadlines." />
      <main className="flex-1 p-4 md:p-6">
        <Tabs defaultValue="classes" className="w-full">
          <TabsList className="grid w-full grid-cols-2 max-w-md">
            <TabsTrigger value="classes">Class Times</TabsTrigger>
            <TabsTrigger value="deadlines">Deadlines</TabsTrigger>
          </TabsList>
          <TabsContent value="classes" className="mt-6">
            <Card>
              <CardHeader>
                <CardTitle className="font-headline">Weekly Class Schedule</CardTitle>
                <CardDescription>Your timetable for the current semester.</CardDescription>
              </CardHeader>
              <CardContent>
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Course</TableHead>
                      <TableHead className="hidden sm:table-cell">Time</TableHead>
                      <TableHead className="hidden md:table-cell">Room</TableHead>
                      <TableHead>Instructor</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {classSchedule.map((item) => (
                      <TableRow key={item.course}>
                        <TableCell>
                            <div className="font-medium">{item.course}</div>
                            <div className="text-sm text-muted-foreground">{item.name}</div>
                        </TableCell>
                        <TableCell className="hidden sm:table-cell">{item.time}</TableCell>
                        <TableCell className="hidden md:table-cell">{item.room}</TableCell>
                        <TableCell>{item.instructor}</TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </CardContent>
            </Card>
          </TabsContent>
          <TabsContent value="deadlines" className="mt-6">
             <Card>
              <CardHeader>
                <CardTitle className="font-headline">Upcoming Deadlines</CardTitle>
                <CardDescription>Don't miss these important dates!</CardDescription>
              </CardHeader>
              <CardContent className="grid gap-4">
                {deadlines.map((item) => (
                    <div key={item.id} className="flex items-start gap-4">
                        <div className="bg-accent p-3 rounded-full">
                            <ListChecks className="w-5 h-5 text-accent-foreground" />
                        </div>
                        <div>
                            <p className="font-medium">{item.title}</p>
                            <div className="flex items-center gap-2 text-sm text-muted-foreground">
                                <CalendarClock className="w-4 h-4" />
                                <span>{item.date}</span>
                            </div>
                        </div>
                    </div>
                ))}
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </main>
    </div>
  );
}
