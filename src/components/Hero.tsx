import { useEffect, useState } from "react";
import HERO_IMG from "../assets/img/gallery-6.jpg";
import { useTypewriter } from "../hooks/useTypewriter";

const HEADLINE = ["Crafted Tile.", "Timeless Water Design."];

export default function Hero() {
  const [loaded, setLoaded] = useState(false);
  const { lines, done } = useTypewriter(HEADLINE, { speed: 45, startDelay: 400, lineDelay: 200 });

  useEffect(() => {
    const t = requestAnimationFrame(() => setLoaded(true));
    return () => cancelAnimationFrame(t);
  }, []);

  return (
    <section id="top" className="relative flex min-h-screen items-center overflow-hidden bg-fujiwa-ink pt-24">
      <div className="absolute inset-0">
        <img
          src={HERO_IMG}
          alt="Fujiwa porcelain pool tile installation"
          className="h-full w-full scale-105 animate-[scale-in_2.4s_cubic-bezier(0.16,1,0.3,1)_forwards] object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-fujiwa-ink from-5% via-fujiwa-ink/35 via-45% to-transparent to-80%" />
        <div className="absolute inset-0 bg-gradient-to-t from-fujiwa-ink/40 via-transparent to-transparent" />
      </div>

      <div className="relative mx-auto grid w-full max-w-7xl gap-10 px-6 py-20 lg:px-10">
        <div className="max-w-2xl">
          <span
            className={`inline-flex items-center gap-2 rounded-full bg-white/10 px-4 py-1.5 font-display text-xs font-semibold uppercase tracking-[0.2em] text-white backdrop-blur-sm transition-all duration-700 ${
              loaded ? "translate-y-0 opacity-100" : "translate-y-4 opacity-0"
            }`}
          >
            Est. 1984 &middot; Leading U.S. Tile Importer
          </span>

          <h1
            className={`mt-6 min-h-[2.2em] font-display text-4xl font-extrabold leading-[1.1] text-white transition-opacity duration-700 sm:text-6xl sm:leading-[1.05] lg:text-7xl ${
              loaded ? "opacity-100" : "opacity-0"
            }`}
          >
            {lines[0]}
            {lines[0] && !lines[1] && <span className="animate-pulse text-fujiwa-red">|</span>}
            <span className="block min-h-[1.1em] text-white">
              {lines[1]}
              {lines[1] && !done && <span className="animate-pulse">|</span>}
            </span>
          </h1>

          <p
            className={`mt-6 max-w-xl text-lg leading-relaxed text-white transition-all duration-700 ${
              loaded ? "translate-y-0 opacity-100" : "translate-y-6 opacity-0"
            }`}
            style={{ transitionDelay: "240ms" }}
          >
            Fujiwa Tiles is the leading importer and national wholesale distributor
            of high-quality porcelain tile for swimming pool, spa, and indoor/outdoor
            construction &mdash; trusted by builders, contractors, architects, and
            designers for over 40 years.
          </p>

          <div
            className={`mt-8 flex flex-wrap items-center gap-3 transition-all duration-700 sm:mt-9 sm:gap-4 ${
              loaded ? "translate-y-0 opacity-100" : "translate-y-6 opacity-0"
            }`}
            style={{ transitionDelay: "360ms" }}
          >
            <a
              href="#collections"
              className="rounded-full bg-fujiwa-red px-6 py-3.5 font-display text-sm font-bold text-white shadow-lg shadow-fujiwa-red/30 transition-all hover:-translate-y-0.5 hover:shadow-xl hover:shadow-fujiwa-red/40 sm:px-8 sm:py-4"
            >
              View Tile Collections
            </a>
            <a
              href="#contact"
              className="rounded-full border-2 border-white/40 px-6 py-3.5 font-display text-sm font-bold text-white backdrop-blur-sm transition-all hover:border-white hover:bg-white/10 sm:px-8 sm:py-4"
            >
              Get More Information
            </a>
          </div>

          <div
            className={`mt-10 flex flex-wrap gap-x-8 gap-y-4 border-t border-white/15 pt-7 transition-all duration-700 sm:mt-14 sm:gap-x-10 sm:pt-8 ${
              loaded ? "translate-y-0 opacity-100" : "translate-y-6 opacity-0"
            }`}
            style={{ transitionDelay: "480ms" }}
          >
            {[
              ["40+", "Years of Experience"],
              ["3", "U.S. Office Locations"],
              ["100%", "Porcelain, Glazed & Frost-Proof"],
            ].map(([stat, label]) => (
              <div key={label}>
                <div className="font-display text-2xl font-extrabold text-white sm:text-3xl">{stat}</div>
                <div className="text-xs text-white/60 sm:text-sm">{label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <a
        href="#collections"
        aria-label="Scroll down"
        className="absolute bottom-8 left-1/2 hidden -translate-x-1/2 animate-bounce sm:block"
      >
        <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2">
          <path d="M12 5v14M5 12l7 7 7-7" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </a>
    </section>
  );
}
