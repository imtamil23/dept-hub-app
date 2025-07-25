import { AppHeader } from '@/components/app-header';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Pencil } from 'lucide-react';

export default function ProfilePage() {
  return (
    <div className="flex flex-col h-full">
      <AppHeader
        title="My Profile"
        description="View and edit your personal information."
      />
      <main className="flex-1 p-4 md:p-6">
        <div className="max-w-2xl mx-auto">
          <Card>
            <CardHeader>
              <div className="flex items-center gap-4">
                <Avatar className="w-24 h-24 border-2 border-primary">
                  <AvatarImage src="https://placehold.co/100x100.png" data-ai-hint="user smiling" />
                  <AvatarFallback>JD</AvatarFallback>
                </Avatar>
                <div>
                  <CardTitle className="font-headline text-3xl">John Doe</CardTitle>
                  <CardDescription>Update your photo and personal details.</CardDescription>
                </div>
                <Button variant="outline" size="icon" className="ml-auto">
                    <Pencil className="h-4 w-4" />
                    <span className="sr-only">Edit Profile</span>
                </Button>
              </div>
            </CardHeader>
            <CardContent className="grid gap-6">
               <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="first-name">First Name</Label>
                    <Input id="first-name" defaultValue="John" />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="last-name">Last Name</Label>
                    <Input id="last-name" defaultValue="Doe" />
                  </div>
                </div>
                <div className="space-y-2">
                    <Label htmlFor="email">Email</Label>
                    <Input id="email" type="email" defaultValue="john.doe@example.com" />
                </div>
                 <div className="space-y-2">
                    <Label htmlFor="bio">Bio</Label>
                    <textarea
                        id="bio"
                        className="w-full rounded-md border border-input bg-background px-3 py-2 text-base ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 md:text-sm min-h-[100px]"
                        placeholder="Tell us a little about yourself"
                        defaultValue="3rd Year Computer Science student with a passion for AI and web development."
                    />
                </div>
                <Button className="w-full">Save Changes</Button>
            </CardContent>
          </Card>
        </div>
      </main>
    </div>
  );
}
