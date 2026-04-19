import heroImg from "@/assets/hero-wings.jpg";
import { Button } from "@/components/ui/button";
import { waLink, WhatsAppIcon } from "./WhatsApp";
import { Flame, Clock, MapPin } from "lucide-react";

export const Hero = () => (
  <section className="relative pt-28 md:pt-36 pb-16 md:pb-24 overflow-hidden">
    {/* decorative blobs */}
    <div className="absolute -top-32 -left-32 size-[500px] bg-gold/30 blur-[120px] rounded-full pointer-events-none" />
    <div className="absolute top-1/2 -right-40 size-[600px] bg-sauce/20 blur-[140px] rounded-full pointer-events-none" />

    <div className="container relative">
      <div className="flex flex-col lg:flex-row items-center gap-10 lg:gap-16">
        <div className="flex-1 text-center lg:text-left z-10">
          <div className="inline-flex items-center gap-2 bg-gold text-charcoal px-4 py-1.5 font-heading text-lg md:text-xl mb-6 -rotate-2 shadow-card">
            <Flame className="size-5" />
            EL SABOR DE CHICLAYO
          </div>
          <h1 className="font-heading text-5xl sm:text-6xl md:text-7xl lg:text-8xl xl:text-9xl leading-[0.9] text-sauce tracking-tighter text-balance mb-6">
            RESTAURANT <span className="text-charcoal">SAZÓN</span> &{" "}
            <span className="text-gold">WOK</span>
          </h1>

          <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start items-center">
            <Button asChild variant="whatsapp" size="xl">
              <a href={waLink()} target="_blank" rel="noopener noreferrer">
                <WhatsAppIcon className="size-6" />
                Pedir por WhatsApp
              </a>
            </Button>
            <Button asChild variant="outline" size="xl" className="border-2 border-charcoal text-charcoal hover:bg-charcoal hover:text-parchment rounded-2xl">
              <a href="#menu">Ver Menú</a>
            </Button>
          </div>

          <div className="mt-10 flex flex-wrap gap-6 justify-center lg:justify-start text-sm font-semibold text-charcoal/70">
            <div className="flex items-center gap-2">
              <Flame className="size-4 text-sauce" /> Desde S/ 15
            </div>
          </div>
        </div>

        <div className="flex-1 relative w-full max-w-lg lg:max-w-none">
          <div className="absolute -inset-8 bg-gold/30 rounded-[40%_60%_70%_30%/40%_50%_60%_50%] blur-2xl animate-pulse" />
          <div className="relative aspect-square w-full bg-sauce rounded-3xl overflow-hidden shadow-glow rotate-3 hover:rotate-0 transition-transform duration-700">
            <img
              src={heroImg}
              alt="Alitas crocantes con salsa BBQ glaseada"
              width={1024}
              height={1024}
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-charcoal/60 via-transparent to-transparent" />
          </div>
          <div className="absolute -top-4 -right-4 sm:-top-6 sm:-right-6 size-24 sm:size-32 bg-gold rounded-full flex items-center justify-center flex-col rotate-12 border-4 border-parchment shadow-card animate-float">
            <span className="font-heading text-2xl sm:text-4xl text-charcoal leading-none">100%</span>
            <span className="font-bold text-[10px] sm:text-xs uppercase tracking-tight">Artesanal</span>
          </div>
          <div className="absolute -bottom-4 -left-4 bg-charcoal text-parchment px-5 py-3 rounded-2xl shadow-card -rotate-3">
            <div className="font-heading text-3xl text-gold leading-none">S/ 15</div>
            <div className="text-[10px] uppercase tracking-widest">por porción</div>
          </div>
        </div>
      </div>
    </div>
  </section>
);
