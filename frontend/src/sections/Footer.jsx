import { Instagram, Facebook, MapPin, Phone, Clock } from "lucide-react";
import { SALON } from "@/data/content";

export default function Footer() {
  return (
    <footer data-testid="footer" className="bg-charcoal text-warm">
      <div className="relative">
        <div className="absolute inset-x-0 top-0 gold-line" />
        <div className="max-w-7xl mx-auto px-6 md:px-10 lg:px-16 py-20 grid md:grid-cols-12 gap-12">
          <div className="md:col-span-4">
            <div className="font-display text-3xl">
              E <span className="text-gold">Spa</span> Nails
            </div>
            <p className="mt-3 italic text-warm/70 font-display">{SALON.tagline}</p>
            <p className="mt-6 text-sm text-warm/55 leading-relaxed max-w-xs">
              The trusted neighborhood luxury nail spa where every guest leaves
              feeling beautiful.
            </p>
            <div className="mt-6 flex items-center gap-3">
              <a href={SALON.instagram} target="_blank" rel="noopener noreferrer" data-testid="footer-instagram"
                 className="w-10 h-10 border border-warm/15 flex items-center justify-center hover:border-gold hover:text-gold transition-colors">
                <Instagram className="w-4 h-4" />
              </a>
              <a href={SALON.facebook} target="_blank" rel="noopener noreferrer" data-testid="footer-facebook"
                 className="w-10 h-10 border border-warm/15 flex items-center justify-center hover:border-gold hover:text-gold transition-colors">
                <Facebook className="w-4 h-4" />
              </a>
            </div>
          </div>

          <div className="md:col-span-2">
            <div className="overline text-gold">Services</div>
            <ul className="mt-5 space-y-3 text-sm text-warm/75">
              <li><a href="#services" className="hover:text-gold">Acrylic Nails</a></li>
              <li><a href="#services" className="hover:text-gold">Gel Manicures</a></li>
              <li><a href="#services" className="hover:text-gold">Pedicures</a></li>
              <li><a href="#services" className="hover:text-gold">Nail Art</a></li>
            </ul>
          </div>

          <div className="md:col-span-2">
            <div className="overline text-gold">Quick Links</div>
            <ul className="mt-5 space-y-3 text-sm text-warm/75">
              <li><a href="#top" className="hover:text-gold">Home</a></li>
              <li><a href="#services" className="hover:text-gold">Services</a></li>
              <li><a href="#gallery" className="hover:text-gold">Gallery</a></li>
              <li><a href="#booking" className="hover:text-gold">Contact</a></li>
            </ul>
          </div>

          <div className="md:col-span-4">
            <div className="overline text-gold">Visit Us</div>
            <ul className="mt-5 space-y-4 text-sm text-warm/75">
              <li className="flex gap-3">
                <MapPin className="w-4 h-4 text-gold shrink-0 mt-1" />
                <span>{SALON.address}</span>
              </li>
              <li className="flex gap-3">
                <Phone className="w-4 h-4 text-gold shrink-0 mt-1" />
                <a href={SALON.phoneHref} className="hover:text-gold">{SALON.phone}</a>
              </li>
              <li className="flex gap-3">
                <Clock className="w-4 h-4 text-gold shrink-0 mt-1" />
                <div>
                  <div>{SALON.hoursWeekday}</div>
                  <div>{SALON.hoursSunday}</div>
                </div>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-warm/10">
          <div className="max-w-7xl mx-auto px-6 md:px-10 lg:px-16 py-6 flex flex-col md:flex-row items-center justify-between gap-3 text-xs text-warm/45">
            <div>© {new Date().getFullYear()} E Spa Nails. All rights reserved.</div>
            <div>Luxury Nails. Lasting Confidence.</div>
          </div>
        </div>
      </div>
    </footer>
  );
}
