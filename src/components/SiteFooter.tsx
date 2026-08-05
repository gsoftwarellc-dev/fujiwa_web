import { Link } from "react-router-dom";
import logo from "../assets/fujiwa-logo.png";

const SITE = "https://www.fujiwatiles.com";

// Only the accounts actually linked from fujiwatiles.com.
const socials = [
  {
    label: "Facebook",
    href: "https://www.facebook.com/FUJIWATILES/",
    path: "M14 8.5h2.5V5.6c-.4-.06-1.4-.2-2.5-.2-2.5 0-4.2 1.5-4.2 4.3v2.4H7.1v3.2h2.7v8.2h3.3v-8.2h2.6l.4-3.2h-3V10c0-.9.3-1.5 1.9-1.5Z",
  },
  {
    label: "X",
    href: "https://www.twitter.com/fujiwatiles1",
    path: "M17.5 5h2.7l-5.9 6.8L21.3 22h-5.4l-4.3-5.6L6.7 22H4l6.3-7.2L3.9 5h5.6l3.9 5.1L17.5 5Zm-1 15.3h1.5L8.6 6.6H7l9.5 13.7Z",
  },
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/company/27060257/",
    path: "M6.9 8.4a1.9 1.9 0 1 1 0-3.8 1.9 1.9 0 0 1 0 3.8ZM5.3 9.8h3.3V22H5.3V9.8Zm5.5 0h3.1v1.7h.05c.44-.8 1.5-1.7 3.1-1.7 3.3 0 3.9 2.1 3.9 4.9V22h-3.2v-6c0-1.4 0-3.3-2-3.3-2 0-2.3 1.6-2.3 3.2V22h-3.2V9.8Z",
  },
];

function SocialLinks({ className = "" }: { className?: string }) {
  return (
    <div className={`flex items-center gap-3 ${className}`}>
      {socials.map((social) => (
        <a
          key={social.label}
          href={social.href}
          target="_blank"
          rel="noreferrer"
          aria-label={social.label}
          title={social.label}
          className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/25 bg-white/10 text-white transition-all hover:-translate-y-0.5 hover:bg-white hover:text-brand"
        >
          <svg viewBox="0 0 24 24" aria-hidden="true" className="h-[18px] w-[18px] fill-current">
            <path d={social.path} />
          </svg>
        </a>
      ))}
    </div>
  );
}

export { SocialLinks };

export default function SiteFooter() {
  return (
    <footer className="bg-brand text-white">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-5">
          <div className="max-w-sm">
            {/* White plate keeps the logo legible against the dark footer. */}
            <Link to="/" className="inline-flex rounded-2xl bg-white p-3">
              <img src={logo} alt="Fujiwa Tiles" className="h-16 w-auto" />
            </Link>
            <p className="mt-5 text-sm leading-7 text-white">
              Fujiwa Tiles is the leading importer and national wholesale distributor of high quality porcelain
              tiles for swimming pool, spa, and indoor/outdoor construction and renovations.
            </p>
            <SocialLinks className="mt-6" />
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
              <li>
                <a
                  href={`${SITE}/products/`}
                  target="_blank"
                  rel="noreferrer"
                  className="font-bold hover:underline"
                >
                  View the tile catalog
                </a>
              </li>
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
  );
}
