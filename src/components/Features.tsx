import { Flame, Rocket, Drumstick, Users } from "lucide-react";

const features = [
  {
    icon: Flame,
    title: "Salsas Únicas",
    text: "Acevichada, maracuyá y BBQ picante. Sabores que no encuentras en otro lado.",
  },
  {
    icon: Rocket,
    title: "Delivery Rápido",
    text: "Entrega directa a tu puerta.",
  },
  {
    icon: Drumstick,
    title: "Porciones Generosas",
    text: "6 a 8 alitas crocantes por porción, desde solo S/ 15.",
  },
  {
    icon: Users,
    title: "Para Compartir",
    text: "Perfectas para tus noches, partidos y reuniones con amigos y familia.",
  },
];

export const Features = () => (
  <section className="py-20 md:py-28 bg-parchment">
    <div className="container">
      <div className="max-w-2xl mx-auto text-center mb-14">
        <span className="text-sauce font-bold uppercase tracking-[0.3em] text-sm">¿Por qué elegirnos?</span>
        <h2 className="font-heading text-4xl md:text-6xl text-charcoal tracking-tight mt-3">
          ALITAS QUE <span className="text-sauce">ENGANCHAN</span>
        </h2>
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
        {features.map(({ icon: Icon, title, text }) => (
          <div
            key={title}
            className="group bg-card p-6 md:p-8 rounded-3xl border border-sauce/10 shadow-card hover:-translate-y-1 hover:border-sauce/30 transition-all"
          >
            <div className="size-14 rounded-2xl bg-gradient-fire flex items-center justify-center mb-5 group-hover:rotate-12 transition-transform">
              <Icon className="size-7 text-parchment" strokeWidth={2.5} />
            </div>
            <h3 className="font-heading text-2xl text-charcoal mb-2 tracking-tight">{title}</h3>
            <p className="text-sm md:text-base text-charcoal/70 leading-relaxed">{text}</p>
          </div>
        ))}
      </div>
    </div>
  </section>
);
