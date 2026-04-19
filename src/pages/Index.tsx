import { Navbar } from "@/components/Navbar";
import { Hero } from "@/components/Hero";
import { Marquee } from "@/components/Marquee";
import { Features } from "@/components/Features";
import { Menu } from "@/components/Menu";
import { About } from "@/components/About";
import { Schedule } from "@/components/Schedule";
import { HowToOrder } from "@/components/HowToOrder";
import { Reviews } from "@/components/Reviews";
import { Contact } from "@/components/Contact";
import { Footer } from "@/components/Footer";
import { FloatingWhatsApp } from "@/components/WhatsApp";
import { useEffect } from "react";

const Index = () => {
  useEffect(() => {
    document.title = "Sazón & Wok — Alitas con delivery en Chiclayo";
    const setMeta = (name: string, content: string) => {
      let el = document.querySelector(`meta[name="${name}"]`);
      if (!el) {
        el = document.createElement("meta");
        el.setAttribute("name", name);
        document.head.appendChild(el);
      }
      el.setAttribute("content", content);
    };
    setMeta(
      "description",
      "Alitas crocantes con salsas únicas (acevichada, BBQ, maracuyá) — delivery rápido en Chiclayo desde S/ 15. Pide por WhatsApp."
    );

    let canonical = document.querySelector('link[rel="canonical"]');
    if (!canonical) {
      canonical = document.createElement("link");
      canonical.setAttribute("rel", "canonical");
      document.head.appendChild(canonical);
    }
    canonical.setAttribute("href", window.location.origin + "/");

    // JSON-LD
    const ld = {
      "@context": "https://schema.org",
      "@type": "Restaurant",
      name: "Sazón & Wok",
      servesCuisine: "Alitas, Comida peruana",
      priceRange: "S/ 15 – S/ 30",
      address: { "@type": "PostalAddress", addressCountry: "PE" },
      openingHours: ["Mo-Su 11:00-12:00"],
    };
    let script = document.getElementById("ld-restaurant") as HTMLScriptElement | null;
    if (!script) {
      script = document.createElement("script");
      script.id = "ld-restaurant";
      script.type = "application/ld+json";
      document.head.appendChild(script);
    }
    script.text = JSON.stringify(ld);
  }, []);

  return (
    <main className="bg-parchment text-charcoal min-h-screen">
      <Navbar />
      <Hero />
      <Marquee />
      <Features />
      <Menu />
      <About />
      <Schedule />
      <HowToOrder />
      <Reviews />
      <Contact />
      <Footer />
      <FloatingWhatsApp />
    </main>
  );
};

export default Index;
