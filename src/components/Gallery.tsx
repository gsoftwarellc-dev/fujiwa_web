import { useState } from "react";
import g1 from "../assets/img/gallery-1.jpg";
import g2 from "../assets/img/gallery-2.jpg";
import g3 from "../assets/img/gallery-3.jpg";
import g4 from "../assets/img/gallery-4.jpg";
import g5 from "../assets/img/gallery-5.webp";
import g6 from "../assets/img/gallery-6.jpg";
import g7 from "../assets/img/gallery-7.jpg";
import g8 from "../assets/img/gallery-8.jpg";
import Reveal from "./Reveal";
import Lightbox from "./Lightbox";

const images = [g1, g2, g3, g4, g5, g6, g7, g8];

export default function Gallery() {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  return (
    <section id="gallery" className="bg-fujiwa-sand py-24">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <Reveal className="mx-auto max-w-2xl text-center">
          <span className="font-display text-sm font-bold uppercase tracking-[0.2em] text-fujiwa-blue">
            Real Installations
          </span>
          <h2 className="mt-3 font-display text-4xl font-extrabold text-fujiwa-ink sm:text-5xl">
            Project Gallery
          </h2>
          <p className="mt-4 text-lg text-fujiwa-ink/70">
            A look at Fujiwa tile brought to life in pools, spas, and outdoor
            living spaces across the country.
          </p>
        </Reveal>

        <div className="mt-14 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
          {images.map((src, i) => (
            <Reveal
              key={src}
              delay={(i % 4) * 90}
              className={i === 0 ? "col-span-2 row-span-2" : ""}
            >
              <button
                type="button"
                onClick={() => setActiveIndex(i)}
                aria-label="View enlarged image"
                className="group relative block h-full w-full cursor-zoom-in overflow-hidden rounded-2xl shadow-md"
              >
                <img
                  src={src}
                  alt="Fujiwa tile installation"
                  className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-fujiwa-ink/60 via-transparent to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
                <svg
                  className="absolute bottom-3 right-3 h-6 w-6 text-white opacity-0 transition-all duration-300 group-hover:opacity-100"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                >
                  <path
                    d="M4 8V5a1 1 0 011-1h3M20 8V5a1 1 0 00-1-1h-3M4 16v3a1 1 0 001 1h3M20 16v3a1 1 0 01-1 1h-3"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </button>
            </Reveal>
          ))}
        </div>
      </div>

      {activeIndex !== null && (
        <Lightbox
          images={images}
          index={activeIndex}
          onClose={() => setActiveIndex(null)}
          onNavigate={setActiveIndex}
        />
      )}
    </section>
  );
}
