import { Sparkles, Leaf, Clock, Heart } from "lucide-react";

const features = [
  {
    icon: Sparkles,
    title: "Expert Technicians",
    desc: "Our team is known for precision, creativity, and meticulous attention to detail.",
  },
  {
    icon: Leaf,
    title: "Relaxing Atmosphere",
    desc: "A calm, welcoming environment where you can truly unwind and recharge.",
  },
  {
    icon: Clock,
    title: "Fast & Efficient",
    desc: "Quality work, completed with respect for your time — without ever cutting corners.",
  },
  {
    icon: Heart,
    title: "Loyal Client Community",
    desc: "Guests have trusted E Spa Nails for years and continue to return visit after visit.",
  },
];

export default function WhyUs() {
  return (
    <section id="why-us" data-testid="why-us-section" className="py-24 md:py-32">
      <div className="max-w-7xl mx-auto px-6 md:px-10 lg:px-16">
        <div className="max-w-2xl mx-auto text-center">
          <span className="overline">Why Clients Love Us</span>
          <h2 className="mt-4 font-display text-4xl md:text-5xl lg:text-6xl leading-tight tracking-tight text-charcoal">
            Experience The <em className="text-gold not-italic">Difference</em>
          </h2>
        </div>

        <div className="mt-16 grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((f, idx) => {
            const Icon = f.icon;
            return (
              <div
                key={f.title}
                data-testid={`why-us-card-${idx}`}
                className="group p-8 bg-white border border-ivory hover:border-gold/40 hover:-translate-y-1 transition-all duration-500"
              >
                <div className="w-12 h-12 flex items-center justify-center bg-ivory border border-gold/30 group-hover:bg-gold group-hover:border-gold transition-colors">
                  <Icon className="w-5 h-5 text-gold group-hover:text-white transition-colors" />
                </div>
                <h3 className="mt-6 font-display text-xl text-charcoal">{f.title}</h3>
                <p className="mt-3 text-sm text-charcoal/65 leading-relaxed">{f.desc}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
