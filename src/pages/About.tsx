import { useEffect } from "react";
import { Link } from "react-router-dom";
import PageHero from "../components/PageHero";
import SiteFooter, { SocialLinks } from "../components/SiteFooter";
import SiteHeader from "../components/SiteHeader";
import { branches } from "../data/locations";
import { catalogCategories, catalogProducts } from "../data/fujiwa-catalog";
import gallery1 from "../assets/img/gallery-1.jpg";
import gallery4 from "../assets/img/gallery-4.jpg";
import gallery6 from "../assets/img/gallery-6.jpg";

const FOUNDED = 1984;

const values = [
  {
    title: "Superior quality",
    body: "Each series of the Fujiwa Collection is created for superior quality, distinction, and appealing all-purpose styles.",
  },
  {
    title: "Global production network",
    body: "Through our international production network and product development expertise, we offer a myriad of possibilities that help builders bring their ideas to life.",
  },
  {
    title: "Attuned to the industry",
    body: "Although Fujiwa has grown rapidly, our company remains devotedly attuned to the pace of shifting industry trends managed by today's more stylish demand.",
  },
  {
    title: "Service as a hallmark",
    body: "Our on-going dedication to outstanding quality and service remains the hallmark of our organization's success.",
  },
];

export default function About() {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const years = new Date().getFullYear() - FOUNDED;
  const seriesCount = catalogProducts.length;

  const stats = [
    { value: `${years}+`, label: "Years in business" },
    { value: `${seriesCount}+`, label: "Series in the catalog" },
    { value: `${branches.length}`, label: "Branches in CA & TX" },
    { value: `${catalogCategories.length}`, label: "Product categories" },
  ];

  return (
    <div className="min-h-screen bg-skyline font-body text-slate-900">
      <SiteHeader />

      <main>
        <PageHero
          eyebrow="About Us"
          title="About Fujiwa Tiles"
          intro="A leading importer and national wholesale distributor of high-quality tile and granite coping, along with decking for swimming pool, spa, and outdoor construction as well as renovations."
          crumbs={[{ label: "Home", to: "/" }, { label: "About Us" }]}
        >
          <div className="flex flex-wrap gap-3">
            <Link
              to="/products"
              className="rounded-full bg-white px-6 py-3 text-sm font-bold text-brand transition-transform hover:-translate-y-0.5"
            >
              View Tile Collection
            </Link>
            <Link
              to="/contact"
              className="rounded-full bg-brand px-6 py-3 text-sm font-bold text-white shadow-[0_10px_25px_rgba(37,90,168,0.35)] transition-transform hover:-translate-y-0.5"
            >
              Get More Information
            </Link>
          </div>
        </PageHero>

        {/* Stats */}
        <section className="bg-white py-10 sm:py-12">
          <div className="mx-auto grid max-w-7xl grid-cols-2 gap-4 px-4 sm:px-6 lg:grid-cols-4 lg:px-8">
            {stats.map((stat) => (
              <div key={stat.label} className="rounded-[1.2rem] bg-skyline p-6 text-center">
                <p className="text-4xl font-extrabold text-brand">{stat.value}</p>
                <p className="mt-2 text-[12px] font-bold uppercase tracking-[0.16em] text-slate-500">
                  {stat.label}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Story */}
        <section className="bg-white pb-14 sm:pb-16">
          <div className="mx-auto grid max-w-7xl gap-10 px-4 sm:px-6 lg:grid-cols-[1.05fr_0.95fr] lg:items-center lg:px-8">
            <div>
              <p className="text-[12px] font-bold uppercase tracking-[0.28em] text-brand">Our Story</p>
              <h2 className="mt-2 text-3xl font-extrabold text-brand sm:text-4xl">
                Supplying the world&apos;s finest pool tile since {FOUNDED}
              </h2>

              <div className="mt-6 space-y-5 text-sm leading-7 text-slate-600 sm:text-base">
                <p>
                  Fujiwa Tiles is a leading importer and national wholesale distributor of high-quality
                  tile and granite coping along with decking for swimming pool, spa and outdoor
                  construction as well as renovations.
                </p>
                <p>
                  Since its establishment in {FOUNDED}, Fujiwa Tiles became a leading supplier of the
                  world&apos;s finest pool tile — from basic to exquisite designs — backed by decades of
                  technological knowledge and profound experience. Through our international production
                  network and product development expertise, we offer a myriad of possibilities that help
                  swimming pool builders, contractors, architects and designers bring their ideas to life.
                </p>
                <p>
                  Each series of the Fujiwa Collection is created for superior quality, distinction, and
                  appealing all-purpose styles.
                </p>
                <p>
                  Although Fujiwa has grown rapidly, our company remains devotedly attuned to the pace of
                  shifting industry trends managed by today&apos;s more stylish demand. Our on-going
                  dedication to outstanding quality and service remains the hallmark of our
                  organization&apos;s success.
                </p>
              </div>
            </div>

            <div className="relative min-h-[380px]">
              <div className="absolute right-0 top-0 h-64 w-[78%] overflow-hidden rounded-[1.4rem] shadow-[0_16px_36px_rgba(37,90,168,0.2)]">
                <img src={gallery1} alt="Fujiwa tile at the waterline" className="h-full w-full object-cover" />
              </div>
              <div className="absolute bottom-0 left-0 h-56 w-[62%] overflow-hidden rounded-[1.4rem] border-4 border-white shadow-[0_16px_36px_rgba(37,90,168,0.24)]">
                <img src={gallery6} alt="Finished pool with Fujiwa porcelain" className="h-full w-full object-cover" />
              </div>
            </div>
          </div>
        </section>

        {/* Values */}
        <section className="bg-skyline py-14 sm:py-16">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="mx-auto max-w-3xl text-center">
              <p className="text-[12px] font-bold uppercase tracking-[0.28em] text-brand">What Drives Us</p>
              <h2 className="mt-2 text-3xl font-extrabold text-brand sm:text-4xl">
                Built on quality and service
              </h2>
            </div>

            <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {values.map((value, index) => (
                <article
                  key={value.title}
                  className="rounded-[1.4rem] bg-white p-6 shadow-[0_12px_28px_rgba(37,90,168,0.12)] transition-transform duration-300 hover:-translate-y-1"
                >
                  <span className="flex h-11 w-11 items-center justify-center rounded-full bg-brand text-lg font-extrabold text-white">
                    {index + 1}
                  </span>
                  <h3 className="mt-4 text-lg font-extrabold text-brand">{value.title}</h3>
                  <p className="mt-2 text-sm leading-6 text-slate-600">{value.body}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Where we are */}
        <section className="bg-white py-14 sm:py-16">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="grid gap-8 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
              <div className="overflow-hidden rounded-[1.4rem] shadow-[0_16px_36px_rgba(37,90,168,0.18)]">
                <img src={gallery4} alt="Outdoor living space built with Fujiwa tile" className="h-full w-full object-cover" />
              </div>

              <div>
                <p className="text-[12px] font-bold uppercase tracking-[0.28em] text-brand">Where To Find Us</p>
                <h2 className="mt-2 text-3xl font-extrabold text-brand sm:text-4xl">
                  Three branches, one standard
                </h2>
                <p className="mt-4 text-sm leading-7 text-slate-600">
                  Our corporate office in Anaheim, along with branches in Van Nuys and Dallas, keeps the
                  full catalog within reach of projects across California, Texas, and beyond.
                </p>

                <ul className="mt-6 space-y-3">
                  {branches.map((branch) => (
                    <li
                      key={branch.city}
                      className="flex flex-wrap items-center justify-between gap-3 rounded-2xl bg-skyline px-5 py-4"
                    >
                      <div>
                        <p className="font-extrabold text-brand">{branch.city}</p>
                        <p className="text-sm text-slate-600">
                          {branch.street}, {branch.cityLine}
                        </p>
                      </div>
                      <a
                        href={`tel:${branch.tel}`}
                        className="text-sm font-bold text-brand hover:underline"
                      >
                        {branch.phone}
                      </a>
                    </li>
                  ))}
                </ul>

                <Link
                  to="/locations"
                  className="mt-6 inline-flex rounded-full bg-brand px-6 py-3 text-sm font-bold text-white transition-transform hover:-translate-y-0.5"
                >
                  See all locations →
                </Link>
              </div>
            </div>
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
                to="/careers"
                className="rounded-full border border-white/40 px-6 py-3.5 text-sm font-bold text-white transition-transform hover:-translate-y-0.5"
              >
                Join Our Team
              </Link>
            </div>

            <div className="mt-10 flex flex-col items-center gap-4">
              <p className="text-[12px] font-bold uppercase tracking-[0.28em] text-sky-200">
                Follow Us On Social Media
              </p>
              <SocialLinks />
            </div>
          </div>
        </section>
      </main>

      <SiteFooter />
    </div>
  );
}
