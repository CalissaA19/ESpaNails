import { Phone, Calendar } from "lucide-react";
import { SALON } from "@/data/content";

export default function FloatingMobileCTA() {
  return (
    <div data-testid="floating-mobile-cta" className="lg:hidden fixed bottom-0 inset-x-0 z-30 bg-charcoal/95 backdrop-blur-md border-t border-gold/30">
      <div className="grid grid-cols-2">
        <a
          href={SALON.phoneHref}
          data-testid="floating-call-button"
          className="flex items-center justify-center gap-2 py-4 text-warm text-sm border-r border-warm/10"
        >
          <Phone className="w-4 h-4 text-gold" /> Call
        </a>
        <a
          href="#booking"
          data-testid="floating-book-button"
          className="flex items-center justify-center gap-2 py-4 bg-gold text-white text-sm font-medium"
        >
          <Calendar className="w-4 h-4" /> Book Now
        </a>
      </div>
    </div>
  );
}
