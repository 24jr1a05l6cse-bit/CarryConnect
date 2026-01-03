'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Home, PackagePlus, User, HelpCircle, Truck } from 'lucide-react';

import {
  Sidebar,
  SidebarHeader,
  SidebarContent,
  SidebarFooter,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
} from '@/components/ui/sidebar';
import { SwiftCarryLogo } from '@/components/icons';
import { Button } from '@/components/ui/button';

export function MainSidebar() {
  const pathname = usePathname();

  const menuItems = [
    { href: '/dashboard', label: 'Dashboard', icon: Home },
    { href: '/requests/new', label: 'New Request', icon: PackagePlus },
    { href: '/courier', label: 'Become a Courier', icon: Truck },
    { href: '/profile', label: 'Profile', icon: User },
  ];

  return (
    <Sidebar>
      <SidebarHeader className="p-4">
        <Link href="/dashboard" className="flex items-center gap-2">
          <SwiftCarryLogo className="h-8 w-8 text-primary" />
          <h1 className="text-xl font-bold tracking-tight text-primary">
            SwiftCarry
          </h1>
        </Link>
      </SidebarHeader>
      <SidebarContent className="p-2">
        <SidebarMenu>
          {menuItems.map((item) => (
            <SidebarMenuItem key={item.href}>
              <Link href={item.href} passHref legacyBehavior>
                <SidebarMenuButton
                  asChild
                  isActive={pathname.startsWith(item.href)}
                  tooltip={item.label}
                >
                  <a>
                    <item.icon />
                    <span>{item.label}</span>
                  </a>
                </SidebarMenuButton>
              </Link>
            </SidebarMenuItem>
          ))}
        </SidebarMenu>
      </SidebarContent>
      <SidebarFooter className="p-4">
        <Button variant="outline" asChild>
          <Link href="#">
            <HelpCircle className="mr-2" /> Help Center
          </Link>
        </Button>
      </SidebarFooter>
    </Sidebar>
  );
}
