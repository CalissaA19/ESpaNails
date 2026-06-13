import { IMAGES } from "@/data/content";

export default function SpecialOffer() {
  return (
    <section data-testid="special-offer-section" className="py-20 md:py-28">
      <div className="max-w-7xl mx-auto px-6 md:px-10 lg:px-16">
        <div className="relative overflow-hidden border border-gold/30">
          <img
            src={IMAGES.offerBanner}
            alt=""
            className="absolute inset-0 w-full h-full object-cover opacity-25"
          />
          <div className="absolute inset-0 bg-warm/60" />
          <div className="relative px-6 md:px-16 py-16 md:py-24 grid lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-8">
              <span className="overline">New Client Special</span>
              <h2 className="mt-4 font-display text-4xl md:text-5xl lg:text-6xl leading-tight tracking-tight text-charcoal">
                Enjoy <em className="text-gold not-italic">10% Off</em><br />
                Your First Visit
              </h2>
              <p className="mt-6 max-w-lg text-base md:text-lg text-charcoal/75 leading-relaxed">
                Experience the service that keeps our clients coming back. Mention
                this offer when you book — new guests only.
              </p>
            </div>
            <div className="lg:col-span-4 flex lg:justify-end">
              <a
                href="#booking"
                data-testid="claim-offer-button"
                className="inline-flex items-center justify-center px-10 py-5 bg-charcoal text-warm hover:bg-gold transition-colors rounded-sm tracking-wide text-sm font-medium"
              >
                Claim Offer
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
