export const Marquee = () => (
  <div className="bg-sauce py-4 overflow-hidden border-y-4 border-charcoal">
    <div className="flex gap-12 whitespace-nowrap animate-marquee w-max font-heading text-2xl md:text-3xl uppercase italic text-parchment">
      {Array.from({ length: 2 }).map((_, i) => (
        <div key={i} className="flex gap-12 items-center">
          <span>🔥 Restaurant Sazón & Wok</span>
          <span className="text-gold">●</span>
          <span>Delivery Chiclayo</span>
          <span className="text-gold">●</span>
          <span>Alitas Crocantes</span>
          <span className="text-gold">●</span>
          <span>Salsas Únicas</span>
          <span className="text-gold">●</span>
          <span>Desde S/ 15</span>
          <span className="text-gold">●</span>
        </div>
      ))}
    </div>
  </div>
);
