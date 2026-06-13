import { Star } from "lucide-react";

export default function SocialProof() {
  return (
    <section data-testid="social-proof" className="border-y border-ivory bg-ivory/40">
      <div className="max-w-7xl mx-auto px-6 md:px-10 lg:px-16 py-6 flex flex-col md:flex-row items-center justify-center gap-4 md:gap-8 text-center">
        <div className="flex items-center gap-2">
          <div className="flex gap-1 text-gold">
            {[...Array(5)].map((_, i) => <Star key={i} className="w-4 h-4 fill-gold" />)}
          </div>
          <span className="text-sm tracking-wide text-charcoal/80 font-medium">
            Trusted by hundreds of happy clients
          </span>
        </div>
        <span className="hidden md:inline text-gold">·</span>
        <p className="text-sm italic text-charcoal/70 font-display">
          “Friendly, professional, and always beautiful results.”
        </p>
      </div>
    </section>
  );
}
