import { ArrowUpRight } from "lucide-react";
import { SERVICES } from "@/data/content";

export default function Services() {
  return (
    <section id="services" data-testid="services-section" className="py-24 md:py-32 bg-ivory/40">
      <div className="max-w-7xl mx-auto px-6 md:px-10 lg:px-16">
        <div className="max-w-2xl">
          <span className="overline">Our Menu</span>
          <h2 className="mt-4 font-display text-4xl md:text-5xl lg:text-6xl leading-tight tracking-tight text-charcoal">
            Luxury Nail <em className="text-gold not-italic">Services</em>
          </h2>
          <p className="mt-6 text-base md:text-lg text-charcoal/70 leading-relaxed">
            Thoughtfully crafted services designed for the way you live — beautiful,
            durable, and finished with the kind of detail you&apos;ll notice every day.
          </p>
        </div>

        <div className="mt-16 grid md:grid-cols-2 gap-6 lg:gap-8">
          {SERVICES.map((s, idx) => (
            <article
              key={s.title}
              data-testid={`service-card-${idx}`}
              className="group relative bg-white border border-ivory hover:border-gold/40 transition-all duration-500 overflow-hidden"
            >
              <div className="aspect-[16/10] overflow-hidden">
                <img
                  src={s.image}
                  alt={s.title}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
              </div>
              <div className="p-8 md:p-10">
                <div className="flex items-start justify-between gap-4">
                  <h3 className="font-display text-2xl md:text-3xl text-charcoal">{s.title}</h3>
                  <ArrowUpRight className="w-6 h-6 text-charcoal/30 group-hover:text-gold group-hover:rotate-45 transition-all" />
                </div>
                <p className="mt-3 text-charcoal/65 leading-relaxed">{s.desc}</p>

                <div className="mt-6 pt-6 border-t border-ivory">
                  <div className="overline mb-4">Popular Options</div>
                  <ul className="grid grid-cols-2 gap-y-2 gap-x-4">
                    {s.items.map((it) => (
                      <li key={it} className="text-sm text-charcoal/75 flex items-center gap-2">
                        <span className="w-1 h-1 bg-gold rounded-full" />
                        {it}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
