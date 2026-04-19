import { Instagram, Facebook } from "lucide-react";

export const Footer = () => (
  <footer className="bg-charcoal text-parchment border-t border-parchment/10 py-10">
    <div className="container">
      <div className="flex flex-col items-center gap-6 text-center">
        <div>
          <div className="font-heading text-2xl tracking-widest text-gold">
            SAZÓN <span className="text-parchment">&</span> WOK
          </div>
          <p className="text-parchment/50 text-sm mt-1">
            Restaurant Sazón & Wok • Chiclayo, Perú
          </p>
        </div>
        <div className="flex items-center gap-8">
          <a
            href="https://www.facebook.com/share/18FfBxZyZM/"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 text-gold hover:text-parchment transition-colors"
          >
            <Facebook className="size-8" />
            <span className="text-lg font-bold">Sazón & Wok</span>
          </a>
          <a
            href="https://www.instagram.com/sazon.y.wok"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 text-gold hover:text-parchment transition-colors"
          >
            <Instagram className="size-8" />
            <span className="text-lg font-bold">sazon.y.wok</span>
          </a>
        </div>
      </div>
    </div>
  </footer>
);
