"use client";

import { useToast } from "@/hooks/use-toast";
import { Button } from "@/components/ui/button";
import { SAD_TIMELINE } from "@/lib/data";
import { StampIcon } from "@/components/icons/StampIcon";
import { FormsIcon } from "@/components/icons/FormsIcon";

const icons: { [key: string]: React.ElementType } = {
  StampIcon,
  FormsIcon,
};

export function SadSection() {
  const { toast } = useToast();

  const handleDownload = () => {
    toast({
      title: "Erreur de connexion",
      description: "Serveur trop occupé. Veuillez réessayer dans 3 à 6 mois.",
      variant: "destructive",
    });
  };

  return (
    <section id="sad" className="bg-card/50">
      <div className="container">
        <h2 className="text-3xl font-bold tracking-tighter text-center sm:text-4xl md:text-5xl">Service Après-Décollage (S.A.D.)</h2>
        <p className="max-w-xl mx-auto mt-4 text-center text-muted-foreground">Votre parcours d'indemnisation simplifié. En théorie.</p>

        <div className="relative max-w-2xl mx-auto mt-12">
          <div className="absolute left-1/2 top-0 h-full w-0.5 -translate-x-1/2 bg-border"></div>
          {SAD_TIMELINE.map((item, index) => {
            const Icon = icons[item.icon];
            return (
              <div key={index} className="relative mb-12 flex items-center">
                <div className={`flex w-full items-center ${index % 2 === 0 ? 'justify-start' : 'justify-end'}`}>
                  <div className={`w-5/12 ${index % 2 === 0 ? 'order-last text-left pl-8' : 'order-first text-right pr-8'}`}>
                    <h3 className="font-bold text-lg text-primary">{item.title}</h3>
                    <p className="mt-1 text-sm text-muted-foreground">{item.description}</p>
                  </div>
                </div>
                <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 flex h-12 w-12 items-center justify-center rounded-full bg-background border-2 border-primary">
                  {Icon && <Icon className="h-6 w-6 text-primary" />}
                </div>
              </div>
            );
          })}
        </div>

        <div className="text-center mt-8">
            <Button onClick={handleDownload}>Télécharger le formulaire B42-bis-ter</Button>
        </div>
      </div>
    </section>
  );
}
