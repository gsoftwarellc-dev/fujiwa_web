import { useEffect, useMemo, useState } from "react";
import type { FormEvent } from "react";
import { Link, useSearchParams } from "react-router-dom";
import PageHero from "../components/PageHero";
import SiteFooter from "../components/SiteFooter";
import SiteHeader from "../components/SiteHeader";
import { branches } from "../data/locations";
import { catalogCategories, catalogProducts } from "../data/fujiwa-catalog";

// Fujiwa sells wholesale through builders and dealers, so this page requests
// free samples rather than taking payment.
const MAX_SAMPLES = 6;

const projectTypes = [
  "Swimming pool",
  "Spa / water feature",
  "Waterline tile",
  "Deck / hardscape",
  "Renovation",
  "Other",
];

const roles = ["Pool builder", "Contractor", "Architect / designer", "Dealer / distributor", "Homeowner"];

export default function Order() {
  const [params] = useSearchParams();
  const [selected, setSelected] = useState<string[]>([]);
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("all");
  const [submitted, setSubmitted] = useState(false);
  const [limitHit, setLimitHit] = useState(false);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  // Deep link from a product card: /order?series=METRO%20Series
  useEffect(() => {
    const series = params.get("series");
    if (series && catalogProducts.some((p) => p.name === series)) {
      setSelected((current) => (current.includes(series) ? current : [...current, series]));
    }
  }, [params]);

  const results = useMemo(() => {
    const needle = query.trim().toLowerCase();
    return catalogProducts.filter((product) => {
      if (category !== "all" && product.categorySlug !== category) return false;
      if (!needle) return true;
      return product.name.toLowerCase().includes(needle);
    });
  }, [query, category]);

  const toggle = (name: string) => {
    setSelected((current) => {
      if (current.includes(name)) {
        setLimitHit(false);
        return current.filter((item) => item !== name);
      }
      if (current.length >= MAX_SAMPLES) {
        setLimitHit(true);
        return current;
      }
      setLimitHit(false);
      return [...current, name];
    });
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setSubmitted(true);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const fieldClass =
    "w-full rounded-2xl border border-slate-200 px-4 py-3 text-sm outline-none transition-colors focus:border-brand";
  const labelClass = "mb-1.5 block text-[12px] font-bold uppercase tracking-[0.18em] text-slate-500";

  if (submitted) {
    return (
      <div className="min-h-screen bg-skyline font-body text-slate-900">
        <SiteHeader />
        <main>
          <PageHero
            eyebrow="Order Samples"
            title="Your sample request is in"
            intro="Thanks — our team will confirm availability and ship your samples. Most requests are answered within one business day."
            crumbs={[{ label: "Home", to: "/" }, { label: "Order Samples" }]}
          />

          <section className="bg-white py-14 sm:py-16">
            <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
              <div className="rounded-[1.4rem] bg-skyline p-8 text-center sm:p-10">
                <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-brand text-2xl text-white">
                  ✓
                </div>
                <h2 className="mt-5 text-2xl font-extrabold text-brand">Request received</h2>

                {selected.length > 0 && (
                  <>
                    <p className="mt-4 text-sm font-bold uppercase tracking-[0.18em] text-slate-500">
                      Samples requested
                    </p>
                    <div className="mt-3 flex flex-wrap justify-center gap-2">
                      {selected.map((name) => (
                        <span
                          key={name}
                          className="rounded-full bg-white px-4 py-2 text-[13px] font-bold text-brand shadow-sm"
                        >
                          {name}
                        </span>
                      ))}
                    </div>
                  </>
                )}

                <p className="mx-auto mt-6 max-w-lg text-sm leading-7 text-slate-600">
                  Need it sooner? Call the branch closest to your project and reference your series list.
                </p>
                <div className="mt-5 flex flex-wrap justify-center gap-2">
                  {branches.map((branch) => (
                    <a
                      key={branch.city}
                      href={`tel:${branch.tel}`}
                      className="rounded-full bg-white px-5 py-2.5 text-[13px] font-bold text-brand shadow-sm transition-transform hover:-translate-y-0.5"
                    >
                      {branch.city}: {branch.phone}
                    </a>
                  ))}
                </div>

                <div className="mt-8 flex flex-wrap justify-center gap-3">
                  <Link
                    to="/products"
                    className="rounded-full bg-brand px-6 py-3 text-sm font-bold text-white transition-transform hover:-translate-y-0.5"
                  >
                    Back to catalog
                  </Link>
                  <button
                    type="button"
                    onClick={() => {
                      setSubmitted(false);
                      setSelected([]);
                    }}
                    className="rounded-full border border-slate-200 bg-white px-6 py-3 text-sm font-bold text-slate-700 transition-colors hover:border-brand hover:text-brand"
                  >
                    Start a new request
                  </button>
                </div>
              </div>
            </div>
          </section>
        </main>
        <SiteFooter />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-skyline font-body text-slate-900">
      <SiteHeader />

      <main>
        <PageHero
          eyebrow="Order Samples"
          title="Request free samples"
          intro="See the glaze, the finish, and the color in your own light before you specify. Choose up to six series and we will ship samples at no cost."
          crumbs={[{ label: "Home", to: "/" }, { label: "Order Samples" }]}
        />

        <section className="bg-white py-14 sm:py-16">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="grid gap-8 lg:grid-cols-[1.35fr_1fr] lg:items-start">
              {/* Step 1 — pick series */}
              <div>
                <div className="flex flex-wrap items-center gap-3">
                  <span className="flex h-9 w-9 items-center justify-center rounded-full bg-brand text-sm font-extrabold text-white">
                    1
                  </span>
                  <h2 className="text-2xl font-extrabold text-brand">Choose your series</h2>
                  <span className="rounded-full bg-skyline px-3 py-1 text-[12px] font-bold text-brand">
                    {selected.length} / {MAX_SAMPLES} selected
                  </span>
                </div>

                <div className="mt-5 flex flex-wrap gap-3">
                  <input
                    type="search"
                    value={query}
                    onChange={(event) => setQuery(event.target.value)}
                    placeholder="Search series…"
                    className="min-w-[12rem] flex-1 rounded-full border border-slate-200 px-5 py-2.5 text-sm outline-none transition-colors focus:border-brand"
                  />
                  <select
                    value={category}
                    onChange={(event) => setCategory(event.target.value)}
                    className="rounded-full border border-slate-200 bg-white px-5 py-2.5 text-sm outline-none transition-colors focus:border-brand"
                  >
                    <option value="all">All categories</option>
                    {catalogCategories.map((cat) => (
                      <option key={cat.slug} value={cat.slug}>
                        {cat.name}
                      </option>
                    ))}
                  </select>
                </div>

                {limitHit && (
                  <p className="mt-4 rounded-2xl bg-amber-50 px-4 py-3 text-sm font-bold text-amber-700">
                    You can request up to {MAX_SAMPLES} samples at a time. Remove one to add another.
                  </p>
                )}

                <div className="mt-5 grid max-h-[32rem] gap-3 overflow-y-auto rounded-[1.4rem] bg-skyline p-4 sm:grid-cols-2 xl:grid-cols-3">
                  {results.map((product) => {
                    const isSelected = selected.includes(product.name);

                    return (
                      <button
                        key={product.id}
                        type="button"
                        onClick={() => toggle(product.name)}
                        aria-pressed={isSelected}
                        className={`group overflow-hidden rounded-[1.1rem] bg-white text-left shadow-sm transition-transform hover:-translate-y-0.5 ${
                          isSelected ? "ring-2 ring-brand" : ""
                        }`}
                      >
                        <div className="relative">
                          <img
                            src={product.image}
                            alt={product.imageAlt}
                            loading="lazy"
                            className="aspect-[4/3] w-full object-cover"
                          />
                          {isSelected && (
                            <span className="absolute right-2 top-2 flex h-7 w-7 items-center justify-center rounded-full bg-brand text-sm font-bold text-white">
                              ✓
                            </span>
                          )}
                        </div>
                        <div className="p-3">
                          <p className="text-sm font-extrabold text-brand">{product.name}</p>
                          {product.sizes.length > 0 && (
                            <p className="mt-0.5 text-[12px] text-slate-500">{product.sizes[0]}</p>
                          )}
                        </div>
                      </button>
                    );
                  })}

                  {results.length === 0 && (
                    <p className="col-span-full py-10 text-center text-sm text-slate-600">
                      No series match that search.
                    </p>
                  )}
                </div>
              </div>

              {/* Step 2 — details */}
              <div className="lg:sticky lg:top-28">
                <div className="flex items-center gap-3">
                  <span className="flex h-9 w-9 items-center justify-center rounded-full bg-brand text-sm font-extrabold text-white">
                    2
                  </span>
                  <h2 className="text-2xl font-extrabold text-brand">Your details</h2>
                </div>

                <form
                  onSubmit={handleSubmit}
                  className="mt-5 rounded-[1.4rem] bg-skyline p-6 shadow-[0_12px_28px_rgba(37,90,168,0.1)]"
                >
                  <div className="rounded-2xl bg-white p-4">
                    <p className="text-[12px] font-bold uppercase tracking-[0.18em] text-slate-500">
                      Your selections
                    </p>
                    {selected.length === 0 ? (
                      <p className="mt-2 text-sm text-slate-500">
                        Nothing selected yet — pick a series from the catalog.
                      </p>
                    ) : (
                      <div className="mt-2.5 flex flex-wrap gap-2">
                        {selected.map((name) => (
                          <button
                            key={name}
                            type="button"
                            onClick={() => toggle(name)}
                            className="group flex items-center gap-2 rounded-full bg-brand px-3.5 py-1.5 text-[12px] font-bold text-white"
                          >
                            {name}
                            <span aria-hidden="true" className="opacity-70 group-hover:opacity-100">
                              ×
                            </span>
                            <span className="sr-only">Remove {name}</span>
                          </button>
                        ))}
                      </div>
                    )}
                  </div>

                  <div className="mt-5 grid gap-4 sm:grid-cols-2">
                    <label className="block">
                      <span className={labelClass}>Full name *</span>
                      <input required name="name" className={fieldClass} />
                    </label>
                    <label className="block">
                      <span className={labelClass}>Company</span>
                      <input name="company" className={fieldClass} />
                    </label>
                    <label className="block">
                      <span className={labelClass}>Email *</span>
                      <input required type="email" name="email" className={fieldClass} />
                    </label>
                    <label className="block">
                      <span className={labelClass}>Phone *</span>
                      <input required type="tel" name="phone" className={fieldClass} />
                    </label>
                  </div>

                  <label className="mt-4 block">
                    <span className={labelClass}>I am a *</span>
                    <select required name="role" defaultValue="" className={fieldClass}>
                      <option value="" disabled>
                        Select one
                      </option>
                      {roles.map((role) => (
                        <option key={role}>{role}</option>
                      ))}
                    </select>
                  </label>

                  <label className="mt-4 block">
                    <span className={labelClass}>Project type *</span>
                    <select required name="project" defaultValue="" className={fieldClass}>
                      <option value="" disabled>
                        Select one
                      </option>
                      {projectTypes.map((type) => (
                        <option key={type}>{type}</option>
                      ))}
                    </select>
                  </label>

                  <label className="mt-4 block">
                    <span className={labelClass}>Shipping address *</span>
                    <textarea
                      required
                      name="address"
                      rows={3}
                      placeholder="Street, city, state, ZIP"
                      className={fieldClass}
                    />
                  </label>

                  <label className="mt-4 block">
                    <span className={labelClass}>Notes</span>
                    <textarea
                      name="notes"
                      rows={3}
                      placeholder="Timeline, square footage, or anything else we should know"
                      className={fieldClass}
                    />
                  </label>

                  <button
                    type="submit"
                    disabled={selected.length === 0}
                    className="mt-6 w-full rounded-full bg-brand px-6 py-3.5 text-sm font-bold text-white shadow-[0_10px_25px_rgba(37,90,168,0.3)] transition-transform hover:-translate-y-0.5 disabled:cursor-not-allowed disabled:opacity-50 disabled:hover:translate-y-0"
                  >
                    {selected.length === 0
                      ? "Select at least one series"
                      : `Request ${selected.length} sample${selected.length > 1 ? "s" : ""}`}
                  </button>

                  <p className="mt-3 text-center text-[13px] text-slate-500">
                    Samples ship free. Wholesale pricing is quoted through your builder or dealer.
                  </p>
                </form>
              </div>
            </div>
          </div>
        </section>

        {/* How it works */}
        <section className="bg-skyline py-14 sm:py-16">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="mx-auto max-w-3xl text-center">
              <p className="text-[12px] font-bold uppercase tracking-[0.28em] text-brand">How It Works</p>
              <h2 className="mt-2 text-3xl font-extrabold text-brand sm:text-4xl">
                From sample to poolside
              </h2>
            </div>

            <div className="mt-10 grid gap-5 md:grid-cols-3">
              {[
                { step: "01", title: "Choose your series", body: "Pick up to six from the full catalog of tiles, mosaics, and depth markers." },
                { step: "02", title: "We ship them free", body: "Samples go out from the branch nearest you — Anaheim, Van Nuys, or Dallas." },
                { step: "03", title: "Order through your builder", body: "Fujiwa distributes wholesale. We connect you with an authorized builder or dealer to place the order." },
              ].map((item) => (
                <article key={item.step} className="rounded-[1.4rem] bg-white p-6 shadow-[0_12px_28px_rgba(37,90,168,0.12)]">
                  <p className="text-3xl font-extrabold text-brand/25">{item.step}</p>
                  <h3 className="mt-2 text-lg font-extrabold text-brand">{item.title}</h3>
                  <p className="mt-2 text-sm leading-6 text-slate-600">{item.body}</p>
                </article>
              ))}
            </div>
          </div>
        </section>
      </main>

      <SiteFooter />
    </div>
  );
}
