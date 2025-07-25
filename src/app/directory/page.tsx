import { AppHeader } from '@/components/app-header';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { students, teachers } from '@/lib/placeholder-data';
import { Mail, Briefcase, GraduationCap } from 'lucide-react';

export default function DirectoryPage() {
  return (
    <div className="flex flex-col h-full">
      <AppHeader title="Directory" description="Find students and teachers in the department." />
      <main className="flex-1 p-4 md:p-6">
        <Tabs defaultValue="teachers" className="w-full">
          <TabsList className="grid w-full grid-cols-2 max-w-md">
            <TabsTrigger value="teachers">Teachers</TabsTrigger>
            <TabsTrigger value="students">Students</TabsTrigger>
          </TabsList>
          <TabsContent value="teachers" className="mt-6">
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
              {teachers.map((teacher) => (
                <Card key={teacher.id}>
                  <CardHeader className="items-center text-center p-4">
                    <Avatar className="w-24 h-24 mb-4 border-2 border-primary">
                      <AvatarImage src={teacher.avatar} data-ai-hint={teacher.imageHint} />
                      <AvatarFallback>{teacher.name.charAt(0)}</AvatarFallback>
                    </Avatar>
                    <CardTitle className="font-headline">{teacher.name}</CardTitle>
                  </CardHeader>
                  <CardContent className="text-sm text-muted-foreground text-center p-4 pt-0">
                    <div className="flex items-center justify-center gap-2">
                      <Briefcase className="h-4 w-4" />
                      <span>{teacher.title}</span>
                    </div>
                    <div className="flex items-center justify-center gap-2 mt-1">
                      <Mail className="h-4 w-4" />
                      <a href={`mailto:${teacher.email}`} className="hover:underline text-primary">{teacher.email}</a>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>
          <TabsContent value="students" className="mt-6">
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
              {students.map((student) => (
                <Card key={student.id}>
                  <CardHeader className="items-center text-center p-4">
                    <Avatar className="w-24 h-24 mb-4">
                      <AvatarImage src={student.avatar} data-ai-hint={student.imageHint}/>
                      <AvatarFallback>{student.name.charAt(0)}</AvatarFallback>
                    </Avatar>
                    <CardTitle className="font-headline">{student.name}</CardTitle>
                  </CardHeader>
                  <CardContent className="text-sm text-muted-foreground text-center p-4 pt-0">
                    <div className="flex items-center justify-center gap-2">
                        <GraduationCap className="h-4 w-4" />
                        <span>{student.major}</span>
                    </div>
                    <div className="flex items-center justify-center gap-2 mt-1">
                        <span>{student.year}</span>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>
        </Tabs>
      </main>
    </div>
  );
}
