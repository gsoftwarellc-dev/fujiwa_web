import { useState } from "react";
import type { FormEvent } from "react";
import SiteFooter, { SocialLinks } from "../components/SiteFooter";
import SiteHeader from "../components/SiteHeader";

const locations = [
  {
    city: "Anaheim",
    role: "Headquarters & Showroom",
    address: "1804 N. Lemon St., Anaheim, CA 92801",
    phone: "(714) 738-6011",
    tel: "7147386011",
    email: "info@fujiwatiles.com",
    hours: "Mon–Fri, 8:00am – 4:30pm PT",
  },
  {
    city: "Van Nuys",
    role: "Distribution Center",
    address: "7732 Burnet Ave, Van Nuys, CA 91405",
    phone: "(818) 994-2439",
    tel: "8189942439",
    email: "info@fujiwatiles.com",
    hours: "Mon–Fri, 8:00am – 4:30pm PT",
  },
  {
    city: "Dallas",
    role: "Distribution Center",
    address: "2634 Andjon Dr, Dallas, TX 75220",
    phone: "(972) 481-1988",
    tel: "9724811988",
    email: "dallas@fujiwatiles.com",
    hours: "Mon–Fri, 8:00am – 4:30pm CT",
  },
];

const inquiryTypes = [
  "Request a quote",
  "Order free samples",
  "Become a dealer",
  "Technical / installation support",
  "General question",
];

const faqs = [
  {
    q: "Do you sell directly to homeowners?",
    a: "Fujiwa is a wholesale distributor. We work through pool builders, contractors, and authorized dealers — tell us your area and we will point you to the nearest one.",
  },
  {
    q: "Can I get samples before committing?",
    a: "Yes. Free samples are available on most series. Choose “Order free samples” above and list the series you are considering.",
  },
  {
    q: "How quickly will someone reply?",
    a: "Quote and sample requests are typically answered within one business day. Technical support may take slightly longer if lab data is involved.",
  },
  {
    q: "Do you ship outside California and Texas?",
    a: "We ship nationwide from our three distribution centers. Freight timing depends on the destination and order size.",
  },
];

type Status = "idle" | "error" | "sent";

export default function Contact() {
  const [status, setStatus] = useState<Status>("idle");
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    company: "",
    inquiry: inquiryTypes[0],
    message: "",
  });

  const update = (field: keyof typeof form, value: string) => {
    setForm((prev) => ({ ...prev, [field]: value }));
    if (status !== "idle") setStatus("idle");
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (!form.name.trim() || !form.email.trim() || !form.message.trim()) {
      setStatus("error");
      return;
    }

    // No backend is wired up yet — this hands off to the user's mail client
    // so the form is genuinely usable instead of silently discarding input.
    const body = [
      `Name: ${form.name}`,
      `Email: ${form.email}`,
      form.phone && `Phone: ${form.phone}`,
      form.company && `Company: ${form.company}`,
      `Inquiry: ${form.inquiry}`,
      "",
      form.message,
    ]
      .filter(Boolean)
      .join("\n");

    window.location.href = `mailto:info@fujiwatiles.com?subject=${encodeURIComponent(
      `${form.inquiry} — ${form.name}`
    )}&body=${encodeURIComponent(body)}`;

    setStatus("sent");
  };

  const fieldClass =
    "w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-900 outline-none transition focus:border-brand focus:ring-2 focus:ring-brand/20";
  const labelClass = "mb-2 block text-[13px] font-bold text-slate-700";

  return (
    <div className="min-h-screen bg-skyline font-body text-slate-900">
      <SiteHeader />

      <section className="relative overflow-hidden bg-brand-dark py-16 text-white sm:py-20">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(64,132,228,0.35),transparent_45%),radial-gradient(circle_at_bottom_right,rgba(21,100,171,0.3),transparent_40%)]" />
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <p className="text-[12px] font-bold uppercase tracking-[0.32em] text-sky-200">
            Contact Us
          </p>
          <h1 className="mt-4 max-w-3xl text-4xl font-extrabold tracking-tight sm:text-5xl lg:text-6xl">
            Let&apos;s spec your next pool.
          </h1>
          <p className="mt-5 max-w-2xl text-sm leading-7 text-white/80 sm:text-base">
            Send us the project details and the right person will get back to you — whether you need a
            quote, samples in hand, or help matching an existing waterline.
          </p>

          <div className="mt-8 flex flex-wrap gap-4">
            <a
              href="tel:7147386011"
              className="rounded-full bg-white px-6 py-3.5 text-sm font-bold text-brand transition-transform hover:-translate-y-0.5"
            >
              Call (714) 738-6011
            </a>
            <a
              href="mailto:info@fujiwatiles.com"
              className="rounded-full border border-white/30 bg-white/10 px-6 py-3.5 text-sm font-bold text-white transition-transform hover:-translate-y-0.5"
            >
              Email Us
            </a>
          </div>

          <div className="mt-9 flex flex-col gap-4">
            <p className="text-[12px] font-bold uppercase tracking-[0.28em] text-sky-200">Follow Us</p>
            <SocialLinks />
          </div>
        </div>
      </section>

      <main className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-[1.15fr_0.85fr]">
          <div className="rounded-[1.5rem] bg-white p-6 shadow-[0_16px_36px_rgba(37,90,168,0.12)] sm:p-8">
            <h2 className="text-2xl font-extrabold text-brand sm:text-3xl">Send a message</h2>
            <p className="mt-3 text-sm leading-6 text-slate-600">
              Fields marked with <span className="font-bold text-brand">*</span> are required.
            </p>

            <form onSubmit={handleSubmit} noValidate className="mt-8 space-y-5">
              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label htmlFor="name" className={labelClass}>
                    Full name <span className="text-brand">*</span>
                  </label>
                  <input
                    id="name"
                    className={fieldClass}
                    value={form.name}
                    onChange={(e) => update("name", e.target.value)}
                    placeholder="Jane Rivera"
                  />
                </div>
                <div>
                  <label htmlFor="email" className={labelClass}>
                    Email <span className="text-brand">*</span>
                  </label>
                  <input
                    id="email"
                    type="email"
                    className={fieldClass}
                    value={form.email}
                    onChange={(e) => update("email", e.target.value)}
                    placeholder="jane@poolco.com"
                  />
                </div>
                <div>
                  <label htmlFor="phone" className={labelClass}>
                    Phone
                  </label>
                  <input
                    id="phone"
                    type="tel"
                    className={fieldClass}
                    value={form.phone}
                    onChange={(e) => update("phone", e.target.value)}
                    placeholder="(555) 010-2233"
                  />
                </div>
                <div>
                  <label htmlFor="company" className={labelClass}>
                    Company
                  </label>
                  <input
                    id="company"
                    className={fieldClass}
                    value={form.company}
                    onChange={(e) => update("company", e.target.value)}
                    placeholder="Rivera Pools"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="inquiry" className={labelClass}>
                  What can we help with?
                </label>
                <select
                  id="inquiry"
                  className={fieldClass}
                  value={form.inquiry}
                  onChange={(e) => update("inquiry", e.target.value)}
                >
                  {inquiryTypes.map((type) => (
                    <option key={type}>{type}</option>
                  ))}
                </select>
              </div>

              <div>
                <label htmlFor="message" className={labelClass}>
                  Project details <span className="text-brand">*</span>
                </label>
                <textarea
                  id="message"
                  rows={6}
                  className={`${fieldClass} resize-y`}
                  value={form.message}
                  onChange={(e) => update("message", e.target.value)}
                  placeholder="Tell us about the pool size, series you're considering, and your timeline."
                />
              </div>

              {status === "error" && (
                <p role="alert" className="rounded-xl bg-red-50 px-4 py-3 text-sm font-semibold text-red-700">
                  Please fill in your name, email, and project details.
                </p>
              )}

              {status === "sent" && (
                <p role="status" className="rounded-xl bg-emerald-50 px-4 py-3 text-sm font-semibold text-emerald-700">
                  Your email draft is open. Send it and we&apos;ll reply within one business day.
                </p>
              )}

              <button
                type="submit"
                className="w-full rounded-full bg-brand px-6 py-4 text-sm font-bold text-white shadow-[0_10px_25px_rgba(37,90,168,0.3)] transition-transform hover:-translate-y-0.5 sm:w-auto sm:px-10"
              >
                Send Message
              </button>
            </form>
          </div>

          <aside className="space-y-5">
            <div className="rounded-[1.5rem] bg-card p-6 text-white shadow-[0_16px_36px_rgba(36,83,157,0.18)]">
              <h2 className="text-xl font-extrabold">Prefer to talk?</h2>
              <p className="mt-3 text-sm leading-6 text-white/80">
                Our Anaheim team answers the main line during business hours and can route you to the
                closest distribution center.
              </p>
              <a
                href="tel:7147386011"
                className="mt-5 inline-flex rounded-full bg-white px-5 py-3 text-sm font-bold text-brand transition-transform hover:-translate-y-0.5"
              >
                (714) 738-6011
              </a>
            </div>

            <div className="rounded-[1.5rem] bg-white p-6 shadow-[0_16px_36px_rgba(37,90,168,0.12)]">
              <h2 className="text-xl font-extrabold text-brand">What to include</h2>
              <ul className="mt-4 space-y-3 text-sm leading-6 text-slate-600">
                <li className="flex gap-3">
                  <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-brand" />
                  Square footage and waterline length
                </li>
                <li className="flex gap-3">
                  <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-brand" />
                  Series or color family you have in mind
                </li>
                <li className="flex gap-3">
                  <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-brand" />
                  Install date or bid deadline
                </li>
                <li className="flex gap-3">
                  <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-brand" />
                  Job site city, for freight estimates
                </li>
              </ul>
            </div>
          </aside>
        </div>

        <section className="mt-16 sm:mt-20">
          <div className="mx-auto max-w-3xl text-center">
            <h2 className="text-3xl font-extrabold text-brand sm:text-4xl">Visit a location</h2>
            <p className="mt-4 text-sm leading-7 text-slate-600 sm:text-base">
              Three distribution centers keep orders moving across the country.
            </p>
          </div>

          <div className="mt-10 grid gap-4 md:grid-cols-3">
            {locations.map((loc) => (
              <article
                key={loc.city}
                className="flex flex-col rounded-[1.5rem] bg-white p-6 shadow-[0_16px_36px_rgba(37,90,168,0.12)] transition-transform duration-300 hover:-translate-y-1"
              >
                <p className="text-[11px] font-bold uppercase tracking-[0.22em] text-slate-500">
                  {loc.role}
                </p>
                <h3 className="mt-2 text-2xl font-extrabold text-brand">{loc.city}</h3>
                <p className="mt-4 text-sm leading-6 text-slate-600">{loc.address}</p>
                <p className="mt-3 text-sm leading-6 text-slate-600">{loc.hours}</p>
                <div className="mt-5 flex flex-col gap-2 border-t border-slate-100 pt-5 text-sm font-bold">
                  <a href={`tel:${loc.tel}`} className="text-brand hover:underline">
                    {loc.phone}
                  </a>
                  <a href={`mailto:${loc.email}`} className="text-slate-600 hover:text-brand">
                    {loc.email}
                  </a>
                </div>
                <a
                  href={`https://maps.google.com/?q=${encodeURIComponent(loc.address)}`}
                  target="_blank"
                  rel="noreferrer"
                  className="mt-5 inline-flex w-fit rounded-full border border-slate-200 px-5 py-2.5 text-[13px] font-bold text-slate-700 transition-colors hover:border-brand hover:text-brand"
                >
                  Get directions
                </a>
              </article>
            ))}
          </div>
        </section>

        <section className="mt-16 sm:mt-20">
          <div className="mx-auto max-w-3xl text-center">
            <h2 className="text-3xl font-extrabold text-brand sm:text-4xl">Common questions</h2>
          </div>

          <div className="mx-auto mt-10 grid max-w-4xl gap-4 sm:grid-cols-2">
            {faqs.map((faq) => (
              <div key={faq.q} className="rounded-[1.4rem] bg-white p-6 shadow-[0_12px_28px_rgba(37,90,168,0.1)]">
                <h3 className="text-base font-extrabold text-brand">{faq.q}</h3>
                <p className="mt-3 text-sm leading-6 text-slate-600">{faq.a}</p>
              </div>
            ))}
          </div>
        </section>
      </main>

      <SiteFooter />
    </div>
  );
}
