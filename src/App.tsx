import { useState } from "react";
import SiteFooter, { SocialLinks } from "./components/SiteFooter";
import SiteHeader from "./components/SiteHeader";
import heroImage from "./assets/img/hero.webp";
import gallery1 from "./assets/img/gallery-1.jpg";
import gallery2 from "./assets/img/gallery-2.jpg";
import gallery3 from "./assets/img/gallery-3.jpg";
import gallery4 from "./assets/img/gallery-4.jpg";
import gallery5 from "./assets/img/gallery-5.webp";
import gallery6 from "./assets/img/gallery-6.jpg";
import gallery7 from "./assets/img/gallery-7.jpg";
import gallery8 from "./assets/img/gallery-8.jpg";
import { fujiwaCategories, fujiwaProducts } from "./data/fujiwa-products";


const partners = [
  "Outdoor Plus",
  "Global Pool Products",
  "PAL Lighting",
  "Aquabella",
  "Hayward",
  "Heritage Pool Supply Group",
  "Noble Tile Supply",
  "Galata Stone",
  "Pentair",
  "Artistry In Mosaics",
  "Jack's Magic",
  "AquaStar",
  "Lunada Bay Tile",
  "Sollos",
];

// Rendered twice so the -50% marquee shift loops seamlessly.
const partnerTrack = [...partners, ...partners];

const galleryImages = [
  gallery1,
  gallery2,
  gallery3,
  gallery4,
  gallery5,
  gallery6,
  gallery7,
  gallery8,
];

// Images and permalinks come straight from the live fujiwatiles.com store.
const featuredSeries = [
  {
    name: "DORIS Series",
    image: "https://www.fujiwatiles.com/wp-content/uploads/2026/06/Doris-814-French-Grey.png",
    permalink: "https://www.fujiwatiles.com/products/doris-series/",
  },
  {
    name: "EROS 100 Series",
    image: "https://www.fujiwatiles.com/wp-content/uploads/2024/02/eros-102.jpg",
    permalink: "https://www.fujiwatiles.com/products/eros-100-series/",
  },
  {
    name: "EROS 600 Series",
    image: "https://www.fujiwatiles.com/wp-content/uploads/2024/02/eros-602.jpg",
    permalink: "https://www.fujiwatiles.com/products/eros-600-series/",
  },
  {
    name: "FLORA Series",
    image: "https://www.fujiwatiles.com/wp-content/uploads/2025/01/flora-vera.png",
    permalink: "https://www.fujiwatiles.com/products/flora-series/",
  },
  {
    name: "HEX Series",
    image: "https://www.fujiwatiles.com/wp-content/uploads/2024/03/hex-10.jpg",
    permalink: "https://www.fujiwatiles.com/products/hex-series/",
  },
  {
    name: "JOYA 100 Series",
    image: "https://www.fujiwatiles.com/wp-content/uploads/2024/02/joya-101.jpg",
    permalink: "https://www.fujiwatiles.com/products/joya-100-series/",
  },
  {
    name: "JOYA 300 Series",
    image: "https://www.fujiwatiles.com/wp-content/uploads/2024/02/joya-301.jpg",
    permalink: "https://www.fujiwatiles.com/products/joya-300-series/",
  },
  {
    name: "JOYA 600 Series",
    image: "https://www.fujiwatiles.com/wp-content/uploads/2024/02/joya-601.jpg",
    permalink: "https://www.fujiwatiles.com/products/joya-600-series/",
  },
  {
    name: "KAWA Series",
    image: "https://www.fujiwatiles.com/wp-content/uploads/2024/02/kawa-52.jpg",
    permalink: "https://www.fujiwatiles.com/products/kawa-series/",
  },
  {
    name: "LOMBO Series",
    image: "https://www.fujiwatiles.com/wp-content/uploads/2024/02/lombo-830.jpg",
    permalink: "https://www.fujiwatiles.com/products/lombo-series/",
  },
  {
    name: "METRO Series",
    image: "https://www.fujiwatiles.com/wp-content/uploads/2026/04/METRO-362-scaled.jpg",
    permalink: "https://www.fujiwatiles.com/products/metro-series/",
  },
  {
    name: "NAMI 100 Series",
    image: "https://www.fujiwatiles.com/wp-content/uploads/2024/02/nami-152-fujiwatiles.webp",
    permalink: "https://www.fujiwatiles.com/products/nami-100-series/",
  },
  {
    name: "NAMI 600 Series",
    image: "https://www.fujiwatiles.com/wp-content/uploads/2024/05/nami-652.webp",
    permalink: "https://www.fujiwatiles.com/products/nami-600-series/",
  },
];

function App() {
  const [activeCategory, setActiveCategory] = useState<string>("all");

  const visibleCategories =
    activeCategory === "all"
      ? fujiwaCategories
      : fujiwaCategories.filter((category) => category.slug === activeCategory);

  const stripHtml = (value: string) => value.replace(/<[^>]*>/g, "").replace(/&amp;/g, "&").replace(/&#215;/g, "×");

  return (
    <div className="min-h-screen bg-skyline font-body text-slate-900">
      <SiteHeader />


      <main>
        <section id="top" className="relative overflow-hidden">
          <div className="absolute inset-0 overflow-hidden bg-slate-900">
            <img
              src={heroImage}
              alt="Luxury pool and outdoor living space"
              className="absolute inset-0 h-full w-full object-cover"
            />
            <iframe
              src="https://www.youtube.com/embed/Ixf3cp9Yb4k?autoplay=1&mute=1&loop=1&playlist=Ixf3cp9Yb4k&controls=0&showinfo=0&rel=0&modestbranding=1&playsinline=1&disablekb=1&iv_load_policy=3"
              title="Fujiwa background video"
              tabIndex={-1}
              aria-hidden="true"
              allow="autoplay; encrypted-media; picture-in-picture"
              allowFullScreen
              className="pointer-events-none absolute left-1/2 top-1/2 h-[56.25vw] min-h-full w-[177.78vh] min-w-full -translate-x-1/2 -translate-y-1/2 border-0"
            />
            <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(10,25,47,0.8)_0%,rgba(10,25,47,0.46)_40%,rgba(10,25,47,0.18)_100%)]" />
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(64,132,228,0.22),transparent_42%),radial-gradient(circle_at_bottom_right,rgba(21,100,171,0.18),transparent_36%)]" />
          </div>

          <div className="relative mx-auto flex min-h-[78vh] max-w-7xl items-center px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
            <div className="max-w-2xl text-white">
              <p className="mb-5 text-[12px] font-bold uppercase tracking-[0.32em] text-sky-200">
                Material Needs
              </p>
              <h1 className="max-w-xl text-5xl font-extrabold tracking-tight sm:text-6xl lg:text-[4.8rem] lg:leading-[0.94]">
                Pool Tile.
                <br />
                Hardscapes.
                <br />
                Outdoor Living.
              </h1>
              <p className="mt-6 max-w-xl text-sm leading-7 text-white/85 sm:text-base">
                Build a complete exterior experience with tile, pavers, pool finishes, and accessories selected
                from Fujiwa&apos;s existing product lines and styled into a residential showcase.
              </p>
              <div className="mt-8 flex flex-wrap gap-4">
                <a
                  href="#products"
                  className="rounded-full bg-brand px-6 py-3.5 text-sm font-bold text-white shadow-[0_10px_25px_rgba(37,90,168,0.3)] transition-transform hover:-translate-y-0.5"
                >
                  See Our Series
                </a>
                <a
                  href="#gallery"
                  className="rounded-full bg-white px-6 py-3.5 text-sm font-bold text-brand transition-transform hover:-translate-y-0.5"
                >
                  See Newest Tiles
                </a>
              </div>

            </div>
          </div>
        </section>

        <section id="partners" className="border-y border-slate-200 bg-white py-12 sm:py-14">
          <h2 className="mx-auto mb-9 max-w-7xl px-4 text-center text-3xl font-extrabold text-brand sm:px-6 sm:text-4xl lg:px-8">
            Our Trusted Partners
          </h2>

          <div className="relative overflow-hidden">
            <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-16 bg-gradient-to-r from-white to-transparent sm:w-32" />
            <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-16 bg-gradient-to-l from-white to-transparent sm:w-32" />

            <div className="flex w-max animate-marquee items-center gap-12 sm:gap-16">
              {partnerTrack.map((name, index) => (
                <span
                  key={`${name}-${index}`}
                  aria-hidden={index >= partners.length}
                  className="shrink-0 text-xl font-extrabold tracking-tight whitespace-nowrap text-slate-400 transition-colors hover:text-brand sm:text-2xl"
                >
                  {name}
                </span>
              ))}
            </div>
          </div>
        </section>

        <section id="products" className="bg-skyline py-16 sm:py-20">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="mx-auto max-w-3xl text-center">
              <p className="text-[12px] font-bold uppercase tracking-[0.28em] text-brand">Shop By Category</p>
              <h2 className="mt-2 text-3xl font-extrabold text-brand sm:text-4xl">Browse the Fujiwa catalog</h2>
            </div>

            <div className="mt-9 flex flex-wrap items-center justify-center gap-3">
              <button
                type="button"
                onClick={() => setActiveCategory("all")}
                className={`rounded-full px-5 py-2.5 text-[13px] font-bold transition-colors ${
                  activeCategory === "all"
                    ? "bg-brand text-white"
                    : "border border-slate-200 bg-white text-slate-700 hover:border-brand hover:text-brand"
                }`}
              >
                All Products
              </button>
              {fujiwaCategories.map((category) => (
                <button
                  key={category.slug}
                  type="button"
                  onClick={() => setActiveCategory(category.slug)}
                  className={`rounded-full px-5 py-2.5 text-[13px] font-bold transition-colors ${
                    activeCategory === category.slug
                      ? "bg-brand text-white"
                      : "border border-slate-200 bg-white text-slate-700 hover:border-brand hover:text-brand"
                  }`}
                >
                  {category.name}
                  <span className="ml-2 opacity-60">{category.count}</span>
                </button>
              ))}
            </div>

            <div className="mt-10 space-y-14">
              {visibleCategories.map((category) => {
                const items = fujiwaProducts.filter((p) => p.categorySlug === category.slug);

                return (
                  <div key={category.slug}>
                    <div className="flex flex-wrap items-end justify-between gap-4 border-b border-slate-200 pb-4">
                      <div>
                        <h3 className="text-2xl font-extrabold text-brand sm:text-3xl">{category.name}</h3>
                        <p className="mt-1 text-sm text-slate-600">
                          {category.count} products in this category
                        </p>
                      </div>
                      <a
                        href={category.permalink}
                        target="_blank"
                        rel="noreferrer"
                        className="rounded-full border border-slate-200 bg-white px-5 py-2.5 text-[13px] font-bold text-slate-700 transition-colors hover:border-brand hover:text-brand"
                      >
                        View all {category.name} →
                      </a>
                    </div>

                    <div className="mt-6 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
                      {items.map((product) => (
                        <a
                          key={product.id}
                          href={product.permalink}
                          target="_blank"
                          rel="noreferrer"
                          className="group overflow-hidden rounded-[1.4rem] bg-white shadow-[0_12px_28px_rgba(37,90,168,0.12)] transition-transform duration-300 hover:-translate-y-1"
                        >
                          <div className="relative">
                            <img
                              src={product.image}
                              alt={product.imageAlt || product.name}
                              loading="lazy"
                              className="aspect-[4/3] w-full object-cover transition-transform duration-500 group-hover:scale-105"
                            />
                            <span className="absolute left-3 top-3 rounded-full bg-brand/90 px-3 py-1 text-[10px] font-bold uppercase tracking-[0.16em] text-white">
                              {category.name}
                            </span>
                          </div>
                          <div className="p-4">
                            <h4 className="text-lg font-extrabold text-brand">{product.name}</h4>
                            <p className="mt-2 text-sm leading-6 text-slate-600">
                              {stripHtml(product.description).slice(0, 120)}
                            </p>
                            <div className="mt-4 text-sm font-bold text-brand">View product</div>
                          </div>
                        </a>
                      ))}
                    </div>
                  </div>
                );
              })}
            </div>

            <div className="mt-12 text-center">
              <a
                href="https://www.fujiwatiles.com/products/"
                target="_blank"
                rel="noreferrer"
                className="inline-flex rounded-full bg-brand px-7 py-3.5 text-sm font-bold text-white shadow-[0_10px_25px_rgba(37,90,168,0.3)] transition-transform hover:-translate-y-0.5"
              >
                Shop the full catalog at fujiwatiles.com
              </a>
            </div>
          </div>
        </section>

        <section id="featured" className="bg-white py-16 sm:py-20">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col gap-4 text-center">
              <p className="text-[12px] font-bold uppercase tracking-[0.28em] text-brand">Featured Products</p>
              <h2 className="text-3xl font-extrabold text-brand sm:text-4xl">Pulled from Fujiwa&apos;s live homepage</h2>
            </div>
            <div className="mt-10 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
              {featuredSeries.map((series) => (
                <a
                  key={series.name}
                  href={series.permalink}
                  target="_blank"
                  rel="noreferrer"
                  className="group overflow-hidden rounded-[1.4rem] bg-skyline shadow-[0_12px_28px_rgba(37,90,168,0.12)] transition-transform duration-300 hover:-translate-y-1"
                >
                  <img
                    src={series.image}
                    alt={series.name}
                    loading="lazy"
                    className="aspect-[4/3] w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="p-4">
                    <h3 className="text-lg font-extrabold text-brand">{series.name}</h3>
                    <div className="mt-3 text-sm font-bold text-brand">View series</div>
                  </div>
                </a>
              ))}
            </div>
          </div>
        </section>

        <section id="inspiration" className="bg-brand py-16 text-white sm:py-20">
          <div className="mx-auto grid max-w-7xl gap-8 px-4 sm:px-6 lg:grid-cols-[1.05fr_0.95fr] lg:px-8">
            <div className="grid gap-5 md:grid-cols-2 md:items-stretch">
              <div className="flex h-full flex-col">
                <h2 className="text-3xl font-extrabold sm:text-4xl">Stay Inspired.</h2>
                <p className="mt-4 max-w-md text-sm leading-7 text-[rgba(255,255,255,0.78)]">
                  Browse curated moodboards or build your own around Fujiwa&apos;s tile collections, mosaics, and pool finishes.
                </p>
                <a
                  href="#gallery"
                  className="mt-auto inline-flex w-fit rounded-full bg-white px-5 py-3 text-sm font-bold text-brand transition-transform hover:-translate-y-0.5"
                >
                  Read Our Articles
                </a>
              </div>

              <div className="flex h-full flex-col">
                <h2 className="text-3xl font-extrabold sm:text-4xl">Explore Moodboards</h2>
                <p className="mt-4 max-w-md text-sm leading-7 text-[rgba(255,255,255,0.78)]">
                  Keep the palette cohesive while mixing finishes for modern pools, waterlines, and outdoor living spaces.
                </p>
                <a
                  href="#gallery"
                  className="mt-auto inline-flex w-fit rounded-full bg-white px-5 py-3 text-sm font-bold text-brand transition-transform hover:-translate-y-0.5"
                >
                  Explore Moodboards
                </a>
              </div>
            </div>

            <div className="relative min-h-[260px]">
              <div className="absolute left-0 top-8 h-52 w-72 overflow-hidden rounded-[1.4rem] border border-[rgba(255,255,255,0.15)] shadow-[0_16px_36px_rgba(0,0,0,0.2)]">
                <img src={gallery6} alt="Outdoor inspiration" className="h-full w-full object-cover" />
              </div>
              <div className="absolute right-0 bottom-3 h-52 w-72 overflow-hidden rounded-[1.4rem] border border-[rgba(255,255,255,0.15)] shadow-[0_16px_36px_rgba(0,0,0,0.2)]">
                <img src={gallery1} alt="Poolside inspiration" className="h-full w-full object-cover" />
              </div>
            </div>
          </div>
        </section>

        <section id="gallery" className="bg-skyline py-16 sm:py-20">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="mx-auto max-w-3xl text-center">
              <h2 className="text-3xl font-extrabold text-brand sm:text-4xl">Gallery</h2>
              <p className="mt-4 text-sm leading-7 text-black sm:text-base">
                Finished pools, spas, and outdoor spaces built with Fujiwa porcelain — see how the tile looks in
                daylight, underwater, and at the waterline before you specify it.
              </p>
            </div>

            <div className="mt-10 grid gap-4 md:grid-cols-12">
              {galleryImages.map((image, index) => {
                const spans = [
                  "md:col-span-4",
                  "md:col-span-5",
                  "md:col-span-3",
                  "md:col-span-5",
                  "md:col-span-4",
                  "md:col-span-3",
                  "md:col-span-7",
                  "md:col-span-5",
                ];

                return (
                  <img
                    key={image}
                    src={image}
                    alt={`Gallery ${index + 1}`}
                    className={`h-52 w-full rounded-[1.2rem] object-cover md:h-56 ${spans[index]}`}
                  />
                );
              })}
            </div>

            <div className="mt-10 text-center">
              <a href="#cta" className="inline-flex rounded-full bg-brand px-6 py-3 text-sm font-bold text-white">
                View Gallery
              </a>
            </div>
          </div>
        </section>

        <section id="cta" className="relative overflow-hidden">
          <div className="absolute inset-0">
            <img src={heroImage} alt="Outdoor living" className="h-full w-full object-cover" />
            <div className="absolute inset-0 bg-[rgba(15,23,42,0.55)]" />
          </div>
          <div className="relative mx-auto max-w-5xl px-4 py-20 text-center text-white sm:px-6 sm:py-24 lg:px-8">
            <p className="text-sm font-semibold uppercase tracking-[0.28em] text-sky-200">Get Free Samples!</p>
            <h2 className="mt-4 text-4xl font-extrabold sm:text-5xl">Ready To Try It Out At No Cost?</h2>
            <p className="mx-auto mt-5 max-w-2xl text-sm leading-7 text-white/80 sm:text-base">
              Reach out and we can shape the product story around your space, from pool tile and pavers to finishes and accessories.
            </p>
            <a
              href="#top"
              className="mt-8 inline-flex rounded-full bg-brand px-6 py-3.5 text-sm font-bold text-white shadow-[0_10px_25px_rgba(37,90,168,0.35)] transition-transform hover:-translate-y-0.5"
            >
              Request A Free Sample
            </a>

            <div className="mt-10 flex flex-col items-center gap-4">
              <p className="text-[12px] font-bold uppercase tracking-[0.28em] text-sky-200">Follow Us</p>
              <SocialLinks />
            </div>
          </div>
        </section>
      </main>

      <SiteFooter />
    </div>
  );
}

export default App;
