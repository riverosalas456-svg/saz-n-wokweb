import { Button } from "@/components/ui/button";
import { waLink, WhatsAppIcon } from "./WhatsApp";

const steps = [
  { n: "01", title: "Elige tu sabor", text: "Revisa nuestro menú y escoge tus alitas favoritas." },
  { n: "02", title: "Click en WhatsApp", text: "Toca el botón “Pedir por WhatsApp” y se abrirá nuestro chat." },
  { n: "03", title: "Envía tu pedido", text: "Indica sabor, cantidad, dirección y forma de pago." },
  { n: "04", title: "¡A disfrutar! 🔥", text: "Recibe tus alitas calientes." },
];

const sampleMessage = `Hola, quiero hacer un pedido:

Sabor:
Cantidad de porciones:
Dirección:
Forma de pago: (Efectivo / Yape / Plin)`;

export const HowToOrder = () => (
  <section id="pedir" className="py-20 md:py-28 bg-parchment">
    <div className="container">
      <div className="text-center max-w-2xl mx-auto mb-14">
        <span className="text-sauce font-bold uppercase tracking-[0.3em] text-sm">Cómo Pedir</span>
        <h2 className="font-heading text-5xl md:text-7xl text-charcoal tracking-tight mt-3 leading-none">
          PIDE EN <span className="text-sauce">4 PASOS</span>
        </h2>
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6 mb-12">
        {steps.map((s, i) => (
          <div
            key={s.n}
            className="relative bg-card border border-sauce/10 rounded-3xl p-6 md:p-8 shadow-card hover:-translate-y-1 transition-transform"
          >
            <div className="absolute -top-4 -left-2 font-heading text-6xl md:text-7xl text-gold/40 leading-none">
              {s.n}
            </div>
            <div className="relative pt-6">
              <h3 className="font-heading text-xl md:text-2xl text-charcoal mb-2">{s.title}</h3>
              <p className="text-sm text-charcoal/70 leading-relaxed">{s.text}</p>
            </div>
            {i < steps.length - 1 && (
              <div className="hidden lg:block absolute top-1/2 -right-4 font-heading text-3xl text-sauce z-10">
                →
              </div>
            )}
          </div>
        ))}
      </div>

      {/* Mensaje listo */}
      <div className="max-w-3xl mx-auto bg-charcoal text-parchment rounded-3xl p-6 md:p-10 shadow-glow">
        <div className="flex items-center gap-2 mb-4">
          <span className="size-3 rounded-full bg-whatsapp animate-pulse" />
          <span className="text-xs uppercase tracking-widest text-parchment/60 font-bold">Mensaje listo para copiar</span>
        </div>
        <pre className="font-body text-base md:text-lg whitespace-pre-wrap text-parchment/90 leading-relaxed mb-6">
{sampleMessage}
        </pre>
        <Button asChild variant="whatsapp" size="xl" className="w-full sm:w-auto">
          <a href={waLink(sampleMessage)} target="_blank" rel="noopener noreferrer">
            <WhatsAppIcon className="size-6" />
            Enviar Mensaje por WhatsApp
          </a>
        </Button>
      </div>
    </div>
  </section>
);
