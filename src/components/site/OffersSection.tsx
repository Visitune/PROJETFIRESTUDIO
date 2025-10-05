import { Card, CardHeader, CardTitle, CardContent, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { OFFERS } from "@/lib/data";

export function OffersSection() {
  return (
    <section id="offres" className="container">
      <h2 className="text-3xl font-bold tracking-tighter text-center sm:text-4xl md:text-5xl">Offres Exclusives <span className="text-accent">LastMintue</span></h2>
      <p className="max-w-xl mx-auto mt-4 text-center text-muted-foreground">Des opportunités à ne pas rater. Ou peut-être que si.</p>

      <div className="grid gap-8 mt-12 md:grid-cols-2 lg:grid-cols-3">
        {OFFERS.map((offer, index) => (
          <Card key={index} className="flex flex-col transition-all hover:shadow-accent/20 hover:shadow-lg hover:-translate-y-1">
            <CardHeader>
              <Badge variant="secondary" className="absolute top-4 right-4 bg-accent text-accent-foreground">-87%*</Badge>
              <CardTitle>{offer.title}</CardTitle>
              <CardDescription>{offer.price}</CardDescription>
            </CardHeader>
            <CardContent className="flex-grow">
              <p className="text-muted-foreground">{offer.description}</p>
            </CardContent>
            <div className="p-6 pt-0">
                <p className="text-xs text-muted-foreground">*si votre vol part un jour.</p>
            </div>
          </Card>
        ))}
      </div>
    </section>
  );
}
