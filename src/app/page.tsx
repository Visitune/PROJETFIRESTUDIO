"use client";

import { useEffect } from 'react';
import { Header } from '@/components/site/Header';
import { HeroSection } from '@/components/site/HeroSection';
import { SearchSection } from '@/components/site/SearchSection';
import { TickerSection } from '@/components/site/TickerSection';
import { OffersSection } from '@/components/site/OffersSection';
import { SadSection } from '@/components/site/SadSection';
import { TestimonialsSection } from '@/components/site/TestimonialsSection';
import { FaqSection } from '@/components/site/FaqSection';
import { Footer } from '@/components/site/Footer';

export default function Home() {

  useEffect(() => {
    const targetKonamiCode = ['ArrowUp', 'ArrowUp', 'ArrowDown', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'ArrowLeft', 'ArrowRight', 'b', 'a'];
    let konamiCode: string[] = [];

    const handleKeyDown = (e: KeyboardEvent) => {
      konamiCode.push(e.key);
      konamiCode.splice(-targetKonamiCode.length - 1, konamiCode.length - targetKonamiCode.length);
      
      if (konamiCode.join('') === targetKonamiCode.join('')) {
        document.body.classList.add('cosmic-mode');
        setTimeout(() => {
          document.body.classList.remove('cosmic-mode');
        }, 10000);
        konamiCode = [];
      }
    };
    
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, []);
  
  return (
    <div className="flex flex-col min-h-screen">
      <Header />
      <main className="flex-grow">
        <HeroSection />
        <SearchSection />
        <TickerSection />
        <OffersSection />
        <SadSection />
        <TestimonialsSection />
        <FaqSection />
      </main>
      <Footer />
    </div>
  );
}
