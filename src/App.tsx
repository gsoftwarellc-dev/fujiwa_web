import { useEffect, useState } from "react";
import logo from "./assets/fujiwa-logo.png";
import heroImage from "./assets/img/hero.webp";
import categoryMosaics from "./assets/img/collection-mosaics.jpg";
import categoryTiles from "./assets/img/collection-tiles.webp";
import gallery1 from "./assets/img/gallery-1.jpg";
import gallery2 from "./assets/img/gallery-2.jpg";
import gallery3 from "./assets/img/gallery-3.jpg";
import gallery4 from "./assets/img/gallery-4.jpg";
import gallery5 from "./assets/img/gallery-5.webp";
import gallery6 from "./assets/img/gallery-6.jpg";
import gallery7 from "./assets/img/gallery-7.jpg";
import gallery8 from "./assets/img/gallery-8.jpg";
import pFlora from "./assets/img/p-flora.png";
import pNami100 from "./assets/img/p-nami100.webp";
import pNami600 from "./assets/img/p-nami600.webp";
import pOmega from "./assets/img/p-omega.webp";
import pSora700 from "./assets/img/p-sora700.webp";
import pTokyo600 from "./assets/img/p-tokyo600.webp";
import pVigan from "./assets/img/p-vigan.png";
import pVinta from "./assets/img/p-vinta.webp";
import { fujiwaProducts } from "./data/fujiwa-products";

const navLinks = [
  { label: "Tiles", href: "#categories" },
  { label: "Mosaics", href: "#featured" },
  { label: "Markers", href: "#featured" },
  { label: "Lids", href: "#featured" },
  { label: "Catalog", href: "#featured" },
  { label: "Gallery", href: "#gallery" },
  { label: "Inspiration", href: "#gallery" },
];

const categories = [
  { title: "Glass Mosaics", image: categoryMosaics, blurb: "Vibrant texture for waterlines, spas, and accent walls." },
  { title: "Porcelain Tile", image: pTokyo600, blurb: "Clean field tile for pools, patios, and modern outdoor spaces." },
  { title: "Porcelain Mosaics", image: pVinta, blurb: "Small-format designs with deep color and dimensional detail." },
  { title: "Porcelain Pavers", image: categoryTiles, blurb: "Durable large-format surfaces for terraces and decks." },
  { title: "Stone Mosaics", image: pFlora, blurb: "Natural-looking finishes with timeless, earthy character." },
  { title: "Pavers and Coping", image: pSora700, blurb: "Edge details and deck transitions for a complete build." },
  { title: "Pool Finishes", image: pOmega, blurb: "Dark, dramatic surfacing for signature resort-style pools." },
  { title: "Setting Materials", image: pNami100, blurb: "Grouts and install products that keep the system performing." },
];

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

const featuredSeries = [
  { name: "Vigan Series", image: pVigan, detail: "Featured on the live site as a front-page product family." },
  { name: "FLORA Series", image: pFlora, detail: "A decorative, high-contrast series from the official homepage." },
  { name: "NAMI 600 Series", image: pNami600, detail: "One of Fujiwa&apos;s main series, shown directly on the site." },
  { name: "OMEGA Series", image: pOmega, detail: "A compact, pool-focused series from the official product list." },
  { name: "TOKYO 600 Series", image: pTokyo600, detail: "A core product family visible on the main site." },
  { name: "VINTA Series", image: pVinta, detail: "Part of the official featured products lineup." },
  { name: "SORA 700 Series", image: pSora700, detail: "A live-site featured series with a deeper blue palette." },
  { name: "NAMI 100 Series", image: pNami100, detail: "A second NAMI family from the official product list." },
];

function App() {
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  const stripHtml = (value: string) => value.replace(/<[^>]*>/g, "").replace(/&amp;/g, "&").replace(/&#215;/g, "×");

  return (
    <div className="min-h-screen bg-skyline font-body text-slate-900">
      <header className="fixed left-0 top-0 z-50 w-full border-b border-white/10 bg-white/95 backdrop-blur-md">
        <div className="bg-brand text-white">
          <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-2 text-[11px] font-semibold uppercase tracking-[0.22em] sm:px-6 lg:px-8">
            <div className="flex flex-wrap items-center gap-x-5 gap-y-1">
              <span>info@fujiwausa.com</span>
              <span>833-985-2555</span>
            </div>
            <form className="hidden items-center gap-2 md:flex" onSubmit={(event) => event.preventDefault()}>
              <input
                type="search"
                placeholder="Search..."
                className="h-8 w-48 rounded-sm border border-white/30 bg-white/10 px-3 text-xs text-white placeholder:text-white/70 outline-none"
              />
              <button className="h-8 rounded-sm border border-white/40 bg-white px-3 text-xs font-bold uppercase tracking-[0.16em] text-brand">
                Search
              </button>
            </form>
          </div>
        </div>

        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8">
          <a href="#top" className="flex items-center gap-3">
            <img src={logo} alt="Fujiwa" className="h-14 w-auto sm:h-16" />
          </a>

          <nav className="hidden items-center gap-7 lg:flex">
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                className="text-[15px] font-semibold text-slate-700 transition-colors hover:text-brand"
              >
                {link.label}
              </a>
            ))}
          </nav>

          <button
            type="button"
            className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-slate-200 text-slate-700 lg:hidden"
            aria-expanded={menuOpen}
            aria-label="Toggle menu"
            onClick={() => setMenuOpen((value) => !value)}
          >
            <span className="flex flex-col gap-1.5">
              <span className={`h-0.5 w-5 bg-current transition ${menuOpen ? "translate-y-2 rotate-45" : ""}`} />
              <span className={`h-0.5 w-5 bg-current transition ${menuOpen ? "opacity-0" : ""}`} />
              <span className={`h-0.5 w-5 bg-current transition ${menuOpen ? "-translate-y-2 -rotate-45" : ""}`} />
            </span>
          </button>
        </div>

        <div
          className={`border-t border-slate-200 bg-[rgba(255,255,255,0.98)] lg:hidden ${
            menuOpen ? "max-h-[32rem] opacity-100" : "pointer-events-none max-h-0 opacity-0"
          } overflow-hidden transition-all duration-300`}
        >
          <div className="flex flex-col gap-1 px-4 py-4 sm:px-6">
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                onClick={() => setMenuOpen(false)}
                className="rounded-md px-3 py-3 text-base font-semibold text-slate-800 hover:bg-slate-100"
              >
                {link.label}
              </a>
            ))}
          </div>
        </div>
      </header>

      <main className="pt-[118px] sm:pt-[118px]">
        <section id="top" className="relative overflow-hidden">
          <div className="absolute inset-0">
            <img src={heroImage} alt="Luxury pool and outdoor living space" className="h-full w-full object-cover" />
            <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(10,25,47,0.8)_0%,rgba(10,25,47,0.46)_40%,rgba(10,25,47,0.18)_100%)]" />
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(64,132,228,0.22),transparent_42%),radial-gradient(circle_at_bottom_right,rgba(21,100,171,0.18),transparent_36%)]" />
          </div>

          <div className="relative mx-auto grid min-h-[calc(100vh-118px)] max-w-7xl items-center gap-10 px-4 py-12 sm:px-6 lg:grid-cols-[1.1fr_0.9fr] lg:px-8 lg:py-16">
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
                  href="#categories"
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

            <div className="relative flex justify-center lg:justify-end">
              <div className="relative w-full max-w-[520px] rounded-[1.75rem] border border-[rgba(255,255,255,0.18)] bg-[rgba(255,255,255,0.12)] p-3 shadow-2xl shadow-black/25 backdrop-blur-md">
                <div className="rounded-[1.35rem] bg-[rgba(15,23,42,0.2)] p-3">
                  <div className="overflow-hidden rounded-[1.05rem] border border-white/10 bg-slate-900/20">
                    <div className="relative aspect-[4/3]">
                      <iframe
                        src="https://www.youtube.com/embed/Ixf3cp9Yb4k?rel=0&modestbranding=1&playsinline=1"
                        title="Fujiwa preview video"
                        className="h-full w-full"
                        loading="lazy"
                        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                        allowFullScreen
                      />
                      <div className="absolute left-4 top-4 rounded-full bg-brand px-3 py-1 text-[11px] font-bold uppercase tracking-[0.22em] text-white">
                        Video Preview
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section id="categories" className="bg-skyline py-16 sm:py-20">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="mx-auto max-w-3xl text-center">
              <h2 className="text-3xl font-extrabold text-brand sm:text-4xl">Product Categories</h2>
              <p className="mt-4 text-sm leading-7 text-slate-600 sm:text-base">
                Pulling the live Fujiwa brand direction into the homepage with the core product families from the official site.
              </p>
            </div>

            <div className="mt-10 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
              {categories.map((item) => (
                <article
                  key={item.title}
                  className="overflow-hidden rounded-[1.5rem] bg-card p-3 text-white shadow-[0_16px_36px_rgba(36,83,157,0.18)] transition-transform duration-300 hover:-translate-y-1"
                >
                  <div className="overflow-hidden rounded-[1.1rem] bg-white">
                    <img src={item.image} alt={item.title} className="aspect-[4/3] w-full object-cover" />
                  </div>
                  <div className="px-1 py-4">
                    <h3 className="text-xl font-extrabold uppercase tracking-[0.02em]">{item.title}</h3>
                    <p className="mt-2 text-sm leading-6 text-[rgba(255,255,255,0.8)]">{item.blurb}</p>
                  </div>
                </article>
              ))}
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
                <article key={series.name} className="overflow-hidden rounded-[1.4rem] bg-skyline shadow-[0_12px_28px_rgba(37,90,168,0.12)]">
                  <img src={series.image} alt={series.name} className="aspect-[4/3] w-full object-cover" />
                  <div className="p-4">
                    <h3 className="text-lg font-extrabold text-brand">{series.name}</h3>
                    <p className="mt-2 text-sm leading-6 text-slate-600">
                      {series.detail}
                    </p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="products" className="bg-skyline py-16 sm:py-20">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="mx-auto max-w-3xl text-center">
              <p className="text-[12px] font-bold uppercase tracking-[0.28em] text-brand">WooCommerce Products</p>
              <h2 className="mt-2 text-3xl font-extrabold text-brand sm:text-4xl">Live collection feed from fujiwatiles.com</h2>
              <p className="mt-4 text-sm leading-7 text-slate-600 sm:text-base">
                These cards are fetched directly from the public WooCommerce store API, so updates on the main site can appear here without manual copying.
              </p>
            </div>

            <div className="mt-10 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
              {fujiwaProducts.map((product) => (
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
                      className="aspect-[4/3] w-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                  </div>
                  <div className="p-4">
                    <h3 className="text-lg font-extrabold text-brand">{product.name}</h3>
                    <p className="mt-2 text-sm leading-6 text-slate-600">{stripHtml(product.description).slice(0, 120)}</p>
                    <div className="mt-4 text-sm font-bold text-brand">View product</div>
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
              <p className="mt-4 text-sm leading-7 text-slate-600 sm:text-base">
                Real-world pool and outdoor living moments to carry the homepage in a more lifestyle-driven direction.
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
          </div>
        </section>
      </main>

      <footer className="bg-brand text-white">
        <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
          <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-5">
            <div className="max-w-sm text-sm leading-7 text-white">
              Fujiwa Tiles is the leading importer and national wholesale distributor of high quality porcelain tiles for swimming pool, spa, and indoor/outdoor construction and renovations.
            </div>

            <div>
              <h3 className="text-xl font-extrabold">About Us</h3>
              <ul className="mt-4 space-y-2 text-sm text-white">
                <li>Established in 1984</li>
                <li>Distinctive porcelain designs</li>
                <li>Pool, spa, indoor, outdoor</li>
                <li>National wholesale distributor</li>
              </ul>
            </div>

            <div>
              <h3 className="text-xl font-extrabold">Technical Info</h3>
              <ul className="mt-4 space-y-2 text-sm text-white">
                <li>Porcelain glazed</li>
                <li>Weather-resistant</li>
                <li>Frost proof</li>
                <li>Acid and stain resistant</li>
              </ul>
            </div>

            <div>
              <h3 className="text-xl font-extrabold">Installations</h3>
              <ul className="mt-4 space-y-2 text-sm text-white">
                <li>1804 N. Lemon St., Anaheim, CA 92801</li>
                <li>7732 Burnet Ave, Van Nuys, CA 91405</li>
                <li>2634 Andjon Dr, Dallas, TX 75220</li>
                <li>View the tile catalog</li>
              </ul>
            </div>

            <div>
              <h3 className="text-xl font-extrabold">Contact Info</h3>
              <ul className="mt-4 space-y-2 text-sm text-white">
                <li>Anaheim: (714) 738-6011</li>
                <li>Dallas: (972) 481-1988</li>
                <li>Van Nuys: (818) 994-2439</li>
                <li>info@fujiwatiles.com</li>
                <li>dallas@fujiwatiles.com</li>
                <li>pts@fujiwatiles.com</li>
              </ul>
            </div>
          </div>

          <div className="mt-12 border-t border-[rgba(255,255,255,0.18)] pt-5 text-center text-sm text-white">
            Copyright © 2026. All Rights Reserved.
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;
