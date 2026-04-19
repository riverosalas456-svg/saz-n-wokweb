import acevichadasImg from "@/assets/wings-acevichadas.jpg";
import bbqImg from "@/assets/wings-bbq.jpg";
import bbqPicanteImg from "@/assets/wings-bbq-picante.jpg";
import maracuyaImg from "@/assets/wings-maracuya.jpg";
import olivoImg from "@/assets/wings-olivo.jpg";
import orientalesImg from "@/assets/wings-orientales.jpg";
import chaufaPolloImg from "@/assets/chaufa-pollo.jpg";
import chaufaCerdoImg from "@/assets/chaufa-cerdo.jpg";
import chaufaCarneImg from "@/assets/chaufa-carne.jpg";
import chaufaMixtoImg from "@/assets/chaufa-mixto.jpg";
import lomoSaltadoImg from "@/assets/lomo-saltado.jpg";
import polloSaltadoImg from "@/assets/pollo-saltado.jpg";
import tallarinCriolloImg from "@/assets/tallarin-criollo.jpg";
import milanesaPolloImg from "@/assets/milanesa-pollo.jpg";
import caldoGallinaImg from "@/assets/caldo-gallina.jpg";
import { Button } from "@/components/ui/button";
import { waLink, WhatsAppIcon } from "./WhatsApp";

type Item = {
  name: string;
  price?: string;
  desc: string;
  tag: string;
  tagColor: string;
  img?: string;
  msg: string;
};

type Category = {
  id: string;
  title: string;
  subtitle: string;
  items: Item[];
};

const buildMsg = (name: string) =>
  `Hola, quiero pedir ${name}:\n\nCantidad de porciones:\nDirección:\nForma de pago: (Efectivo / Yape / Plin)`;

const categories: Category[] = [
  {
    id: "alitas",
    title: "ALITAS",
    subtitle: "Crocantes 6–8 unidades por porción",
    items: [
      {
        name: "Alitas Acevichadas",
        price: "S/ 15",
        desc: "Crocantes alitas bañadas en una salsa acevichada cremosa con limón, ají y cebolla encurtida.",
        tag: "PERUANA",
        tagColor: "bg-sauce text-parchment",
        img: acevichadasImg,
        msg: buildMsg("Alitas Acevichadas (S/ 15)"),
      },
      {
        name: "Alitas BBQ",
        price: "S/ 15",
        desc: "Las clásicas con salsa BBQ dulce y ahumada con un toque de sésamo.",
        tag: "CLÁSICA",
        tagColor: "bg-gold text-charcoal",
        img: bbqImg,
        msg: buildMsg("Alitas BBQ (S/ 15)"),
      },
      {
        name: "Alitas BBQ Picantes",
        price: "S/ 15",
        desc: "Nuestra BBQ especial con un toque picante. Dulce + picante = combinación ganadora.",
        tag: "PICANTE",
        tagColor: "bg-charcoal text-gold",
        img: bbqPicanteImg,
        msg: buildMsg("Alitas BBQ Picantes (S/ 15)"),
      },
      {
        name: "Alitas Maracuyá",
        price: "S/ 15",
        desc: "Salsa agridulce de maracuyá con un toque especiado y fresco. Diferente, frutal y brutal.",
        tag: "FRUTAL",
        tagColor: "bg-secondary text-secondary-foreground",
        img: maracuyaImg,
        msg: buildMsg("Alitas Maracuyá (S/ 15)"),
      },
      {
        name: "Alitas al Olivo",
        price: "S/ 15",
        desc: "Cremosa salsa de aceitunas negras peruanas. Sabor único y elegante.",
        tag: "GOURMET",
        tagColor: "bg-charcoal text-parchment",
        img: olivoImg,
        msg: buildMsg("Alitas al Olivo (S/ 15)"),
      },
      {
        name: "Alitas Orientales",
        price: "S/ 15",
        desc: "Glaseado oriental con soya, jengibre y un toque de ajonjolí. Sabor wok auténtico.",
        tag: "WOK",
        tagColor: "bg-sauce text-parchment",
        img: orientalesImg,
        msg: buildMsg("Alitas Orientales (S/ 15)"),
      },
    ],
  },
  {
    id: "chaufas",
    title: "CHAUFAS",
    subtitle: "Directo del wok, humeante y lleno de sabor",
    items: [
      {
        name: "Chaufa de Pollo",
        desc: "Arroz chaufa salteado al wok con trozos jugosos de pollo, huevo y cebolla china.",
        tag: "POLLO",
        tagColor: "bg-gold text-charcoal",
        img: chaufaPolloImg,
        msg: buildMsg("Chaufa de Pollo"),
      },
      {
        name: "Chaufa de Cerdo",
        desc: "Arroz chaufa con cerdo marinado, salteado al wok con sabor ahumado.",
        tag: "CERDO",
        tagColor: "bg-sauce text-parchment",
        img: chaufaCerdoImg,
        msg: buildMsg("Chaufa de Cerdo"),
      },
      {
        name: "Chaufa de Carne",
        desc: "Arroz chaufa con carne de res en tiras, jugoso y bien sazonado al wok.",
        tag: "RES",
        tagColor: "bg-charcoal text-gold",
        img: chaufaCarneImg,
        msg: buildMsg("Chaufa de Carne"),
      },
      {
        name: "Chaufa Mixto",
        desc: "Lo mejor del wok: pollo, cerdo y carne combinados en un solo chaufa brutal.",
        tag: "MIXTO",
        tagColor: "bg-secondary text-secondary-foreground",
        img: chaufaMixtoImg,
        msg: buildMsg("Chaufa Mixto"),
      },
    ],
  },
  {
    id: "saltados",
    title: "SALTADOS & TALLARINES",
    subtitle: "Clásicos peruanos al wok",
    items: [
      {
        name: "Lomo Saltado",
        desc: "El clásico peruano: lomo de res salteado con cebolla, tomate, ají y papas fritas.",
        tag: "CLÁSICO",
        tagColor: "bg-sauce text-parchment",
        img: lomoSaltadoImg,
        msg: buildMsg("Lomo Saltado"),
      },
      {
        name: "Pollo Saltado",
        desc: "Pollo salteado al wok con verduras frescas y papas fritas. Sabor de casa.",
        tag: "POLLO",
        tagColor: "bg-gold text-charcoal",
        img: polloSaltadoImg,
        msg: buildMsg("Pollo Saltado"),
      },
      {
        name: "Tallarín Criollo",
        desc: "Tallarines salteados al wok con el toque criollo peruano que tanto te gusta.",
        tag: "CRIOLLO",
        tagColor: "bg-charcoal text-parchment",
        img: tallarinCriolloImg,
        msg: buildMsg("Tallarín Criollo"),
      },
    ],
  },
  {
    id: "otros",
    title: "OTROS PLATOS",
    subtitle: "Para todos los antojos",
    items: [
      {
        name: "Milanesa de Pollo",
        desc: "Filete de pollo apanado, dorado y crocante. Acompañado a tu gusto.",
        tag: "APANADO",
        tagColor: "bg-gold text-charcoal",
        img: milanesaPolloImg,
        msg: buildMsg("Milanesa de Pollo"),
      },
      {
        name: "Caldo de Gallina",
        desc: "Reconfortante caldo de gallina con presa generosa, fideos, papa y huevo.",
        tag: "CALDO",
        tagColor: "bg-sauce text-parchment",
        img: caldoGallinaImg,
        msg: buildMsg("Caldo de Gallina"),
      },
    ],
  },
];

const ItemCard = ({ it }: { it: Item }) => (
  <article className="group bg-parchment/5 p-2 rounded-3xl border border-parchment/10 hover:border-gold/50 transition-colors backdrop-blur-sm flex flex-col">
    {it.img ? (
      <div className="aspect-[16/10] rounded-[1.25rem] overflow-hidden mb-5 relative">
        <img
          src={it.img}
          alt={it.name}
          width={800}
          height={500}
          loading="lazy"
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
        />
        <span className={`absolute top-4 left-4 ${it.tagColor} text-[10px] font-extrabold px-3 py-1.5 rounded-full uppercase tracking-widest`}>
          {it.tag}
        </span>
      </div>
    ) : (
      <div className="aspect-[16/10] rounded-[1.25rem] overflow-hidden mb-5 relative bg-gradient-to-br from-charcoal via-sauce/30 to-charcoal flex items-center justify-center">
        <span className="font-heading text-6xl text-gold/20">🍽️</span>
        <span className={`absolute top-4 left-4 ${it.tagColor} text-[10px] font-extrabold px-3 py-1.5 rounded-full uppercase tracking-widest`}>
          {it.tag}
        </span>
      </div>
    )}
    <div className="px-4 sm:px-6 pb-6 flex flex-col flex-1">
      <div className="flex justify-between items-start gap-4 mb-3">
        <h3 className="font-heading text-2xl md:text-3xl text-parchment leading-tight">{it.name}</h3>
        {it.price && (
          <span className="font-heading text-2xl md:text-3xl text-gold tabular-nums shrink-0">{it.price}</span>
        )}
      </div>
      <p className="text-parchment/60 text-sm leading-relaxed mb-5 flex-1">{it.desc}</p>
      <Button asChild variant="whatsapp" className="w-full">
        <a href={waLink(it.msg)} target="_blank" rel="noopener noreferrer">
          <WhatsAppIcon className="size-5" />
          Pedir Ahora
        </a>
      </Button>
    </div>
  </article>
);

export const Menu = () => (
  <section id="menu" className="py-20 md:py-28 bg-charcoal text-parchment relative overflow-hidden">
    <div className="absolute top-0 right-0 size-[400px] bg-sauce/20 blur-[120px] rounded-full pointer-events-none" />
    <div className="absolute bottom-0 left-0 size-[400px] bg-gold/10 blur-[120px] rounded-full pointer-events-none" />

    <div className="container relative">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
        <div>
          <span className="text-gold font-bold uppercase tracking-[0.3em] text-sm">Nuestro menú</span>
          <h2 className="font-heading text-5xl md:text-7xl text-parchment tracking-tight mt-3 leading-none">
            ELIGE TU <span className="text-gold">SABOR</span>
          </h2>
          <p className="text-parchment/70 mt-4 max-w-xl">
            Alitas, chaufas, saltados y más. Todo preparado al momento con sabor casero.
          </p>
        </div>
        <div className="bg-sauce px-5 py-3 rounded-2xl rotate-2 self-start md:self-end shadow-card">
          <div className="font-heading text-3xl text-parchment leading-none">DESDE S/ 15</div>
          <div className="text-[10px] uppercase tracking-widest text-parchment/80 mt-1">Por porción</div>
        </div>
      </div>

      {categories.map((cat, idx) => (
        <div key={cat.id} className={idx > 0 ? "mt-16" : ""}>
          <div className="flex items-end justify-between gap-4 mb-8 border-b border-parchment/10 pb-4">
            <div>
              <h3 className="font-heading text-3xl md:text-5xl text-gold tracking-tight leading-none">
                {cat.title}
              </h3>
              <p className="text-parchment/60 text-sm mt-2">{cat.subtitle}</p>
            </div>
            <span className="text-parchment/30 font-heading text-2xl tabular-nums">
              0{idx + 1}
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8">
            {cat.items.map((it) => (
              <ItemCard key={it.name} it={it} />
            ))}
          </div>
        </div>
      ))}

      <div className="mt-12 text-center">
        <div className="inline-block bg-gold/10 border border-gold/30 text-gold px-6 py-3 rounded-full font-bold text-sm uppercase tracking-wider">
          👀 Próximamente: papas fritas y bebidas
        </div>
      </div>
    </div>
  </section>
);
