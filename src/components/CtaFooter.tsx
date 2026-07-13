import logo from "../assets/fujiwa-logo.png";
import Reveal from "./Reveal";

const socials = [
  {
    label: "Facebook",
    href: "https://www.facebook.com/FUJIWATILES/",
    icon: (
      <path d="M13.5 21v-7.5h2.5l.5-3h-3V8.5c0-.9.25-1.5 1.55-1.5H16.5V4.3c-.27-.04-1.2-.11-2.28-.11-2.26 0-3.8 1.38-3.8 3.9V10.5H8v3h2.42V21h3.08z" />
    ),
  },
  {
    label: "Twitter",
    href: "https://www.twitter.com/fujiwatiles1",
    icon: (
      <path d="M20 6.5c-.6.3-1.3.5-2 .6.7-.4 1.3-1.2 1.5-2-.7.4-1.5.7-2.3.9-.7-.7-1.6-1.1-2.6-1.1-2 0-3.6 1.6-3.6 3.6 0 .3 0 .6.1.8-3-.1-5.6-1.6-7.4-3.8-.3.5-.5 1.2-.5 1.8 0 1.2.6 2.3 1.6 3-.6 0-1.1-.2-1.6-.4v.1c0 1.8 1.3 3.2 2.9 3.6-.3.1-.6.1-1 .1-.2 0-.5 0-.7-.1.5 1.5 1.9 2.5 3.5 2.5-1.3 1-2.9 1.6-4.7 1.6-.3 0-.6 0-.9-.1 1.6 1.1 3.6 1.7 5.7 1.7 6.8 0 10.6-5.8 10.6-10.7v-.5c.7-.5 1.3-1.2 1.9-2z" />
    ),
  },
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/company/27060257/",
    icon: (
      <path d="M6.94 8.5H4V20h2.94V8.5zM5.47 4a1.7 1.7 0 100 3.4 1.7 1.7 0 000-3.4zM20 13.4c0-3.1-1.65-4.55-3.85-4.55-1.78 0-2.57 1-3.02 1.68V8.5H10.2c.04.87 0 12 0 12h2.94v-6.7c0-.36.03-.72.13-.98.29-.72.95-1.47 2.06-1.47 1.46 0 2.04 1.11 2.04 2.74V20H20v-6.6z" />
    ),
  },
];

const offices = [
  {
    name: "Corporate Office — Anaheim",
    address: "1804 N. Lemon St., Anaheim, CA 92801",
    phone: "(714) 738-6011",
    tel: "7147386011",
  },
  {
    name: "Van Nuys Office",
    address: "7732 Burnet Avenue, Van Nuys, CA 91405",
    phone: "(818) 994-2439",
    tel: "8189942439",
  },
  {
    name: "Dallas Office",
    address: "2634 Andjon Drive, Dallas, TX 75220",
    phone: "(972) 481-1988",
    tel: "9724811988",
  },
];

export default function CtaFooter() {
  return (
    <>
      <section id="contact" className="relative overflow-hidden bg-fujiwa-blue py-24">
        <div className="pointer-events-none absolute -right-24 -top-24 h-96 w-96 animate-float-slow rounded-full bg-white/10 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-32 -left-16 h-96 w-96 animate-float rounded-full bg-fujiwa-blue-dark/40 blur-3xl" />

        <Reveal className="relative mx-auto max-w-4xl px-6 text-center lg:px-10">
          <h2 className="font-display text-4xl font-extrabold text-white sm:text-5xl">
            Achieve Your Dream Design
          </h2>
          <p className="mx-auto mt-5 max-w-xl text-lg text-white/85">
            Contact the leading supplier of the world's finest pool tile &mdash;
            from basic to exquisite designs.
          </p>
          <div className="mt-9 flex flex-wrap items-center justify-center gap-4">
            <a
              href="tel:7147386011"
              className="rounded-full bg-white px-8 py-4 font-display text-sm font-bold text-fujiwa-blue shadow-lg transition-all hover:-translate-y-0.5 hover:shadow-xl"
            >
              Call (714) 738-6011
            </a>
            <a
              href="mailto:info@fujiwatiles.com"
              className="rounded-full border-2 border-white/50 px-8 py-4 font-display text-sm font-bold text-white transition-all hover:border-white hover:bg-white/10"
            >
              Get More Information
            </a>
          </div>
        </Reveal>
      </section>

      <footer className="bg-fujiwa-ink pt-20 text-white/70">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <div className="grid gap-12 pb-14 lg:grid-cols-[1.2fr_2fr]">
            <Reveal>
              <img src={logo} alt="Fujiwa Tiles" className="h-20 w-auto" />
              <p className="mt-5 max-w-xs text-sm leading-relaxed text-white">
                The leading importer and national wholesale distributor of
                high-quality porcelain tile for swimming pool, spa, and
                indoor/outdoor construction since 1984.
              </p>
              <div className="mt-6 flex gap-3">
                {socials.map((s) => (
                  <a
                    key={s.label}
                    href={s.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={s.label}
                    className="flex h-10 w-10 items-center justify-center rounded-full border border-white/15 text-white/70 transition-all duration-300 hover:-translate-y-1 hover:border-fujiwa-blue-light hover:bg-fujiwa-blue-light/10 hover:text-fujiwa-blue-light"
                  >
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                      {s.icon}
                    </svg>
                  </a>
                ))}
              </div>
            </Reveal>

            <Reveal delay={120}>
              <div className="grid gap-8 sm:grid-cols-3">
                {offices.map((o) => (
                  <div key={o.name}>
                    <h4 className="font-display text-sm font-bold text-white">{o.name}</h4>
                    <p className="mt-3 text-sm leading-relaxed text-white">{o.address}</p>
                    <a
                      href={`tel:${o.tel}`}
                      className="mt-2 block text-sm font-semibold text-white/90 transition-colors hover:text-fujiwa-red"
                    >
                      {o.phone}
                    </a>
                  </div>
                ))}
              </div>
            </Reveal>
          </div>

          <div className="flex flex-col items-center justify-between gap-4 border-t border-white/10 py-7 text-xs text-white/40 sm:flex-row">
            <p>Copyright © 2026 Fujiwa Tiles | All Rights Reserved</p>
            <div className="flex flex-wrap items-center gap-6">
              <span className="flex items-center gap-3">
                <span className="flex items-center gap-1.5" title="Cash Accepted">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">
                    <rect x="2" y="6" width="20" height="12" rx="2" />
                    <circle cx="12" cy="12" r="3" />
                  </svg>
                </span>
                <span className="flex items-center gap-1.5" title="Check Accepted">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">
                    <rect x="2" y="5" width="20" height="14" rx="2" />
                    <path d="M6 15l3-3 2 2 5-5" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </span>
                <span className="flex items-center gap-1.5" title="Credit Card Accepted">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">
                    <rect x="2" y="5" width="20" height="14" rx="2" />
                    <path d="M2 10h20" strokeLinecap="round" />
                  </svg>
                </span>
                Cash · Check · Credit Card Accepted
              </span>
              <a href="#" className="hover:text-white/70">Privacy Policy</a>
            </div>
          </div>
        </div>
      </footer>
    </>
  );
}
