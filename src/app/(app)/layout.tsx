
'use client';

import * as React from 'react';
import { Logo } from '@/components/logo';
import {
  ArrowRightLeft,
  BarChart3,
  ChevronDown,
  CreditCard,
  LayoutDashboard,
  LogOut,
  Map,
  Menu,
  Sparkles,
  User,
} from 'lucide-react';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { usePathname, useRouter } from 'next/navigation';
import { Button } from '@/components/ui/button';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
  DropdownMenuSub,
  DropdownMenuSubTrigger,
  DropdownMenuPortal,
  DropdownMenuSubContent
} from '@/components/ui/dropdown-menu';
import { cn } from '@/lib/utils';

const navItems = [
  { href: '/dashboard', icon: LayoutDashboard, label: 'Accounts' },
  { href: '/transfer', icon: ArrowRightLeft, label: 'Transfer' },
  {
    label: 'Cards',
    icon: CreditCard,
    subItems: [
      { href: '/cards/credit', label: 'Credit Cards' },
      { href: '/cards/debit', label: 'Debit Cards' },
      { href: '/cards/forex', label: 'Forex Cards' },
      { href: '/cards/prepaid', label: 'Prepaid Cards' },
    ],
  },
  { href: '/savings-tips', icon: Sparkles, label: 'Savings Tips' },
  { href: '/analytics', icon: BarChart3, label: 'Analytics' },
  { href: '/locator', icon: Map, label: 'Locator' },
];

function UserNav() {
  const router = useRouter();

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="ghost" className="relative h-10 w-10 rounded-full">
          <Avatar className="h-8 w-8">
            <AvatarImage
              src="https://placehold.co/40x40/007bff/FFFFFF.png"
              alt="@user"
              data-ai-hint="user avatar"
            />
            <AvatarFallback>U</AvatarFallback>
          </Avatar>
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent className="w-56" align="end" forceMount>
        <DropdownMenuLabel className="font-normal">
          <div className="flex flex-col space-y-1">
            <p className="text-sm font-medium leading-none">User</p>
            <p className="text-xs leading-none text-muted-foreground">
              user@branchbot.com
            </p>
          </div>
        </DropdownMenuLabel>
        <DropdownMenuSeparator />
        <DropdownMenuItem>
          <User className="mr-2 h-4 w-4" />
          <span>Profile</span>
        </DropdownMenuItem>
        <DropdownMenuSeparator />
        <DropdownMenuItem onClick={() => router.push('/')}>
          <LogOut className="mr-2 h-4 w-4" />
          <span>Log out</span>
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}

function MainNav() {
  const router = useRouter();
  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="ghost" size="icon">
          <Menu />
          <span className="sr-only">Open menu</span>
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="start">
        {navItems.map((item) =>
          item.subItems ? (
            <DropdownMenuSub key={item.label}>
              <DropdownMenuSubTrigger>
                <item.icon className="mr-2 h-4 w-4" />
                <span>{item.label}</span>
              </DropdownMenuSubTrigger>
              <DropdownMenuPortal>
                <DropdownMenuSubContent>
                  {item.subItems.map((subItem) => (
                    <DropdownMenuItem key={subItem.href} onClick={() => router.push(subItem.href)}>
                      <span>{subItem.label}</span>
                    </DropdownMenuItem>
                  ))}
                </DropdownMenuSubContent>
              </DropdownMenuPortal>
            </DropdownMenuSub>
          ) : (
            <DropdownMenuItem key={item.href} onClick={() => router.push(item.href!)}>
              <item.icon className="mr-2 h-4 w-4" />
              <span>{item.label}</span>
            </DropdownMenuItem>
          )
        )}
      </DropdownMenuContent>
    </DropdownMenu>
  );
}

export default function AppLayout({ children }: { children: React.ReactNode }) {
  const router = useRouter();
  const pathname = usePathname();

  return (
    <div className="flex min-h-screen flex-col">
      <header className="sticky top-0 z-10 flex h-16 items-center justify-between gap-4 border-b bg-card px-4 sm:px-6">
        <div className="flex items-center gap-2">
          <div className="md:hidden">
            <MainNav />
          </div>
          <Logo />
        </div>
        <nav className="hidden items-center gap-1 text-sm font-medium md:flex">
          {navItems.map((item) =>
            item.subItems ? (
              <DropdownMenu key={item.label}>
                <DropdownMenuTrigger asChild>
                  <Button variant="ghost" className="flex items-center gap-1 text-muted-foreground transition-colors hover:text-foreground">
                    {item.label}
                    <ChevronDown className="h-4 w-4" />
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent>
                  {item.subItems.map((subItem) => (
                    <DropdownMenuItem key={subItem.href} onClick={() => router.push(subItem.href)}>
                      {subItem.label}
                    </DropdownMenuItem>
                  ))}
                </DropdownMenuContent>
              </DropdownMenu>
            ) : (
              <a
                key={item.href}
                href={item.href}
                className={cn("text-muted-foreground transition-colors hover:text-foreground px-3 py-2 rounded-md",
                  pathname === item.href && "bg-muted text-foreground"
                )}
              >
                {item.label}
              </a>
            )
          )}
        </nav>
        <UserNav />
      </header>
      <main className="flex-1 p-4 sm:p-6">{children}</main>
    </div>
  );
}
