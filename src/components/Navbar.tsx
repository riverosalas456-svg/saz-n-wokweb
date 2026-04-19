import { useEffect, useState } from "react";
import { waLink } from "./WhatsApp";
import { Menu, X } from "lucide-react";

const links = [
  { href: "#menu", label: "Menú" },
  { href: "#nosotros", label: "Nosotros" },
  { href: "#horarios", label: "Horarios" },
  { href: "#pedir", label: "Cómo Pedir" },
  { href: "#contacto", label: "Contacto" },
];

export const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <nav
      className={`fixed top-0 inset-x-0 z-40 transition-all ${
        scrolled ? "bg-parchment/90 backdrop-blur-md border-b border-sauce/10 py-3" : "bg-transparent py-5"
      }`}
    >
      <div className="container flex items-center justify-between">
        <a href="#" className="flex items-center gap-2">
          <span className="font-heading text-2xl md:text-3xl tracking-widest text-sauce">
            SAZÓN <span className="text-charcoal">&</span> WOK
          </span>
        </a>

        <div className="hidden lg:flex items-center gap-8 font-semibold text-sm uppercase tracking-wider text-charcoal">
          {links.map((l) => (
            <a key={l.href} href={l.href} className="hover:text-sauce transition-colors">
              {l.label}
            </a>
          ))}
        </div>

        <div className="flex items-center gap-3">
          <a
            href={waLink()}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden sm:inline-flex bg-charcoal text-parchment px-5 py-2.5 rounded-full font-bold text-xs sm:text-sm uppercase tracking-wider hover:bg-sauce transition-colors active:scale-95"
          >
            Pedir Ahora
          </a>
          <button
            aria-label="Menú"
            className="lg:hidden size-10 rounded-full bg-charcoal text-parchment flex items-center justify-center"
            onClick={() => setOpen((v) => !v)}
          >
            {open ? <X className="size-5" /> : <Menu className="size-5" />}
          </button>
        </div>
      </div>

      {open && (
        <div className="lg:hidden bg-parchment border-t border-sauce/10 mt-3">
          <div className="container py-4 flex flex-col gap-1">
            {links.map((l) => (
              <a
                key={l.href}
                href={l.href}
                onClick={() => setOpen(false)}
                className="py-3 px-2 font-semibold uppercase tracking-wider text-charcoal hover:text-sauce border-b border-sauce/5 last:border-0"
              >
                {l.label}
              </a>
            ))}
          </div>
        </div>
      )}
    </nav>
  );
};
