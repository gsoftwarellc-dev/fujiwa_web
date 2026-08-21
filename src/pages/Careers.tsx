import { useEffect, useState } from "react";
import type { FormEvent } from "react";
import { Link } from "react-router-dom";
import PageHero from "../components/PageHero";
import SiteFooter from "../components/SiteFooter";
import SiteHeader from "../components/SiteHeader";
import { branches } from "../data/locations";

// Verbatim from fujiwatiles.com/fujiwa-tiles-careers/.
const responsibilities = [
  "Meet with current and potential customers to present our product offerings.",
  "Once established, meet with customers on an on-going basis to provide superior customer service.",
  "Stay ahead of the competition in service, value and relationship building.",
  "Be flexible, highly organized, detail oriented and willing to service multiple accounts while consistently achieving and exceeding sales goals.",
  "Be able to work independently while simultaneously implementing company defined sales strategies.",
  "Enjoy prospecting for new accounts, setting up / maintaining displays and introducing our quality products to the marketplace.",
  "Instinctively address all customer questions and concerns promptly with business savvy solution/resolution strategies.",
  "Excellent verbal and written communication skills.",
  "Be able to lift up to 70 lbs.",
];

const qualifications = [
  "Prior customer service/sales experience is a plus but not required",
  "Interpersonal skills including influencing and negotiating are a plus",
  "Must have a Valid Driver's License and able to travel frequently throughout the multi-state sales territory using own vehicle.",
];

const perks = [
  { title: "Training provided", body: "You do not need tile experience — we train you on the catalog and the sales process." },
  { title: "Fresh graduates welcome", body: "Fresh graduates are encouraged to apply. Motivation matters more than a résumé line." },
  { title: "Growing territory", body: "As we continue to grow in California and Texas, new territory opens for team players." },
  { title: "An established leader", body: "Join the industry leader and national wholesale distributor of high-quality porcelain tiles." },
];

export default function Careers() {
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  // No backend on this build — show the confirmation state and point the
  // applicant at the branch phone numbers.
  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setSubmitted(true);
  };

  const fieldClass =
    "w-full rounded-2xl border border-slate-200 px-4 py-3 text-sm outline-none transition-colors focus:border-brand";
  const labelClass = "mb-1.5 block text-[12px] font-bold uppercase tracking-[0.18em] text-slate-500";

  return (
    <div className="min-h-screen bg-skyline font-body text-slate-900">
      <SiteHeader />

      <main>
        <PageHero
          eyebrow="Careers"
          title="Fujiwa Tiles Careers"
          intro="If you are energetic, enthusiastic, customer service oriented, results driven and would like a career opportunity to grow with a company that promotes success, then FUJIWA TILES has been looking for you."
          crumbs={[{ label: "Home", to: "/" }, { label: "Careers" }]}
        >
          <a
            href="#apply"
            className="inline-flex rounded-full bg-white px-6 py-3 text-sm font-bold text-brand transition-transform hover:-translate-y-0.5"
          >
            Apply Now
          </a>
        </PageHero>

        {/* Why join */}
        <section className="bg-white py-14 sm:py-16">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="mx-auto max-w-3xl text-center">
              <p className="text-[12px] font-bold uppercase tracking-[0.28em] text-brand">Why Fujiwa</p>
              <h2 className="mt-2 text-3xl font-extrabold text-brand sm:text-4xl">Grow with the team</h2>
              <p className="mt-4 text-sm leading-7 text-slate-600">
                FUJIWA TILES — the industry leader and national wholesale distributor of high quality
                porcelain tiles — currently has one of the best teams of people who strive to excel in
                providing service to our valued clients. We are still continually seeking the best and
                brightest to make us even stronger as an organization.
              </p>
            </div>

            <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {perks.map((perk) => (
                <article
                  key={perk.title}
                  className="rounded-[1.4rem] bg-skyline p-6 transition-transform duration-300 hover:-translate-y-1"
                >
                  <h3 className="text-lg font-extrabold text-brand">{perk.title}</h3>
                  <p className="mt-2 text-sm leading-6 text-slate-600">{perk.body}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Open role */}
        <section className="bg-skyline py-14 sm:py-16">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <p className="text-[12px] font-bold uppercase tracking-[0.28em] text-brand">Open Position</p>
            <h2 className="mt-2 text-3xl font-extrabold text-brand sm:text-4xl">Sales Associate</h2>

            <div className="mt-8 grid gap-6 lg:grid-cols-[1.5fr_1fr] lg:items-start">
              <div className="rounded-[1.4rem] bg-white p-6 shadow-[0_12px_28px_rgba(37,90,168,0.12)] sm:p-8">
                <p className="text-sm leading-7 text-slate-600">
                  As we continue to grow in California and Texas, we are in search of potential team
                  players for the position of Sales Associates. Reporting to the Branch Manager, this
                  position will call on existing and new clientele, as well as potentially interfacing with
                  builders, designers, General Contractors and all other decision makers in the sales and
                  installation process.
                </p>

                <h3 className="mt-8 text-lg font-extrabold text-brand">Successful candidates will:</h3>
                <ul className="mt-4 space-y-3">
                  {responsibilities.map((item) => (
                    <li key={item} className="flex gap-3 text-sm leading-6 text-slate-600">
                      <span aria-hidden="true" className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-brand" />
                      {item}
                    </li>
                  ))}
                </ul>

                <p className="mt-6 rounded-2xl bg-skyline p-5 text-sm leading-7 text-slate-700">
                  This position is a great fit for individuals who are highly motivated, willing to learn, a
                  great communicator, and enjoy sales, customer service and the satisfaction that comes with
                  servicing customer accounts. <span className="font-bold">Training is provided. Fresh graduates are encouraged to apply.</span>
                </p>

                <h3 className="mt-8 text-lg font-extrabold text-brand">Qualifications</h3>
                <ul className="mt-4 space-y-3">
                  {qualifications.map((item) => (
                    <li key={item} className="flex gap-3 text-sm leading-6 text-slate-600">
                      <span aria-hidden="true" className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-brand" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>

              <aside className="rounded-[1.4rem] bg-white p-6 shadow-[0_12px_28px_rgba(37,90,168,0.12)]">
                <h3 className="text-lg font-extrabold text-brand">At a glance</h3>
                <dl className="mt-4 space-y-4 text-sm">
                  {[
                    { label: "Role", value: "Sales Associate" },
                    { label: "Reports to", value: "Branch Manager" },
                    { label: "Locations", value: "California & Texas" },
                    { label: "Experience", value: "Not required — training provided" },
                    { label: "Requirement", value: "Valid driver's license, own vehicle" },
                    { label: "Physical", value: "Able to lift up to 70 lbs" },
                  ].map((row) => (
                    <div key={row.label} className="border-b border-slate-100 pb-3 last:border-0 last:pb-0">
                      <dt className="text-[11px] font-bold uppercase tracking-[0.18em] text-slate-500">
                        {row.label}
                      </dt>
                      <dd className="mt-1 font-bold text-slate-700">{row.value}</dd>
                    </div>
                  ))}
                </dl>

                <a
                  href="#apply"
                  className="mt-6 inline-flex w-full justify-center rounded-full bg-brand px-6 py-3 text-sm font-bold text-white transition-transform hover:-translate-y-0.5"
                >
                  Apply for this role
                </a>
              </aside>
            </div>
          </div>
        </section>

        {/* Application form */}
        <section id="apply" className="bg-white py-14 sm:py-16">
          <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
            <div className="text-center">
              <p className="text-[12px] font-bold uppercase tracking-[0.28em] text-brand">Apply</p>
              <h2 className="mt-2 text-3xl font-extrabold text-brand sm:text-4xl">Tell us about yourself</h2>
            </div>

            {submitted ? (
              <div className="mt-8 rounded-[1.4rem] bg-skyline p-10 text-center">
                <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-brand text-2xl text-white">
                  ✓
                </div>
                <h3 className="mt-5 text-2xl font-extrabold text-brand">Application received</h3>
                <p className="mx-auto mt-3 max-w-lg text-sm leading-7 text-slate-600">
                  Thank you for your interest in joining Fujiwa Tiles. Our team reviews every application
                  and will reach out if your background fits an open territory. To follow up sooner, call
                  the branch nearest you.
                </p>
                <div className="mt-6 flex flex-wrap justify-center gap-2">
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
                <button
                  type="button"
                  onClick={() => setSubmitted(false)}
                  className="mt-6 text-sm font-bold text-brand underline-offset-4 hover:underline"
                >
                  Submit another application
                </button>
              </div>
            ) : (
              <form
                onSubmit={handleSubmit}
                className="mt-8 rounded-[1.4rem] bg-skyline p-6 sm:p-8"
              >
                <div className="grid gap-5 sm:grid-cols-2">
                  <label className="block">
                    <span className={labelClass}>First name *</span>
                    <input required name="firstName" className={fieldClass} />
                  </label>
                  <label className="block">
                    <span className={labelClass}>Last name *</span>
                    <input required name="lastName" className={fieldClass} />
                  </label>
                  <label className="block">
                    <span className={labelClass}>Email *</span>
                    <input required type="email" name="email" className={fieldClass} />
                  </label>
                  <label className="block">
                    <span className={labelClass}>Phone *</span>
                    <input required type="tel" name="phone" className={fieldClass} />
                  </label>
                  <label className="block">
                    <span className={labelClass}>Preferred location *</span>
                    <select required name="location" defaultValue="" className={fieldClass}>
                      <option value="" disabled>
                        Select a branch
                      </option>
                      {branches.map((branch) => (
                        <option key={branch.city} value={branch.city}>
                          {branch.city} — {branch.cityLine}
                        </option>
                      ))}
                      <option value="Open">Open to any territory</option>
                    </select>
                  </label>
                  <label className="block">
                    <span className={labelClass}>Years of sales experience</span>
                    <select name="experience" defaultValue="None" className={fieldClass}>
                      <option>None — recent graduate</option>
                      <option>Less than 1 year</option>
                      <option>1–3 years</option>
                      <option>3–5 years</option>
                      <option>5+ years</option>
                    </select>
                  </label>
                </div>

                <label className="mt-5 block">
                  <span className={labelClass}>Link to résumé or LinkedIn</span>
                  <input
                    name="resume"
                    type="url"
                    placeholder="https://"
                    className={fieldClass}
                  />
                </label>

                <label className="mt-5 block">
                  <span className={labelClass}>Why are you a good fit? *</span>
                  <textarea required name="message" rows={5} className={fieldClass} />
                </label>

                <label className="mt-5 flex items-start gap-3 text-sm text-slate-600">
                  <input required type="checkbox" name="license" className="mt-1 h-4 w-4 accent-[#255aa8]" />
                  I have a valid driver&apos;s license and can travel throughout the sales territory using my
                  own vehicle.
                </label>

                <button
                  type="submit"
                  className="mt-7 w-full rounded-full bg-brand px-6 py-3.5 text-sm font-bold text-white shadow-[0_10px_25px_rgba(37,90,168,0.3)] transition-transform hover:-translate-y-0.5"
                >
                  Submit Application
                </button>

                <p className="mt-4 text-center text-[13px] text-slate-500">
                  Prefer to talk first?{" "}
                  <Link to="/contact" className="font-bold text-brand hover:underline">
                    Contact our team
                  </Link>
                  .
                </p>
              </form>
            )}
          </div>
        </section>
      </main>

      <SiteFooter />
    </div>
  );
}
