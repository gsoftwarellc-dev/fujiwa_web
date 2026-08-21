import { useEffect, useMemo, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import PageHero from "../components/PageHero";
import SiteFooter from "../components/SiteFooter";
import SiteHeader from "../components/SiteHeader";
import { catalogCategories, catalogProducts } from "../data/fujiwa-catalog";
import type { CatalogProduct } from "../data/fujiwa-catalog";

const CATALOG_PDF =
  "https://www.fujiwatiles.com/wp-content/uploads/2026/05/FUJIWA-E-Catalog-2026-Edition.pdf";

type SortKey = "featured" | "name" | "colors";

const sortLabels: Record<SortKey, string> = {
  featured: "Featured",
  name: "Name: A–Z",
  colors: "Most colorways",
};

export default function Products() {
  const [params] = useSearchParams();
  const [category, setCategory] = useState<string>("all");
  const [series, setSeries] = useState<string>("all");
  const [size, setSize] = useState<string>("all");
  const [query, setQuery] = useState("");
  const [sort, setSort] = useState<SortKey>("featured");
  const [active, setActive] = useState<CatalogProduct | null>(null);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  // Header dropdown deep links: /products?category=watermark-mosaics
  useEffect(() => {
    const requested = params.get("category");
    if (requested && catalogCategories.some((c) => c.slug === requested)) {
      setCategory(requested);
    } else if (!requested) {
      setCategory("all");
    }

    const requestedSeries = params.get("series");
    setSeries(
      requestedSeries && catalogProducts.some((p) => p.series === requestedSeries)
        ? requestedSeries
        : "all"
    );
  }, [params]);

  // Lock the page while the detail drawer is open.
  useEffect(() => {
    document.body.style.overflow = active ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [active]);

  useEffect(() => {
    if (!active) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setActive(null);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [active]);

  // Only offer sizes that exist inside the current category, so the filter can
  // never land on an empty result set.
  // Only tile collections carry a series, so the chip row hides for the other
  // categories rather than showing an empty filter.
  const seriesOptions = useMemo(() => {
    const pool =
      category === "all"
        ? catalogProducts
        : catalogProducts.filter((p) => p.categorySlug === category);
    return [...new Set(pool.map((p) => p.series).filter(Boolean))].sort();
  }, [category]);

  useEffect(() => {
    if (series !== "all" && !seriesOptions.includes(series)) setSeries("all");
  }, [seriesOptions, series]);

  const sizeOptions = useMemo(() => {
    const pool =
      category === "all"
        ? catalogProducts
        : catalogProducts.filter((p) => p.categorySlug === category);
    return [...new Set(pool.flatMap((p) => p.sizes))].sort();
  }, [category]);

  useEffect(() => {
    if (size !== "all" && !sizeOptions.includes(size)) setSize("all");
  }, [sizeOptions, size]);

  const results = useMemo(() => {
    const needle = query.trim().toLowerCase();

    const filtered = catalogProducts.filter((product) => {
      if (category !== "all" && product.categorySlug !== category) return false;
      if (series !== "all" && product.series !== series) return false;
      if (size !== "all" && !product.sizes.includes(size)) return false;
      if (!needle) return true;
      return (
        product.name.toLowerCase().includes(needle) ||
        product.description.toLowerCase().includes(needle) ||
        product.colors.some((color) => color.toLowerCase().includes(needle))
      );
    });

    if (sort === "name") {
      return [...filtered].sort((a, b) => a.name.localeCompare(b.name));
    }
    if (sort === "colors") {
      return [...filtered].sort((a, b) => b.colors.length - a.colors.length);
    }
    return filtered;
  }, [category, series, size, query, sort]);

  const resetFilters = () => {
    setCategory("all");
    setSeries("all");
    setSize("all");
    setQuery("");
    setSort("featured");
  };

  const filtersActive =
    category !== "all" || series !== "all" || size !== "all" || query.trim() !== "";

  return (
    <div className="min-h-screen bg-skyline font-body text-slate-900">
      <SiteHeader />

      <main>
        <PageHero
          eyebrow="Our Products"
          title="The full Fujiwa catalog"
          intro="Porcelain tile, watermark mosaics, and depth markers engineered for pools, spas, and outdoor living — browse every series we distribute, with colorways, sizes, and specifications."
          crumbs={[{ label: "Home", to: "/" }, { label: "Products" }]}
        >
          <div className="flex flex-wrap gap-3">
            <a
              href={CATALOG_PDF}
              target="_blank"
              rel="noreferrer"
              className="rounded-full bg-white px-6 py-3 text-sm font-bold text-brand transition-transform hover:-translate-y-0.5"
            >
              Download Tile Catalog
            </a>
            <Link
              to="/order"
              className="rounded-full bg-brand px-6 py-3 text-sm font-bold text-white shadow-[0_10px_25px_rgba(37,90,168,0.35)] transition-transform hover:-translate-y-0.5"
            >
              Request Free Samples
            </Link>
          </div>
        </PageHero>

        {/* Category overview cards, mirroring the live products page. */}
        <section className="bg-white py-12 sm:py-16">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="grid gap-5 md:grid-cols-3">
              {catalogCategories.map((cat) => {
                const preview = catalogProducts.find((p) => p.categorySlug === cat.slug);
                const selected = category === cat.slug;

                return (
                  <button
                    key={cat.slug}
                    type="button"
                    onClick={() => {
                      setCategory(selected ? "all" : cat.slug);
                      document.getElementById("catalog")?.scrollIntoView({ behavior: "smooth" });
                    }}
                    aria-pressed={selected}
                    className={`group overflow-hidden rounded-[1.4rem] text-left shadow-[0_12px_28px_rgba(37,90,168,0.12)] transition-transform duration-300 hover:-translate-y-1 ${
                      selected ? "ring-2 ring-brand" : ""
                    }`}
                  >
                    <div className="relative aspect-[16/10] overflow-hidden bg-slate-100">
                      {preview && (
                        <img
                          src={preview.image}
                          alt=""
                          aria-hidden="true"
                          loading="lazy"
                          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                        />
                      )}
                      <div className="absolute inset-0 bg-[linear-gradient(to_top,rgba(10,25,47,0.78)_0%,transparent_60%)]" />
                      <div className="absolute bottom-0 left-0 right-0 p-5 text-white">
                        <h2 className="text-2xl font-extrabold">{cat.name}</h2>
                        <p className="mt-1 text-sm text-white/80">{cat.count} series</p>
                      </div>
                    </div>
                    <div className="bg-white p-4 text-sm font-bold text-brand">
                      {selected ? "Showing this category ✓" : "View products →"}
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        </section>

        <section id="catalog" className="bg-skyline py-14 sm:py-16">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            {/* Filter bar */}
            <div className="rounded-[1.4rem] bg-white p-5 shadow-[0_12px_28px_rgba(37,90,168,0.1)]">
              <div className="grid gap-4 lg:grid-cols-[1.3fr_1fr_1fr_1fr_1fr] lg:items-end">
                <label className="block">
                  <span className="mb-1.5 block text-[12px] font-bold uppercase tracking-[0.18em] text-slate-500">
                    Search
                  </span>
                  <input
                    type="search"
                    value={query}
                    onChange={(event) => setQuery(event.target.value)}
                    placeholder="Series name, color, or finish…"
                    className="w-full rounded-full border border-slate-200 px-5 py-3 text-sm outline-none transition-colors focus:border-brand"
                  />
                </label>

                <label className="block">
                  <span className="mb-1.5 block text-[12px] font-bold uppercase tracking-[0.18em] text-slate-500">
                    Category
                  </span>
                  <select
                    value={category}
                    onChange={(event) => setCategory(event.target.value)}
                    className="w-full rounded-full border border-slate-200 bg-white px-5 py-3 text-sm outline-none transition-colors focus:border-brand"
                  >
                    <option value="all">All categories</option>
                    {catalogCategories.map((cat) => (
                      <option key={cat.slug} value={cat.slug}>
                        {cat.name}
                      </option>
                    ))}
                  </select>
                </label>

                <label className="block">
                  <span className="mb-1.5 block text-[12px] font-bold uppercase tracking-[0.18em] text-slate-500">
                    Tile Series
                  </span>
                  <select
                    value={series}
                    onChange={(event) => setSeries(event.target.value)}
                    disabled={seriesOptions.length === 0}
                    className="w-full rounded-full border border-slate-200 bg-white px-5 py-3 text-sm outline-none transition-colors focus:border-brand disabled:cursor-not-allowed disabled:opacity-50"
                  >
                    <option value="all">All series</option>
                    {seriesOptions.map((option) => (
                      <option key={option} value={option}>
                        {option}
                      </option>
                    ))}
                  </select>
                </label>

                <label className="block">
                  <span className="mb-1.5 block text-[12px] font-bold uppercase tracking-[0.18em] text-slate-500">
                    Size
                  </span>
                  <select
                    value={size}
                    onChange={(event) => setSize(event.target.value)}
                    className="w-full rounded-full border border-slate-200 bg-white px-5 py-3 text-sm outline-none transition-colors focus:border-brand"
                  >
                    <option value="all">All sizes</option>
                    {sizeOptions.map((option) => (
                      <option key={option} value={option}>
                        {option}
                      </option>
                    ))}
                  </select>
                </label>

                <label className="block">
                  <span className="mb-1.5 block text-[12px] font-bold uppercase tracking-[0.18em] text-slate-500">
                    Sort
                  </span>
                  <select
                    value={sort}
                    onChange={(event) => setSort(event.target.value as SortKey)}
                    className="w-full rounded-full border border-slate-200 bg-white px-5 py-3 text-sm outline-none transition-colors focus:border-brand"
                  >
                    {Object.entries(sortLabels).map(([value, label]) => (
                      <option key={value} value={value}>
                        {label}
                      </option>
                    ))}
                  </select>
                </label>
              </div>

              <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-slate-100 pt-4">
                <p className="text-sm text-slate-600">
                  Showing <span className="font-bold text-brand">{results.length}</span> of{" "}
                  {catalogProducts.length} series
                </p>
                {filtersActive && (
                  <button
                    type="button"
                    onClick={resetFilters}
                    className="text-sm font-bold text-brand underline-offset-4 hover:underline"
                  >
                    Clear filters
                  </button>
                )}
              </div>
            </div>

            {results.length === 0 ? (
              <div className="mt-10 rounded-[1.4rem] bg-white p-12 text-center shadow-[0_12px_28px_rgba(37,90,168,0.1)]">
                <p className="text-lg font-extrabold text-brand">No series match those filters</p>
                <p className="mt-2 text-sm text-slate-600">
                  Try a different size or clear the search to see the full catalog.
                </p>
                <button
                  type="button"
                  onClick={resetFilters}
                  className="mt-6 rounded-full bg-brand px-6 py-3 text-sm font-bold text-white transition-transform hover:-translate-y-0.5"
                >
                  Clear filters
                </button>
              </div>
            ) : (
              <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
                {results.map((product) => {
                  const categoryName = catalogCategories.find(
                    (c) => c.slug === product.categorySlug
                  )?.name;

                  return (
                    <button
                      key={product.id}
                      type="button"
                      onClick={() => setActive(product)}
                      className="group flex flex-col overflow-hidden rounded-[1.4rem] bg-white text-left shadow-[0_12px_28px_rgba(37,90,168,0.12)] transition-transform duration-300 hover:-translate-y-1"
                    >
                      <div className="relative overflow-hidden bg-slate-100">
                        <img
                          src={product.image}
                          alt={product.imageAlt}
                          loading="lazy"
                          className="aspect-[4/3] w-full object-cover transition-transform duration-500 group-hover:scale-105"
                        />
                        <span className="absolute left-3 top-3 rounded-full bg-brand/90 px-3 py-1 text-[10px] font-bold uppercase tracking-[0.16em] text-white">
                          {categoryName}
                        </span>
                        {product.series && (
                          <span className="absolute right-3 top-3 rounded-full bg-white/95 px-3 py-1 text-[10px] font-bold uppercase tracking-[0.16em] text-brand">
                            {product.series}
                          </span>
                        )}
                      </div>

                      <div className="flex flex-1 flex-col p-4">
                        <h3 className="text-lg font-extrabold text-brand">{product.name}</h3>

                        <div className="mt-2 flex flex-wrap gap-1.5">
                          {product.sizes.slice(0, 2).map((s) => (
                            <span
                              key={s}
                              className="rounded-full bg-skyline px-2.5 py-1 text-[11px] font-bold text-brand"
                            >
                              {s}
                            </span>
                          ))}
                          {product.colors.length > 0 && (
                            <span className="rounded-full bg-slate-100 px-2.5 py-1 text-[11px] font-bold text-slate-600">
                              {product.colors.length} colors
                            </span>
                          )}
                        </div>

                        {/* Individual colorway names, so the series contents are
                            visible without opening the detail drawer. */}
                        {product.colors.length > 0 && (
                          <ul className="mt-3 space-y-1">
                            {product.colors.slice(0, 4).map((color) => (
                              <li
                                key={color}
                                className="flex items-start gap-1.5 text-[12px] leading-5 text-slate-600"
                              >
                                <span
                                  aria-hidden="true"
                                  className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-brand/50"
                                />
                                {color}
                              </li>
                            ))}
                            {product.colors.length > 4 && (
                              <li className="pl-3 text-[12px] font-bold text-brand">
                                +{product.colors.length - 4} more
                              </li>
                            )}
                          </ul>
                        )}

                        <p className="mt-3 line-clamp-2 text-sm leading-6 text-slate-600">
                          {product.description}
                        </p>

                        <span className="mt-auto pt-4 text-sm font-bold text-brand">
                          View details →
                        </span>
                      </div>
                    </button>
                  );
                })}
              </div>
            )}
          </div>
        </section>

        {/* Detail drawer */}
        {active && (
          <div
            className="fixed inset-0 z-[60] flex items-end justify-center bg-slate-900/60 backdrop-blur-sm sm:items-center"
            role="dialog"
            aria-modal="true"
            aria-label={`${active.name} details`}
            onClick={() => setActive(null)}
          >
            <div
              className="max-h-[92vh] w-full max-w-4xl overflow-y-auto rounded-t-[1.6rem] bg-white shadow-2xl sm:rounded-[1.6rem]"
              onClick={(event) => event.stopPropagation()}
            >
              <div className="relative">
                <img
                  src={active.image}
                  alt={active.imageAlt}
                  className="aspect-[16/9] w-full object-cover sm:rounded-t-[1.6rem]"
                />
                <button
                  type="button"
                  onClick={() => setActive(null)}
                  aria-label="Close"
                  className="absolute right-4 top-4 flex h-10 w-10 items-center justify-center rounded-full bg-white/95 text-xl font-bold text-slate-700 shadow-lg transition-transform hover:scale-105"
                >
                  ×
                </button>
              </div>

              <div className="p-6 sm:p-8">
                <h2 className="text-3xl font-extrabold text-brand">{active.name}</h2>
                <p className="mt-3 text-sm leading-7 text-slate-600">{active.description}</p>

                <dl className="mt-6 grid gap-4 sm:grid-cols-3">
                  {[
                    { label: "Sizes", value: active.sizes },
                    { label: "Thickness (in)", value: active.thickness },
                    { label: "Class", value: active.productClass },
                  ]
                    .filter((row) => row.value.length > 0)
                    .map((row) => (
                      <div key={row.label} className="rounded-2xl bg-skyline p-4">
                        <dt className="text-[11px] font-bold uppercase tracking-[0.18em] text-slate-500">
                          {row.label}
                        </dt>
                        <dd className="mt-1 text-sm font-bold text-brand">{row.value.join(", ")}</dd>
                      </div>
                    ))}
                </dl>

                {active.colors.length > 0 && (
                  <div className="mt-6">
                    <h3 className="text-[11px] font-bold uppercase tracking-[0.18em] text-slate-500">
                      Colorways
                    </h3>
                    <div className="mt-3 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                      {active.colors.map((color, index) => (
                        <div
                          key={color}
                          className="flex items-center gap-3 rounded-2xl border border-slate-100 p-2"
                        >
                          <img
                            src={active.gallery[index] ?? active.image}
                            alt=""
                            aria-hidden="true"
                            loading="lazy"
                            className="h-12 w-12 shrink-0 rounded-xl object-cover"
                          />
                          <span className="text-sm font-bold text-slate-700">{color}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                <div className="mt-8 flex flex-wrap gap-3">
                  <Link
                    to={`/order?series=${encodeURIComponent(active.name)}`}
                    className="rounded-full bg-brand px-6 py-3 text-sm font-bold text-white shadow-[0_10px_25px_rgba(37,90,168,0.3)] transition-transform hover:-translate-y-0.5"
                  >
                    Request a sample
                  </Link>
                  <a
                    href={active.permalink}
                    target="_blank"
                    rel="noreferrer"
                    className="rounded-full border border-slate-200 px-6 py-3 text-sm font-bold text-slate-700 transition-colors hover:border-brand hover:text-brand"
                  >
                    View on fujiwatiles.com
                  </a>
                </div>
              </div>
            </div>
          </div>
        )}
      </main>

      <SiteFooter />
    </div>
  );
}
