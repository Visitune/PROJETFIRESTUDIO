import { Card, CardContent } from "@/components/ui/card";
import { TESTIMONIALS } from "@/lib/data";

export function TestimonialsSection() {
  return (
    <section id="avis" className="container">
      <h2 className="text-3xl font-bold tracking-tighter text-center sm:text-4xl md:text-5xl">Ils ont attendu, ils témoignent</h2>
      <p className="max-w-xl mx-auto mt-4 text-center text-muted-foreground">Leurs vies ont été changées. Littéralement décalées.</p>

      <div className="grid gap-8 mt-12 md:grid-cols-3">
        {TESTIMONIALS.map((testimonial, index) => (
          <Card key={index} className="relative pt-6">
            <div className="absolute top-0 left-6 w-0 h-0 border-l-[10px] border-l-transparent border-r-[10px] border-r-transparent border-b-[15px] border-b-card -translate-y-full"></div>
            <CardContent>
              <blockquote className="text-lg italic">"{testimonial.text}"</blockquote>
              <footer className="mt-4 text-right font-semibold text-primary">
                — {testimonial.author}
              </footer>
            </CardContent>
          </Card>
        ))}
      </div>
    </section>
  );
}
