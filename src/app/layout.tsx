import type {Metadata} from 'next';
import { Toaster } from "@/components/ui/toaster"
import './globals.css';

export const metadata: Metadata = {
  title: 'retard.com – Tunizerre x LastMintue (parodie)',
  description: 'Réservez hier, arrivez demain (ou après-demain). Le site parodique pour les amateurs de retards aériens.',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fr" className="dark">
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "WebSite",
            "name": "retard.com",
            "url": "https://retard.com",
            "description": "Site parodique sur les retards de vols, inspiré par Tunisair et Lastminute.com"
          })}}
        />
      </head>
      <body className="font-body antialiased">
        {children}
        <Toaster />
      </body>
    </html>
  );
}
