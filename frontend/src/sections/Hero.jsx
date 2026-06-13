import { Star, Check } from "lucide-react";
import { IMAGES } from "@/data/content";

const trust = [
  "Acrylic Specialists",
  "Luxury Pedicures",
  "Clean & Relaxing",
  "Walk-Ins Welcome",
];

export default function Hero() {
  return (
    <section id="top" data-testid="hero-section" className="relative overflow-hidden">
      <div className="absolute inset-0 -z-10 bg-warm" />
      <div className="absolute inset-0 -z-10 opacity-[0.04] grain pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 md:px-10 lg:px-16 pt-16 md:pt-24 pb-20 md:pb-28 grid lg:grid-cols-12 gap-12 lg:gap-16 items-center">
        <div className="lg:col-span-7 relative">
          <div className="flex items-center gap-3 mb-8" data-testid="hero-rating">
            <div className="flex gap-1 text-gold">
              {[...Array(5)].map((_, i) => <Star key={i} className="w-4 h-4 fill-gold" />)}
            </div>
            <span className="overline">Rated by happy clients</span>
          </div>

          <h1 className="font-display text-5xl md:text-6xl lg:text-7xl leading-[1.02] tracking-tight text-charcoal">
            Beautiful Nails.<br />
            <span className="italic text-gold">Exceptional</span> Care.
          </h1>

          <p className="mt-8 max-w-xl text-base md:text-lg leading-relaxed text-charcoal/70">
            From flawless acrylics to relaxing spa pedicures, E Spa Nails delivers
            the quality, comfort, and attention to detail that keeps clients
            coming back year after year.
          </p>

          <div className="mt-10 flex flex-col sm:flex-row gap-4">
            <a
              href="#booking"
              data-testid="hero-book-button"
              className="inline-flex items-center justify-center px-8 py-4 bg-gold text-white hover:bg-gold-dark transition-colors rounded-sm tracking-wide text-sm font-medium"
            >
              Book Appointment
            </a>
            <a
              href="#services"
              data-testid="hero-services-button"
              className="inline-flex items-center justify-center px-8 py-4 border border-charcoal/20 text-charcoal hover:border-gold hover:text-gold transition-colors rounded-sm tracking-wide text-sm font-medium"
            >
              View Services
            </a>
          </div>

          <ul className="mt-12 grid grid-cols-2 gap-y-3 gap-x-6 max-w-md">
            {trust.map((t) => (
              <li key={t} className="flex items-center gap-2 text-sm text-charcoal/75">
                <Check className="w-4 h-4 text-gold" />
                {t}
              </li>
            ))}
          </ul>
        </div>

        <div className="lg:col-span-5 relative">
          <div className="absolute -top-6 -right-6 hidden md:block w-40 h-40 border border-gold/40 rounded-sm" />
          <div className="absolute -bottom-8 -left-8 hidden md:block w-28 h-28 bg-ivory rounded-sm" />
          <div className="relative aspect-[4/5] overflow-hidden rounded-sm shadow-xl">
            <img
              src={IMAGES.hero}
              alt="Elegant manicured hands"
              className="w-full h-full object-cover"
              data-testid="hero-image"
            />
          </div>
          <div className="absolute -bottom-6 -right-2 md:-right-6 bg-charcoal text-warm p-5 md:p-6 max-w-[220px] shadow-xl">
            <div className="overline text-gold mb-2">Established</div>
            <div className="font-display text-2xl">Tucson&apos;s<br />Trusted Spa</div>
          </div>
        </div>
      </div>
    </section>
  );
}
