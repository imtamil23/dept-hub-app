'use client';

import {
  Home,
  Calendar,
  Contact,
  Trophy,
  FileText,
  BookOpen,
  Sparkles,
} from 'lucide-react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';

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
import { Avatar, AvatarFallback, AvatarImage } from './ui/avatar';

const navItems = [
  { href: '/', label: 'Dashboard', icon: Home },
  { href: '/schedule', label: 'Schedule', icon: Calendar },
  { href: '/events', label: 'Events', icon: BookOpen },
  { href: '/directory', label: 'Directory', icon: Contact },
];

const aiTools = [
  { href: '/achievements', label: 'Achievements', icon: Trophy },
  { href: '/reports', label: 'Reports', icon: FileText },
];

export function AppSidebar() {
  const pathname = usePathname();
  const { state } = useSidebar();

  return (
    <Sidebar>
      <SidebarHeader className="p-4 hidden md:flex">
        <Link href="/" className="flex items-center gap-3">
          <Sparkles className="text-primary" size={32} />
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
        <Link href="#" className="flex items-center gap-3 p-2 rounded-md hover:bg-accent">
            <Avatar className="size-8">
                <AvatarImage src="https://placehold.co/40x40.png" data-ai-hint="person avatar" alt="User" />
                <AvatarFallback>U</AvatarFallback>
            </Avatar>
            <div className="flex-col group-data-[state=expanded]:flex hidden">
                <p className="text-sm font-medium text-sidebar-foreground">Alex Doe</p>
                <p className="text-xs text-muted-foreground">View Profile</p>
            </div>
        </Link>
      </SidebarFooter>
    </Sidebar>
  );
}
