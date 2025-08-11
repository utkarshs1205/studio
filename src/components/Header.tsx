"use client";

import Link from "next/link";
import { useState } from "react";
import { usePathname } from "next/navigation";
import { Menu, X, BotMessageSquare } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { navItems } from "@/lib/data";
import { cn } from "@/lib/utils";
import type { NavItem } from "@/lib/types";

export function Header() {
  const [isOpen, setIsOpen] = useState(false);
  const pathname = usePathname();

  const isHome = pathname === '/';

  return (
    <header className="sticky top-4 z-50 w-full">
      <div className="container mx-auto flex h-16 items-center justify-between px-4 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 border rounded-full">
        <Link href="/" className="flex items-center gap-2 font-bold text-lg text-primary">
          <BotMessageSquare className="h-6 w-6 text-accent" />
          <span>Grow Media</span>
        </Link>
        <nav className="hidden md:flex items-center gap-6">
          {navItems.map((item: NavItem) => (
            <Link
              key={item.title}
              href={isHome ? item.href : `/${item.href}`}
              className={cn(
                "text-sm font-medium transition-colors hover:text-accent",
                 "text-muted-foreground"
              )}
            >
              {item.title}
            </Link>
          ))}
        </nav>
        <div className="hidden md:block">
          <Button asChild className="bg-primary hover:bg-primary/90 text-primary-foreground">
            <Link href={isHome ? "#contact" : "/#contact"}>Book a Free Call</Link>
          </Button>
        </div>
        <div className="md:hidden">
          <Sheet open={isOpen} onOpenChange={setIsOpen}>
            <SheetTrigger asChild>
              <Button variant="ghost" size="icon">
                <Menu className="h-6 w-6" />
                <span className="sr-only">Open menu</span>
              </Button>
            </SheetTrigger>
            <SheetContent side="right">
              <div className="flex flex-col h-full">
                <div className="flex justify-between items-center border-b pb-4 mb-4">
                  <Link href="/" className="flex items-center gap-2 font-bold text-lg text-primary" onClick={() => setIsOpen(false)}>
                     <BotMessageSquare className="h-6 w-6 text-accent" />
                     <span>Grow Media</span>
                  </Link>
                  <Button variant="ghost" size="icon" onClick={() => setIsOpen(false)}>
                    <X className="h-6 w-6" />
                    <span className="sr-only">Close menu</span>
                  </Button>
                </div>
                <nav className="flex flex-col gap-4">
                  {navItems.map((item: NavItem) => (
                    <Link
                      key={item.title}
                      href={isHome ? item.href : `/${item.href}`}
                      onClick={() => setIsOpen(false)}
                      className={cn(
                        "text-lg font-medium transition-colors hover:text-accent",
                        "text-foreground"
                      )}
                    >
                      {item.title}
                    </Link>
                  ))}
                </nav>
                <div className="mt-auto">
                    <Button asChild className="w-full" size="lg">
                        <Link href={isHome ? "#contact" : "/#contact"} onClick={() => setIsOpen(false)}>Book a Free Strategy Call</Link>
                    </Button>
                </div>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}
