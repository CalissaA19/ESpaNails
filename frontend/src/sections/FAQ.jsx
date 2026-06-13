import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { FAQS } from "@/data/content";

export default function FAQ() {
  return (
    <section id="faq" data-testid="faq-section" className="py-24 md:py-32">
      <div className="max-w-4xl mx-auto px-6 md:px-10 lg:px-16">
        <div className="text-center max-w-xl mx-auto">
          <span className="overline">Helpful To Know</span>
          <h2 className="mt-4 font-display text-4xl md:text-5xl lg:text-6xl leading-tight tracking-tight text-charcoal">
            Frequently <em className="text-gold not-italic">Asked</em>
          </h2>
        </div>

        <Accordion type="single" collapsible className="mt-14 w-full">
          {FAQS.map((f, idx) => (
            <AccordionItem
              key={idx}
              value={`item-${idx}`}
              data-testid={`faq-item-${idx}`}
              className="border-b border-ivory"
            >
              <AccordionTrigger className="font-display text-lg md:text-xl text-charcoal hover:text-gold hover:no-underline py-6">
                {f.q}
              </AccordionTrigger>
              <AccordionContent className="text-charcoal/70 text-base leading-relaxed pb-6">
                {f.a}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </section>
  );
}
