import { MessageCircle } from "lucide-react";

export const Reviews = () => (
  <section className="py-20 md:py-28 bg-charcoal text-parchment relative overflow-hidden">
    <div className="absolute inset-0 bg-gradient-sauce opacity-50 pointer-events-none" />
    <div className="container relative text-center">
      <span className="text-gold font-bold uppercase tracking-[0.3em] text-sm">Reseñas</span>
      <h2 className="font-heading text-5xl md:text-7xl text-parchment tracking-tight mt-3 mb-6 leading-none">
        LOS FANS HABLAN <span className="text-gold">PRONTO</span>
      </h2>

      <div className="max-w-2xl mx-auto">
        <div className="size-20 rounded-full bg-gold/20 border-2 border-gold/40 flex items-center justify-center mx-auto mb-6">
          <MessageCircle className="size-10 text-gold" />
        </div>
        <p className="text-xl md:text-2xl text-parchment/80 leading-relaxed">
          Pronto verás aquí las opiniones de los verdaderos fans de las alitas en Chiclayo. 🔥
        </p>
        <p className="text-sm text-parchment/50 mt-4 uppercase tracking-widest">
          ¿Ya pediste? Cuéntanos por WhatsApp
        </p>
      </div>
    </div>
  </section>
);
