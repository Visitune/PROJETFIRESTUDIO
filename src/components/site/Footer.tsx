import Link from 'next/link';
import { NAV_LINKS } from '@/lib/data';

export function Footer() {
  return (
    <footer className="bg-card/50 border-t">
      <div className="container mx-auto px-4 py-12">
        <div className="grid gap-8 md:grid-cols-3">
          <div>
            <h3 className="text-xl font-bold text-primary">retard.com</h3>
            <p className="mt-2 text-sm text-muted-foreground">Tous retards garantis fictifs.</p>
          </div>
          <div className="md:col-span-2">
             <div className="grid grid-cols-2 sm:grid-cols-3 gap-8">
                <div>
                    <h4 className="font-semibold text-foreground">Navigation</h4>
                    <ul className="mt-4 space-y-2">
                        {NAV_LINKS.map(link => (
                            <li key={link.href}>
                            <Link href={link.href} className="text-sm text-muted-foreground hover:text-foreground">
                                {link.name}
                            </Link>
                            </li>
                        ))}
                    </ul>
                </div>
                <div>
                     <h4 className="font-semibold text-foreground">Services</h4>
                     <ul className="mt-4 space-y-2 text-sm text-muted-foreground">
                        <li>Retard Garanti*</li>
                        <li>Flexibilité par Obligation</li>
                        <li>Patience+ (beta)</li>
                        <li>Service Après-Décollage</li>
                     </ul>
                </div>
                 <div>
                     <h4 className="font-semibold text-foreground">Légal</h4>
                     <ul className="mt-4 space-y-2 text-sm text-muted-foreground">
                        <li>Politique de patience</li>
                        <li>Termes et conditions (floues)</li>
                     </ul>
                </div>
             </div>
          </div>
        </div>
        <div className="mt-12 border-t pt-8 text-center text-xs text-muted-foreground">
            <p className="max-w-3xl mx-auto">
                <strong>Avertissement :</strong> Ce site est une œuvre satirique et parodique. "Tunizerre" et "LastMintue" sont des noms fictifs créés pour l'humour et n'ont aucun lien avec des entreprises ou marques réelles. Toute ressemblance avec des services existants est purement fortuite et relève de la blague. Ne tentez PAS de réserver un vol ici, sauf si vous aimez vraiment les aéroports.
            </p>
            <p className="mt-4">© {new Date().getFullYear()} retard.com – Conçu avec humour et une bonne dose de patience.</p>
        </div>
      </div>
    </footer>
  );
}
