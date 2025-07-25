
'use client';

import {
  Home,
  Calendar,
  Contact,
  Trophy,
  FileText,
  BookOpen,
  School,
  LogIn,
  UserPlus,
  User,
  Bot,
  LogOut,
} from 'lucide-react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';

import {
  Sidebar,
  SidebarHeader,
  SidebarContent,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
  SidebarFooter,
  useSidebar,
} from '@/components/ui/sidebar';
import { Separator } from '@/components/ui/separator';
import { useAuth } from './auth-provider';
import { auth } from '@/lib/firebase';
import { signOut } from 'firebase/auth';
import { Button } from './ui/button';

const navItems = [
  { href: '/', label: 'Dashboard', icon: Home },
  { href: '/schedule', label: 'Schedule', icon: Calendar },
  { href: '/events', label: 'Events', icon: BookOpen },
  { href: '/directory', label: 'Directory', icon: Contact },
];

const aiTools = [
  { href: '/achievements', label: 'Achievements', icon: Trophy },
  { href: '/reports', label: 'Reports', icon: FileText },
  { href: '/chatbot', label: 'Chatbot', icon: Bot },
];

const authTools = [
    { href: '/profile', label: 'Profile', icon: User },
]

const unauthTools = [
    { href: '/login', label: 'Login', icon: LogIn },
    { href: '/signup', label: 'Sign Up', icon: UserPlus },
]

export function AppSidebar() {
  const pathname = usePathname();
  const router = useRouter();
  const { state } = useSidebar();
  const { user } = useAuth();

  const handleSignOut = async () => {
    await signOut(auth);
    router.push('/login');
  }
  
  const isAuthPage = pathname === '/login' || pathname === '/signup';

  if (isAuthPage) {
    return null;
  }

  return (
    <Sidebar>
      <SidebarHeader className="p-4 hidden md:flex">
        <Link href="/" className="flex items-center gap-3">
          <School className="text-primary" size={32} />
          <h1 className="text-2xl font-headline font-bold text-primary-foreground group-data-[state=expanded]:block hidden">
            DeptHub
          </h1>
        </Link>
      </SidebarHeader>
      <SidebarContent>
        <SidebarMenu>
          {navItems.map((item) => (
            <SidebarMenuItem key={item.label}>
              <SidebarMenuButton
                asChild
                isActive={pathname === item.href}
                tooltip={{children: item.label, hidden: state === 'expanded' }}
              >
                <Link href={item.href}>
                  <item.icon />
                  <span className="group-data-[state=expanded]:block hidden">{item.label}</span>
                </Link>
              </SidebarMenuButton>
            </SidebarMenuItem>
          ))}
        </SidebarMenu>
        <Separator className="my-4" />
        <p className="px-4 py-2 text-xs text-muted-foreground group-data-[state=expanded]:block hidden">
          AI Tools
        </p>
        <SidebarMenu>
          {aiTools.map((item) => (
            <SidebarMenuItem key={item.label}>
                <SidebarMenuButton
                  asChild
                  isActive={pathname === item.href}
                  tooltip={{children: item.label, hidden: state === 'expanded' }}
                >
                  <Link href={item.href}>
                    <item.icon />
                    <span className="group-data-[state=expanded]:block hidden">{item.label}</span>
                  </Link>
                </SidebarMenuButton>
            </SidebarMenuItem>
          ))}
        </SidebarMenu>
      </SidebarContent>
      <SidebarFooter className="p-4 group-data-[state=collapsed]:p-2">
        <Separator className="my-2" />
        <SidebarMenu>
            {user ? (
                <>
                {authTools.map((item) => (
                    <SidebarMenuItem key={item.label}>
                        <SidebarMenuButton
                            asChild
                            isActive={pathname === item.href}
                            tooltip={{ children: item.label, hidden: state === 'expanded' }}
                        >
                            <Link href={item.href}>
                                <item.icon />
                                <span className="group-data-[state=expanded]:block hidden">{item.label}</span>
                            </Link>
                        </SidebarMenuButton>
                    </SidebarMenuItem>
                ))}
                <SidebarMenuItem>
                    <SidebarMenuButton
                        onClick={handleSignOut}
                        tooltip={{ children: "Logout", hidden: state === 'expanded' }}
                    >
                        <LogOut />
                        <span className="group-data-[state=expanded]:block hidden">Logout</span>
                    </SidebarMenuButton>
                </SidebarMenuItem>
                </>
            ) : (
                <>
                {unauthTools.map((item) => (
                    <SidebarMenuItem key={item.label}>
                        <SidebarMenuButton
                            asChild
                            isActive={pathname === item.href}
                            tooltip={{ children: item.label, hidden: state === 'expanded' }}
                        >
                            <Link href={item.href}>
                                <item.icon />
                                <span className="group-data-[state=expanded]:block hidden">{item.label}</span>
                            </Link>
                        </SidebarMenuButton>
                    </SidebarMenuItem>
                ))}
                </>
            )}
        </SidebarMenu>
      </SidebarFooter>
    </Sidebar>
  );
}
