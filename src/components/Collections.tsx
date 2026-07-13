import tileImg from "../assets/img/collection-tiles.webp";
import mosaicImg from "../assets/img/gallery-8.jpg";
import markerImg from "../assets/img/gallery-4.jpg";
import Reveal from "./Reveal";

const collections = [
  {
    title: "Tile Collections",
    desc: "Our signature porcelain series, conceptualized for every pool, spa, and architectural vision.",
    img: tileImg,
    cta: "View Products",
  },
  {
    title: "Watermark Mosaics",
    desc: "Intricate glass and porcelain mosaics that bring depth, shimmer, and artistry to any water feature.",
    img: mosaicImg,
    cta: "View Products",
  },
  {
    title: "Depth Markers",
    desc: "Code-compliant, durable depth markers and lids engineered to match every Fujiwa collection.",
    img: markerImg,
    cta: "View Products",
  },
];

export default function Collections() {
  return (
    <section id="collections" className="bg-fujiwa-sand py-24">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <Reveal className="mx-auto max-w-2xl text-center">
          <span className="font-display text-sm font-bold uppercase tracking-[0.2em] text-fujiwa-blue">
            Outdoor &amp; Indoor Porcelain Tile
          </span>
          <h2 className="mt-3 font-display text-4xl font-extrabold text-fujiwa-ink sm:text-5xl">
            Explore Our Collections
          </h2>
          <p className="mt-4 text-lg text-fujiwa-ink/70">
            Each Fujiwa Tile Collection is conceptualized with you in mind &mdash;
            your individuality, creativity, and delicate taste.
          </p>
        </Reveal>

        <div className="mt-16 grid gap-8 md:grid-cols-3">
          {collections.map((c, i) => (
            <Reveal key={c.title} delay={i * 120}>
              <div className="group relative overflow-hidden rounded-3xl bg-fujiwa-ink shadow-xl transition-shadow duration-500 hover:shadow-2xl hover:shadow-fujiwa-blue/20">
                <div className="aspect-[4/5] w-full overflow-hidden">
                  <img
                    src={c.img}
                    alt={c.title}
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                </div>
                <div className="absolute inset-0 bg-gradient-to-t from-fujiwa-ink via-fujiwa-ink/40 to-transparent" />
                <div className="absolute inset-x-0 bottom-0 p-8">
                  <h3 className="font-display text-2xl font-bold text-white">{c.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-white/75">{c.desc}</p>
                  <a
                    href="#contact"
                    className="mt-5 inline-flex items-center gap-2 font-display text-sm font-bold text-white transition-all group-hover:gap-3"
                  >
                    {c.cta}
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                      <path d="M5 12h14M13 6l6 6-6 6" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  </a>
                </div>
              </div>
            </Reveal>
          ))}
        </div>

        <Reveal className="mt-14 flex flex-col items-center justify-center gap-4 sm:flex-row" delay={200}>
          <a
            href="https://www.fujiwatiles.com/wp-content/uploads/2026/05/FUJIWA-E-Catalog-2026-Edition.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-full bg-fujiwa-blue px-8 py-4 font-display text-sm font-bold text-white shadow-lg shadow-fujiwa-blue/25 transition-all hover:-translate-y-0.5 hover:bg-fujiwa-blue-dark"
          >
            Download Full Catalog
          </a>
        </Reveal>
      </div>
    </section>
  );
}
