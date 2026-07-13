import viganImg from "../assets/img/p-vigan.png";
import floraImg from "../assets/img/p-flora.png";
import nami600Img from "../assets/img/p-nami600.webp";
import omegaImg from "../assets/img/p-omega.webp";
import tokyo600Img from "../assets/img/p-tokyo600.webp";
import vintaImg from "../assets/img/p-vinta.webp";
import sora700Img from "../assets/img/p-sora700.webp";
import nami100Img from "../assets/img/p-nami100.webp";
import Reveal from "./Reveal";

const products = [
  { name: "Vigan Series", img: viganImg },
  { name: "Flora Series", img: floraImg },
  { name: "Nami 600 Series", img: nami600Img },
  { name: "Omega Series", img: omegaImg },
  { name: "Tokyo 600 Series", img: tokyo600Img },
  { name: "Vinta Series", img: vintaImg },
  { name: "Sora 700 Series", img: sora700Img },
  { name: "Nami 100 Series", img: nami100Img },
];

export default function FeaturedProducts() {
  return (
    <section className="bg-white py-24">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <Reveal className="flex flex-wrap items-end justify-between gap-6">
          <div>
            <span className="font-display text-sm font-bold uppercase tracking-[0.2em] text-fujiwa-blue">
              Best Sellers
            </span>
            <h2 className="mt-3 font-display text-4xl font-extrabold text-fujiwa-ink sm:text-5xl">
              Featured Products
            </h2>
          </div>
          <a
            href="#contact"
            className="group font-display text-sm font-bold text-fujiwa-blue hover:text-fujiwa-blue-dark"
          >
            View All Products{" "}
            <span className="inline-block transition-transform group-hover:translate-x-1">&rarr;</span>
          </a>
        </Reveal>

        <div className="mt-14 grid grid-cols-2 gap-5 sm:grid-cols-3 lg:grid-cols-4">
          {products.map((p, i) => (
            <Reveal key={p.name} delay={(i % 4) * 90}>
              <div className="group overflow-hidden rounded-2xl border border-fujiwa-sand bg-fujiwa-sand/40 transition-all duration-300 hover:-translate-y-1 hover:border-fujiwa-blue-light/40 hover:shadow-xl hover:shadow-fujiwa-blue/10">
                <div className="aspect-square overflow-hidden bg-white">
                  <img
                    src={p.img}
                    alt={p.name}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
                <div className="p-4">
                  <h3 className="font-display text-sm font-bold text-fujiwa-ink">{p.name}</h3>
                  <p className="mt-1 text-xs font-semibold uppercase tracking-wide text-fujiwa-blue">
                    Request Pricing
                  </p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
