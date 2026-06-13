import { SALON } from "@/data/content";

export default function FinalCTA() {
  return (
    <section data-testid="final-cta" className="py-24 md:py-32 bg-ivory/50">
      <div className="max-w-5xl mx-auto px-6 md:px-10 lg:px-16 text-center">
        <div className="inline-flex items-center gap-3 mb-6">
          <span className="gold-divider" />
          <span className="overline">A Final Word</span>
          <span className="gold-divider" />
        </div>
        <h2 className="font-display text-4xl md:text-5xl lg:text-6xl leading-[1.05] tracking-tight text-charcoal">
          {SALON.city}&apos;s Favorite Destination<br />
          For <em className="text-gold not-italic">Beautiful Nails</em> &<br />
          Relaxing Self-Care
        </h2>
        <p className="mt-8 text-base md:text-lg text-charcoal/70 leading-relaxed max-w-2xl mx-auto">
          Flawless acrylics, luxurious pedicures, and exceptional service in a
          welcoming environment you&apos;ll love returning to.
        </p>
        <div className="mt-10 flex flex-col sm:flex-row gap-4 justify-center">
          <a
            href="#booking"
            data-testid="final-cta-book"
            className="inline-flex items-center justify-center px-10 py-4 bg-gold text-white hover:bg-gold-dark transition-colors rounded-sm tracking-wide text-sm font-medium"
          >
            Book Your Visit
          </a>
          <a
            href={SALON.phoneHref}
            data-testid="final-cta-call"
            className="inline-flex items-center justify-center px-10 py-4 border border-charcoal/20 text-charcoal hover:border-gold hover:text-gold transition-colors rounded-sm tracking-wide text-sm font-medium"
          >
            Call {SALON.phone}
          </a>
        </div>
      </div>
    </section>
  );
}
