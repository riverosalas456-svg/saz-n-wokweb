import { MapPin, Clock } from "lucide-react";
import { Button } from "@/components/ui/button";
import { waLink, WhatsAppIcon } from "./WhatsApp";

export const Contact = () => (
  <section id="contacto" className="py-20 md:py-28 bg-parchment">
    <div className="container">
      <div className="bg-charcoal rounded-[2rem] md:rounded-[3rem] p-8 md:p-16 relative overflow-hidden shadow-glow">
        <div className="absolute -top-20 -right-20 size-[400px] bg-sauce/30 blur-[100px] rounded-full pointer-events-none" />
        <div className="absolute -bottom-20 -left-20 size-[400px] bg-gold/20 blur-[100px] rounded-full pointer-events-none" />

        <div className="relative grid lg:grid-cols-2 gap-10 items-center">
          <div>
            <span className="text-gold font-bold uppercase tracking-[0.3em] text-sm">Contacto</span>
            <h2 className="font-heading text-5xl md:text-7xl text-parchment tracking-tight mt-3 mb-6 leading-none">
              ¿LISTO PARA EL <span className="text-gold">ANTOJO?</span>
            </h2>
            <p className="text-lg text-parchment/70 mb-8 leading-relaxed">
              Solo delivery en Chiclayo. No contamos con atención en salón. Estamos a un mensaje de distancia.
            </p>

            <div className="space-y-4">
              <Button asChild variant="whatsapp" size="xl" className="w-full">
                <a href={waLink()} target="_blank" rel="noopener noreferrer">
                  <WhatsAppIcon className="size-6" />
                  Pedir por WhatsApp
                </a>
              </Button>
            </div>
          </div>

          <div className="space-y-4">
            <div className="bg-gradient-fire p-1 rounded-3xl">
              <div className="bg-charcoal rounded-[1.4rem] p-8 text-center">
                <div className="font-heading text-5xl md:text-6xl text-gold mb-2">🔥</div>
                <div className="font-heading text-3xl md:text-4xl text-parchment leading-tight mb-4">
                  HAZ TU PEDIDO AHORA
                </div>
                <p className="text-parchment/70 text-sm mb-6">
                  Un click y empieza el antojo. Te respondemos al toque.
                </p>
                <Button asChild variant="whatsapp" size="xl" className="w-full">
                  <a href={waLink()} target="_blank" rel="noopener noreferrer">
                    <WhatsAppIcon className="size-6" />
                    Pedir por WhatsApp
                  </a>
                </Button>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div className="bg-parchment/5 border border-parchment/10 rounded-2xl p-4">
                <Clock className="size-5 text-gold mb-2" />
                <div className="text-xs uppercase tracking-widest text-parchment/60">Atención</div>
                <div className="font-heading text-lg text-parchment">11:00 AM – 12:00 PM</div>
              </div>
              <div className="bg-parchment/5 border border-parchment/10 rounded-2xl p-4">
                <MapPin className="size-5 text-gold mb-2" />
                <div className="text-xs uppercase tracking-widest text-parchment/60">Zona</div>
                <div className="font-heading text-lg text-parchment">Chiclayo</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
);
