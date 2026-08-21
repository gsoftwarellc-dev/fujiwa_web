import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import PageHero from "../components/PageHero";
import SiteFooter from "../components/SiteFooter";
import SiteHeader from "../components/SiteHeader";
import { branches } from "../data/locations";

export default function Locations() {
  const [activeCity, setActiveCity] = useState(branches[0].city);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const active = branches.find((branch) => branch.city === activeCity) ?? branches[0];

  return (
    <div className="min-h-screen bg-skyline font-body text-slate-900">
      <SiteHeader />

      <main>
        <PageHero
          eyebrow="Locations"
          title="Three branches. Nationwide supply."
          intro="Visit a Fujiwa showroom to see the tile in person, or call the branch closest to your project. Our Anaheim corporate office, Van Nuys branch, and Dallas branch stock the full catalog."
          crumbs={[{ label: "Home", to: "/" }, { label: "Locations" }]}
        />

        <section className="bg-white py-14 sm:py-16">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="mx-auto max-w-3xl text-center">
              <p className="text-[12px] font-bold uppercase tracking-[0.28em] text-brand">Our Locations</p>
              <h2 className="mt-2 text-3xl font-extrabold text-brand sm:text-4xl">
                Come see the tile in person
              </h2>
            </div>

            <div className="mt-10 grid gap-5 lg:grid-cols-3">
              {branches.map((branch) => (
                <article
                  key={branch.city}
                  className="flex flex-col rounded-[1.4rem] bg-white p-6 shadow-[0_12px_28px_rgba(37,90,168,0.12)] transition-transform duration-300 hover:-translate-y-1"
                >
                  <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-slate-500">
                    {branch.role}
                  </p>
                  <h3 className="mt-1 text-2xl font-extrabold text-brand">{branch.city}</h3>

                  <address className="mt-4 not-italic text-sm leading-7 text-slate-600">
                    {branch.street}
                    <br />
                    {branch.cityLine}
                  </address>

                  <dl className="mt-4 space-y-1.5 text-sm">
                    <div className="flex gap-2">
                      <dt className="font-bold text-slate-700">Phone:</dt>
                      <dd>
                        <a href={`tel:${branch.tel}`} className="font-bold text-brand hover:underline">
                          {branch.phone}
                        </a>
                      </dd>
                    </div>
                    <div className="flex gap-2">
                      <dt className="font-bold text-slate-700">Fax:</dt>
                      <dd className="text-slate-600">{branch.fax}</dd>
                    </div>
                  </dl>

                  <div className="mt-5 rounded-2xl bg-skyline p-4">
                    <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-slate-500">
                      Office / Showroom Hours
                    </p>
                    <p className="mt-2 text-sm leading-6 text-slate-700">
                      <span className="font-bold">{branch.weekdays}</span>
                      <br />
                      {branch.weekdayHours}
                      <br />
                      <span className="font-bold">Saturdays</span>
                      <br />
                      {branch.saturday}
                    </p>
                  </div>

                  <div className="mt-5 flex flex-wrap gap-2 pt-1">
                    <button
                      type="button"
                      onClick={() => {
                        setActiveCity(branch.city);
                        document.getElementById("map")?.scrollIntoView({ behavior: "smooth" });
                      }}
                      className="rounded-full bg-brand px-5 py-2.5 text-[13px] font-bold text-white transition-transform hover:-translate-y-0.5"
                    >
                      View on map
                    </button>
                    <Link
                      to="/contact"
                      className="rounded-full border border-slate-200 px-5 py-2.5 text-[13px] font-bold text-slate-700 transition-colors hover:border-brand hover:text-brand"
                    >
                      Email us
                    </Link>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="map" className="bg-skyline py-14 sm:py-16">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="flex flex-wrap items-end justify-between gap-4">
              <div>
                <p className="text-[12px] font-bold uppercase tracking-[0.28em] text-brand">Google Map</p>
                <h2 className="mt-2 text-3xl font-extrabold text-brand">Find {active.city}</h2>
              </div>

              <div className="flex flex-wrap gap-2">
                {branches.map((branch) => (
                  <button
                    key={branch.city}
                    type="button"
                    onClick={() => setActiveCity(branch.city)}
                    aria-pressed={branch.city === activeCity}
                    className={`rounded-full px-5 py-2.5 text-[13px] font-bold transition-colors ${
                      branch.city === activeCity
                        ? "bg-brand text-white"
                        : "border border-slate-200 bg-white text-slate-700 hover:border-brand hover:text-brand"
                    }`}
                  >
                    {branch.city}
                  </button>
                ))}
              </div>
            </div>

            <div className="mt-6 overflow-hidden rounded-[1.4rem] shadow-[0_12px_28px_rgba(37,90,168,0.14)]">
              <iframe
                key={active.city}
                title={`Map of the Fujiwa Tiles ${active.city} office`}
                src={`https://maps.google.com/maps?q=${encodeURIComponent(
                  active.mapQuery
                )}&output=embed`}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="h-[420px] w-full border-0"
              />
            </div>

            <p className="mt-4 text-sm text-slate-600">
              {active.street}, {active.cityLine} ·{" "}
              <a
                href={`https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(
                  active.mapQuery
                )}`}
                target="_blank"
                rel="noreferrer"
                className="font-bold text-brand hover:underline"
              >
                Get directions →
              </a>
            </p>
          </div>
        </section>

        <section className="bg-brand py-16 text-white sm:py-20">
          <div className="mx-auto max-w-3xl px-4 text-center sm:px-6 lg:px-8">
            <h2 className="text-3xl font-extrabold sm:text-4xl">Achieve your Dream Design</h2>
            <p className="mt-4 text-sm leading-7 text-white/80 sm:text-base">
              Contact the leading supplier of world&apos;s finest pool tile from basic to exquisite designs.
            </p>
            <div className="mt-8 flex flex-wrap justify-center gap-3">
              <Link
                to="/contact"
                className="rounded-full bg-white px-6 py-3.5 text-sm font-bold text-brand transition-transform hover:-translate-y-0.5"
              >
                Get More Information
              </Link>
              <Link
                to="/order"
                className="rounded-full border border-white/40 px-6 py-3.5 text-sm font-bold text-white transition-transform hover:-translate-y-0.5"
              >
                Request Free Samples
              </Link>
            </div>
          </div>
        </section>
      </main>

      <SiteFooter />
    </div>
  );
}
