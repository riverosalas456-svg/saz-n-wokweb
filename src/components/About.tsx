import { Target, Eye } from "lucide-react";

export const About = () => (
  <section id="nosotros" className="py-20 md:py-28 bg-parchment">
    <div className="container">
      <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
        <div>
          <span className="text-sauce font-bold uppercase tracking-[0.3em] text-sm">Quiénes somos</span>
          <h2 className="font-heading text-5xl md:text-7xl text-charcoal tracking-tight mt-3 mb-6 leading-none">
            UN EMPRENDIMIENTO <span className="text-sauce">CHICLAYANO</span>
          </h2>
          <p className="text-lg text-charcoal/80 leading-relaxed mb-6">
            Somos <strong className="text-sauce">Sazón & Wok</strong>, creados para llevarte el mejor antojo de
            alitas directamente a casa. Trabajamos con recetas propias, salsas caseras y un enfoque claro:
          </p>
          <p className="font-heading text-2xl md:text-3xl text-charcoal leading-tight mb-8">
            Sabor potente <span className="text-sauce">+</span> entrega rápida{" "}
            <span className="text-sauce">+</span> experiencia que se repite.
          </p>

          <div className="grid sm:grid-cols-2 gap-4">
            <div className="bg-card border border-sauce/10 rounded-2xl p-6 shadow-card">
              <div className="size-10 rounded-xl bg-sauce flex items-center justify-center mb-3">
                <Target className="size-5 text-parchment" />
              </div>
              <h3 className="font-heading text-xl text-charcoal mb-2">MISIÓN</h3>
              <p className="text-sm text-charcoal/70 leading-relaxed">
                Llevar el antojo perfecto de alitas a todo Chiclayo, con calidad constante y servicio puntual.
              </p>
            </div>
            <div className="bg-card border border-sauce/10 rounded-2xl p-6 shadow-card">
              <div className="size-10 rounded-xl bg-gold flex items-center justify-center mb-3">
                <Eye className="size-5 text-charcoal" />
              </div>
              <h3 className="font-heading text-xl text-charcoal mb-2">VISIÓN</h3>
              <p className="text-sm text-charcoal/70 leading-relaxed">
                Convertirnos en la marca número uno de alitas por delivery en Chiclayo.
              </p>
            </div>
          </div>
        </div>

        <div className="relative">
          <div className="aspect-[4/5] rounded-3xl bg-gradient-sauce p-10 flex flex-col justify-between shadow-glow">
            <div>
              <div className="flex items-center gap-4 mb-6">
                <div className="size-20 bg-gold rounded-full flex items-center justify-center font-heading text-charcoal text-4xl shadow-glow">
                  S&W
                </div>
                <div className="font-heading text-7xl md:text-8xl text-gold leading-none">"</div>
              </div>
              <p className="text-2xl md:text-3xl text-parchment font-heading leading-tight tracking-tight">
                El antojo perfecto, hecho con sazón norteña y entregado con orgullo chiclayano.
              </p>
            </div>
            <div className="flex items-center gap-3">
              <div>
                <div className="font-heading text-parchment text-lg">Sazón & Wok</div>
                <div className="text-parchment/60 text-xs uppercase tracking-widest">Chiclayo, Perú</div>
              </div>
            </div>
          </div>
          <div className="absolute -top-4 -right-4 bg-gold text-charcoal px-5 py-3 rounded-2xl rotate-6 shadow-card font-heading text-xl">
            🔥 100% LOCAL
          </div>
        </div>
      </div>
    </div>
  </section>
);
