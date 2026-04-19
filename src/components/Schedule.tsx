import { Clock, MapPin, Bike, AlertCircle } from "lucide-react";

const schedule = [
  { day: "Horario de Atención", hours: "11 AM HASTA 12:PM" },
];

const zones = [];

export const Schedule = () => (
  <section id="horarios" className="py-20 md:py-28 bg-charcoal text-parchment relative overflow-hidden">
    <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 size-[600px] bg-sauce/10 blur-[140px] rounded-full pointer-events-none" />

    <div className="container relative">
      <div className="text-center max-w-2xl mx-auto mb-14">
        <span className="text-gold font-bold uppercase tracking-[0.3em] text-sm">Horarios y Delivery</span>
        <h2 className="font-heading text-5xl md:text-7xl text-parchment tracking-tight mt-3 leading-none">
          ABIERTOS PARA TU <span className="text-gold">ANTOJO</span>
        </h2>
      </div>

      <div className="grid md:grid-cols-2 gap-6 md:gap-8 max-w-5xl mx-auto">
        {/* Horarios */}
        <div className="bg-parchment/5 backdrop-blur-sm border border-parchment/10 rounded-3xl p-8">
          <div className="flex items-center gap-3 mb-6">
            <div className="size-12 rounded-xl bg-gold flex items-center justify-center">
              <Clock className="size-6 text-charcoal" />
            </div>
            <h3 className="font-heading text-3xl text-parchment">HORARIOS</h3>
          </div>
          <ul className="space-y-4">
            {schedule.map((s) => (
              <li key={s.day} className="flex justify-between items-center pb-3 border-b border-parchment/10 last:border-0">
                <span className="font-semibold text-parchment/90">{s.day}</span>
                <span className="font-heading text-gold text-lg tabular-nums">{s.hours}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Delivery */}
        <div className="bg-parchment/5 backdrop-blur-sm border border-parchment/10 rounded-3xl p-8">
          <div className="flex items-center gap-3 mb-6">
            <div className="size-12 rounded-xl bg-sauce flex items-center justify-center">
              <Bike className="size-6 text-parchment" />
            </div>
            <h3 className="font-heading text-3xl text-parchment">DELIVERY</h3>
          </div>
          <div className="space-y-5">
            <div className="grid grid-cols-2 gap-4 pt-2">
              <div>
                <div className="text-xs uppercase tracking-widest text-parchment/60 mb-1">Delivery</div>
                <div className="font-heading text-2xl text-parchment">Depende de la zona</div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Notas */}
      <div className="max-w-5xl mx-auto mt-8 bg-sauce/10 border border-sauce/30 rounded-3xl p-6 md:p-8">
        <div className="flex items-start gap-4">
          <AlertCircle className="size-6 text-gold shrink-0 mt-1" />
          <div>
            <h4 className="font-heading text-xl text-parchment mb-3">NOTAS IMPORTANTES</h4>
            <ul className="space-y-2 text-parchment/80 text-sm">
              <li>• Solo trabajamos por delivery (no atención en local).</li>
              <li>• Pedidos grandes deben hacerse con anticipación.</li>
              <li>• Reclamos dentro de los primeros 15 minutos tras la entrega.</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  </section>
);
