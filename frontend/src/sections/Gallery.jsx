import { IMAGES } from "@/data/content";

const tiles = [
  { src: IMAGES.acrylic, label: "Classic Acrylic Set", span: "md:col-span-2 md:row-span-2" },
  { src: IMAGES.gallery1, label: "Gel Polish" },
  { src: IMAGES.nailArt, label: "Cat Eye French" },
  { src: IMAGES.gallery2, label: "Manicured Elegance" },
  { src: IMAGES.pedicure, label: "Spa Pedicure" },
  { src: IMAGES.gallery3, label: "Seasonal Designs", span: "md:col-span-2" },
];

export default function Gallery() {
  return (
    <section id="gallery" data-testid="gallery-section" className="py-24 md:py-32">
      <div className="max-w-7xl mx-auto px-6 md:px-10 lg:px-16">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6">
          <div className="max-w-xl">
            <span className="overline">The Lookbook</span>
            <h2 className="mt-4 font-display text-4xl md:text-5xl lg:text-6xl leading-tight tracking-tight text-charcoal">
              Recent <em className="text-gold not-italic">Transformations</em>
            </h2>
          </div>
          <p className="text-charcoal/65 max-w-sm leading-relaxed">
            A glimpse at the artistry our guests walk out with — every set is custom,
            every finish is intentional.
          </p>
        </div>

        <div className="mt-14 grid grid-cols-2 md:grid-cols-4 gap-3 md:gap-4 auto-rows-[180px] md:auto-rows-[220px]">
          {tiles.map((t, idx) => (
            <a
              href="#booking"
              key={idx}
              data-testid={`gallery-tile-${idx}`}
              className={`group relative overflow-hidden block ${t.span || ""}`}
            >
              <img
                src={t.src}
                alt={t.label}
                className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-charcoal/0 group-hover:bg-charcoal/40 transition-colors duration-500" />
              <div className="absolute inset-0 flex flex-col justify-end p-5 opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                <div className="overline text-gold">{t.label}</div>
                <div className="mt-1 text-white font-display text-lg">View Style →</div>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
