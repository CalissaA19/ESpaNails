import { IMAGES } from "@/data/content";

export default function About() {
  return (
    <section id="about" data-testid="about-section" className="py-24 md:py-32">
      <div className="max-w-7xl mx-auto px-6 md:px-10 lg:px-16 grid lg:grid-cols-12 gap-12 lg:gap-20 items-center">
        <div className="lg:col-span-5 relative order-2 lg:order-1">
          <div className="absolute -top-6 -left-6 w-32 h-32 border border-gold/40 hidden md:block" />
          <div className="relative aspect-[4/5] overflow-hidden">
            <img
              src={IMAGES.about}
              alt="Luxury salon interior"
              className="w-full h-full object-cover"
              data-testid="about-image"
            />
          </div>
        </div>

        <div className="lg:col-span-7 order-1 lg:order-2">
          <span className="overline">About E Spa Nails</span>
          <h2 className="mt-4 font-display text-4xl md:text-5xl lg:text-6xl leading-tight tracking-tight text-charcoal">
            More Than A<br /><em className="text-gold not-italic">Nail Appointment</em>
          </h2>
          <div className="mt-6 gold-divider" />

          <div className="mt-8 space-y-5 text-base md:text-lg leading-relaxed text-charcoal/75 max-w-xl">
            <p>
              At E Spa Nails, every service is designed to help you relax, recharge,
              and leave feeling confident.
            </p>
            <p>
              Our experienced technicians are known for their attention to detail,
              friendly service, and beautiful results. Whether you're visiting for
              a quick manicure, a full acrylic set, or a luxurious spa pedicure,
              you&apos;ll receive personalized care in a clean and welcoming environment.
            </p>
            <p>
              Many of our guests have trusted us with their nails for years—and
              we&apos;re honored to be part of their self-care routine.
            </p>
          </div>

          <div className="mt-10 grid grid-cols-3 gap-6 max-w-md border-t border-ivory pt-8">
            <div>
              <div className="font-display text-3xl text-gold">10+</div>
              <div className="mt-1 text-xs uppercase tracking-widest text-charcoal/60">Years of Care</div>
            </div>
            <div>
              <div className="font-display text-3xl text-gold">5★</div>
              <div className="mt-1 text-xs uppercase tracking-widest text-charcoal/60">Average Rating</div>
            </div>
            <div>
              <div className="font-display text-3xl text-gold">100s</div>
              <div className="mt-1 text-xs uppercase tracking-widest text-charcoal/60">Loyal Clients</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
