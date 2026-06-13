import { useState, useEffect } from "react";
import { Menu, X, Phone } from "lucide-react";
import { SALON } from "@/data/content";

const links = [
  { label: "Services", href: "#services" },
  { label: "Gallery", href: "#gallery" },
  { label: "Why Us", href: "#why-us" },
  { label: "Reviews", href: "#testimonials" },
  { label: "FAQ", href: "#faq" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 30);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      data-testid="navbar"
      className={`sticky top-0 z-40 transition-all border-b ${
        scrolled ? "backdrop-blur-xl bg-warm/85 border-ivory" : "bg-transparent border-transparent"
      }`}
    >
      <nav className="max-w-7xl mx-auto px-6 md:px-10 lg:px-16 py-5 flex items-center justify-between">
        <a href="#top" data-testid="logo-link" className="flex items-center gap-2 group">
          <span className="font-display text-2xl tracking-tight text-charcoal">
            E <span className="text-gold">Spa</span> Nails
          </span>
        </a>

        <ul className="hidden lg:flex items-center gap-10">
          {links.map((l) => (
            <li key={l.href}>
              <a
                href={l.href}
                data-testid={`nav-link-${l.label.toLowerCase().replace(/\s+/g, "-")}`}
                className="text-sm tracking-wide text-charcoal/80 hover:text-gold transition-colors"
              >
                {l.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="hidden lg:flex items-center gap-4">
          <a
            href={SALON.phoneHref}
            data-testid="nav-call-button"
            className="flex items-center gap-2 text-sm text-charcoal/80 hover:text-gold"
          >
            <Phone className="w-4 h-4" />
            {SALON.phone}
          </a>
          <a
            href="#booking"
            data-testid="nav-book-button"
            className="px-6 py-3 bg-charcoal text-warm hover:bg-gold transition-colors text-sm tracking-wide rounded-sm"
          >
            Book Appointment
          </a>
        </div>

        <button
          data-testid="mobile-menu-toggle"
          aria-label="Toggle menu"
          onClick={() => setOpen((v) => !v)}
          className="lg:hidden text-charcoal"
        >
          {open ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </nav>

      {open && (
        <div data-testid="mobile-menu" className="lg:hidden border-t border-ivory bg-warm">
          <ul className="px-6 py-6 space-y-5">
            {links.map((l) => (
              <li key={l.href}>
                <a
                  href={l.href}
                  onClick={() => setOpen(false)}
                  className="block text-base text-charcoal/85 hover:text-gold"
                >
                  {l.label}
                </a>
              </li>
            ))}
            <li>
              <a href="#booking" onClick={() => setOpen(false)} className="block text-base text-gold font-medium">
                Book Appointment
              </a>
            </li>
          </ul>
        </div>
      )}
    </header>
  );
}
