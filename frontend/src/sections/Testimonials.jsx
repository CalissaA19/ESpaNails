import { Star, Quote } from "lucide-react";
import { TESTIMONIALS } from "@/data/content";

export default function Testimonials() {
  return (
    <section id="testimonials" data-testid="testimonials-section" className="py-24 md:py-32 bg-charcoal text-warm relative overflow-hidden">
      <div className="absolute inset-0 grain opacity-[0.06] pointer-events-none" />
      <div className="max-w-7xl mx-auto px-6 md:px-10 lg:px-16 relative">
        <div className="max-w-2xl">
          <span className="overline text-gold">Kind Words</span>
          <h2 className="mt-4 font-display text-4xl md:text-5xl lg:text-6xl leading-tight tracking-tight text-warm">
            Loved By Our <em className="text-gold not-italic">Guests</em>
          </h2>
          <p className="mt-6 text-base md:text-lg text-warm/70 leading-relaxed">
            Real reviews from real clients who keep coming back.
          </p>
        </div>

        <div className="mt-16 grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {TESTIMONIALS.map((t, idx) => (
            <figure
              key={t.author}
              data-testid={`testimonial-card-${idx}`}
              className={`relative bg-warm/[0.04] border border-warm/10 backdrop-blur-sm p-8 md:p-10 hover:border-gold/40 transition-colors ${
                idx === 0 ? "lg:col-span-2 lg:row-span-1" : ""
              }`}
            >
              <Quote className="w-8 h-8 text-gold/40 absolute top-6 right-6" />
              <div className="flex gap-1 text-gold mb-5">
                {[...Array(5)].map((_, i) => <Star key={i} className="w-4 h-4 fill-gold" />)}
              </div>
              <blockquote className="font-display text-lg md:text-xl leading-relaxed italic text-warm/90">
                “{t.quote}”
              </blockquote>
              <figcaption className="mt-6 pt-6 border-t border-warm/10 flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-gold/20 border border-gold/40 flex items-center justify-center font-display text-gold">
                  {t.author.charAt(0)}
                </div>
                <div>
                  <div className="text-sm font-medium text-warm">{t.author}</div>
                  <div className="text-xs text-warm/50 uppercase tracking-widest">Verified Guest</div>
                </div>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
