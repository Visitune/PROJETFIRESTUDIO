"use client";

import Link from "next/link";
import { Button } from "@/components/ui/button";
import { CloudIcon } from "@/components/icons/CloudIcon";

export function HeroSection() {
  return (
    <section id="hero" className="relative overflow-hidden min-h-[80vh] flex items-center justify-center text-center bg-gradient-to-b from-background to-blue-900/20">
      <div className="absolute inset-0">
        <CloudIcon className="cloud-animation" style={{ animationDuration: '120s', top: '10%' }} />
        <CloudIcon className="cloud-animation" style={{ animationDuration: '160s', top: '50%', animationDelay: '-30s', transform: 'translateX(100%) scaleX(-1)' }} />
        <CloudIcon className="cloud-animation" style={{ animationDuration: '200s', top: '80%', animationDelay: '-80s' }} />
      </div>
      <div className="container relative z-10 px-4">
        <h1 className="text-5xl md:text-7xl lg:text-8xl font-extrabold tracking-tighter bg-clip-text text-transparent bg-gradient-to-b from-foreground via-muted-foreground to-foreground">
          retard.com
        </h1>
        <p className="mt-4 text-lg md:text-xl max-w-2xl mx-auto text-muted-foreground">
          Réservez hier, arrivez demain (ou après-demain).
        </p>
        <p className="mt-2 text-sm max-w-2xl mx-auto text-primary/80">
          Tunizerre ✈ LastMintue : quand l’imprévu devient notre cœur de métier.
        </p>
        <div className="mt-8 flex flex-col sm:flex-row gap-4 justify-center">
          <Button asChild size="lg" className="transition-transform hover:scale-105">
            <Link href="#recherche">Chercher un vol (de retard)</Link>
          </Button>
          <Button asChild size="lg" variant="secondary" className="transition-transform hover:scale-105">
            <Link href="#retards">Voir les retards en direct</Link>
          </Button>
        </div>
      </div>
    </section>
  );
}
