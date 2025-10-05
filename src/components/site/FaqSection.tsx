import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { FAQ_ITEMS } from "@/lib/data";

export function FaqSection() {
  return (
    <section id="faq" className="container">
      <h2 className="text-3xl font-bold tracking-tighter text-center sm:text-4xl md:text-5xl">Questions Fréquemment Attendues</h2>
      <p className="max-w-xl mx-auto mt-4 text-center text-muted-foreground">Les réponses que vous n'attendiez plus.</p>

      <Accordion type="single" collapsible className="w-full max-w-3xl mx-auto mt-8">
        {FAQ_ITEMS.map((item, index) => (
          <AccordionItem key={index} value={`item-${index}`}>
            <AccordionTrigger>{item.question}</AccordionTrigger>
            <AccordionContent>
              {item.answer}
            </AccordionContent>
          </AccordionItem>
        ))}
      </Accordion>
    </section>
  );
}
