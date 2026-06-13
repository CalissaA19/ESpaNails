import { useState } from "react";
import { IMAGES } from "@/data/content";

export default function BeforeAfter() {
  const [pos, setPos] = useState(50);

  return (
    <section id="before-after" data-testid="before-after-section" className="py-24 md:py-32 bg-ivory/40">
      <div className="max-w-7xl mx-auto px-6 md:px-10 lg:px-16 grid lg:grid-cols-12 gap-12 items-center">
        <div className="lg:col-span-5">
          <span className="overline">Nail Repair Expertise</span>
          <h2 className="mt-4 font-display text-4xl md:text-5xl lg:text-6xl leading-tight tracking-tight text-charcoal">
            Before <em className="text-gold not-italic">&</em> After
          </h2>
          <div className="mt-6 gold-divider" />
          <p className="mt-8 text-base md:text-lg text-charcoal/70 leading-relaxed max-w-md">
            Had a set done somewhere else that didn&apos;t go right? Our team is known for
            transforming uneven, lifted, or damaged sets into something stronger,
            straighter, and stunning.
          </p>
          <blockquote className="mt-8 pl-5 border-l-2 border-gold font-display italic text-charcoal/80 text-lg">
            “Tommy fixed a set I had done somewhere else and completely transformed
            them. Stronger, straighter, and exactly the color I wanted.”
            <span className="block mt-3 text-sm not-italic font-sans tracking-widest uppercase text-charcoal/55">
              — Jennifer W.
            </span>
          </blockquote>
        </div>

        <div className="lg:col-span-7">
          <div className="relative aspect-[4/3] overflow-hidden select-none border border-ivory">
            <img src={IMAGES.gallery2} alt="Before" className="absolute inset-0 w-full h-full object-cover" />
            <div className="absolute inset-0 overflow-hidden" style={{ width: `${pos}%` }}>
              <img
                src={IMAGES.acrylic}
                alt="After"
                className="absolute inset-0 h-full object-cover"
                style={{ width: `${(100 / pos) * 100}%`, maxWidth: "none" }}
              />
            </div>
            <div className="absolute top-4 left-4 px-3 py-1 bg-charcoal/80 text-warm text-xs tracking-widest uppercase">
              After
            </div>
            <div className="absolute top-4 right-4 px-3 py-1 bg-warm/90 text-charcoal text-xs tracking-widest uppercase">
              Before
            </div>
            <div
              className="absolute top-0 bottom-0 w-px bg-gold pointer-events-none"
              style={{ left: `${pos}%` }}
            >
              <div className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 w-10 h-10 rounded-full bg-gold border-4 border-warm flex items-center justify-center shadow-lg">
                <span className="text-white text-xs">⇄</span>
              </div>
            </div>
            <input
              data-testid="before-after-slider"
              type="range"
              min="5"
              max="95"
              value={pos}
              onChange={(e) => setPos(Number(e.target.value))}
              className="absolute inset-0 w-full h-full opacity-0 cursor-ew-resize"
              aria-label="Before / After slider"
            />
          </div>
          <p className="mt-3 text-xs text-charcoal/55 text-center tracking-widest uppercase">
            Drag to compare
          </p>
        </div>
      </div>
    </section>
  );
}
