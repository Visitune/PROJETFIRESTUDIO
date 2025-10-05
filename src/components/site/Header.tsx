"use client";

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { NAV_LINKS } from '@/lib/data';
import { DelayedPlaneIcon } from '@/components/icons/DelayedPlaneIcon';
import { Button } from '@/components/ui/button';
import { Sheet, SheetContent, SheetTrigger } from '@/components/ui/sheet';
import { Menu } from 'lucide-react';

export function Header() {
  const [minutesLost, setMinutesLost] = useState(0);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    // This will only run on the client
    const savedMinutes = localStorage.getItem('minutesLost');
    setMinutesLost(savedMinutes ? parseInt(savedMinutes, 10) : 0);

    const timer = setInterval(() => {
      setMinutesLost(prev => {
        const newMinutes = prev + 1;
        localStorage.setItem('minutesLost', String(newMinutes));
        return newMinutes;
      });
    }, 2000); // Increment every 2 seconds for effect

    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };

    window.addEventListener('scroll', handleScroll);
    return () => {
      clearInterval(timer);
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  return (
    <header className={`sticky top-0 z-50 transition-all duration-300 ${isScrolled ? 'bg-background/80 backdrop-blur-lg border-b border-border/50' : 'bg-transparent'}`}>
      <div className="container mx-auto flex h-20 items-center justify-between px-4">
        <Link href="/" className="flex items-center gap-2" aria-label="Page d'accueil de retard.com">
          <DelayedPlaneIcon className="h-8 w-auto text-primary" />
          <span className="text-2xl font-bold tracking-tighter text-foreground">retard.com</span>
        </Link>
        
        <nav className="hidden md:flex items-center gap-6">
          {NAV_LINKS.map(link => (
            <Link key={link.href} href={link.href} className="text-sm font-medium text-muted-foreground transition-colors hover:text-foreground">
              {link.name}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-4">
          <div className="hidden sm:flex items-center gap-2 text-sm text-muted-foreground">
            <span>Minutes perdues:</span>
            <span className="font-mono font-bold text-accent">{minutesLost.toLocaleString('fr-FR')}</span>
          </div>
          <div className="md:hidden">
            <Sheet>
              <SheetTrigger asChild>
                <Button variant="ghost" size="icon">
                  <Menu className="h-6 w-6" />
                  <span className="sr-only">Ouvrir le menu</span>
                </Button>
              </SheetTrigger>
              <SheetContent side="right">
                <nav className="flex flex-col gap-6 pt-12">
                  {NAV_LINKS.map(link => (
                    <Link key={link.href} href={link.href} className="text-lg font-medium">
                      {link.name}
                    </Link>
                  ))}
                </nav>
              </SheetContent>
            </Sheet>
          </div>
        </div>
      </div>
    </header>
  );
}
