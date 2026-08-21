import { useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import logo from "../assets/fujiwa-logo.png";

// Mirrors the live fujiwatiles.com menu, including its two dropdowns.
type NavChild = { label: string; href: string; external?: boolean };
type NavLink = { label: string; href: string; external?: boolean; children?: NavChild[] };

const SITE = "https://www.fujiwatiles.com";

const navLinks: NavLink[] = [
  { label: "Home", href: "#top" },
  {
    label: "Products",
    href: "/products",
    children: [
      { label: "All Products", href: "/products" },
      { label: "Tiles", href: "/products?category=tile-collections" },
      { label: "Mosaics", href: "/products?category=watermark-mosaics" },
      { label: "Markers", href: "/products?category=depth-markers" },
      { label: "Order Samples", href: "/order" },
      { label: "Lids", href: `${SITE}/wp-content/uploads/2020/02/HIDE-FLYER.pdf`, external: true },
      {
        label: "Catalog",
        href: `${SITE}/wp-content/uploads/2026/05/FUJIWA-E-Catalog-2026-Edition.pdf`,
        external: true,
      },
    ],
  },
  { label: "Gallery", href: "#gallery" },
  { label: "Locate Builder", href: `${SITE}/locate-a-builder/`, external: true },
  {
    label: "Company",
    href: "#inspiration",
    children: [
      { label: "Contact Us", href: "/contact" },
      { label: "Locations", href: "/locations" },
      { label: "About Us", href: "/about" },
      { label: "Testimonials", href: `${SITE}/testimonials/`, external: true },
      { label: "Careers", href: "/careers" },
      { label: "Blog", href: `${SITE}/blog/`, external: true },
    ],
  },
  { label: "Tile Visualizer", href: "https://visualizer.fujiwatiles.com", external: true },
];

export default function SiteHeader() {
  const [menuOpen, setMenuOpen] = useState(false);
  const { pathname } = useLocation();
  const onHome = pathname === "/";

  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  // Section anchors only exist on the homepage, so from any other route we
  // send them back to "/" with the hash rather than to a dead in-page target.
  const sectionHref = (hash: string) => (onHome ? hash : `/${hash}`);

  // Menu entries are either in-page anchors ("#products") or real routes
  // ("/products"); only the former go through sectionHref.
  const isAnchor = (href: string) => href.startsWith("#");

  const topLinkClass =
    "text-[17px] font-extrabold text-black transition-colors hover:text-brand";
  const dropdownItemClass =
    "block rounded-xl px-4 py-2.5 text-[15px] font-bold text-black transition-colors hover:bg-skyline hover:text-brand";
  const mobileLinkClass =
    "block rounded-md px-3 py-3 text-center text-lg font-extrabold text-black hover:bg-slate-100";
  const mobileChildClass =
    "rounded-md px-3 py-2 text-center text-base font-bold text-slate-600 hover:bg-slate-100 hover:text-brand";

  return (
    <header className="sticky top-0 z-50 w-full border-b border-white/10 bg-white/95 backdrop-blur-md">
      <div className="bg-brand text-white">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-2 text-[11px] font-semibold uppercase tracking-[0.22em] sm:px-6 lg:px-8">
          <a href="tel:8339852555" className="transition-opacity hover:opacity-80">
            833-985-2555
          </a>
          <Link
            to="/order"
            className="rounded-sm border border-white/40 bg-white px-3 py-1.5 font-bold tracking-[0.16em] text-brand transition-transform hover:-translate-y-0.5"
          >
            Order Sample
          </Link>
        </div>
      </div>

      <div className="relative mx-auto flex max-w-7xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8">
        <Link to="/" className="relative z-10 flex items-center gap-3">
          <img src={logo} alt="Fujiwa" className="h-14 w-auto sm:h-16" />
        </Link>

        {/* Absolutely centered so the logo's width doesn't push the nav off true center. */}
        <nav className="pointer-events-none absolute inset-x-0 hidden items-center justify-center gap-5 xl:flex">
          {navLinks.map((link) =>
            link.children ? (
              <div key={link.label} className="group pointer-events-auto relative">
                {isAnchor(link.href) ? (
                  <a
                    href={sectionHref(link.href)}
                    className="flex items-center gap-1 py-2 text-[17px] font-extrabold text-black transition-colors group-hover:text-brand"
                  >
                    {link.label}
                    <span aria-hidden="true" className="text-[11px]">
                      ▾
                    </span>
                  </a>
                ) : (
                  <Link
                    to={link.href}
                    className="flex items-center gap-1 py-2 text-[17px] font-extrabold text-black transition-colors group-hover:text-brand"
                  >
                    {link.label}
                    <span aria-hidden="true" className="text-[11px]">
                      ▾
                    </span>
                  </Link>
                )}

                <div className="invisible absolute left-1/2 top-full z-50 min-w-[15rem] -translate-x-1/2 rounded-2xl border border-slate-200 bg-white p-2 opacity-0 shadow-[0_16px_36px_rgba(37,90,168,0.18)] transition-all duration-200 group-hover:visible group-hover:opacity-100 group-focus-within:visible group-focus-within:opacity-100">
                  {link.children.map((child) =>
                    child.external ? (
                      <a
                        key={child.label}
                        href={child.href}
                        target="_blank"
                        rel="noreferrer"
                        className={dropdownItemClass}
                      >
                        {child.label}
                      </a>
                    ) : (
                      <Link key={child.label} to={child.href} className={dropdownItemClass}>
                        {child.label}
                      </Link>
                    )
                  )}
                </div>
              </div>
            ) : link.external ? (
              <a
                key={link.label}
                href={link.href}
                target="_blank"
                rel="noreferrer"
                className={`pointer-events-auto ${topLinkClass}`}
              >
                {link.label}
              </a>
            ) : (
              isAnchor(link.href) ? (
                <a
                  key={link.label}
                  href={sectionHref(link.href)}
                  className={`pointer-events-auto ${topLinkClass}`}
                >
                  {link.label}
                </a>
              ) : (
                <Link key={link.label} to={link.href} className={`pointer-events-auto ${topLinkClass}`}>
                  {link.label}
                </Link>
              )
            )
          )}
          <Link
            to="/contact"
            className="pointer-events-auto rounded-full bg-brand px-5 py-2.5 text-[17px] font-extrabold text-white transition-transform hover:-translate-y-0.5"
          >
            Contact Us
          </Link>
        </nav>

        <button
          type="button"
          className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-slate-200 text-slate-700 xl:hidden"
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
        className={`border-t border-slate-200 bg-[rgba(255,255,255,0.98)] xl:hidden ${
          menuOpen
            ? "max-h-[80vh] overflow-y-auto opacity-100"
            : "pointer-events-none max-h-0 overflow-hidden opacity-0"
        } transition-all duration-300`}
      >
        <div className="flex flex-col gap-1 px-4 py-4 sm:px-6">
          {navLinks.map((link) => (
            <div key={link.label}>
              {link.external ? (
                <a
                  href={link.href}
                  target="_blank"
                  rel="noreferrer"
                  onClick={() => setMenuOpen(false)}
                  className={mobileLinkClass}
                >
                  {link.label}
                </a>
              ) : (
                isAnchor(link.href) ? (
                  <a
                    href={sectionHref(link.href)}
                    onClick={() => setMenuOpen(false)}
                    className={mobileLinkClass}
                  >
                    {link.label}
                  </a>
                ) : (
                  <Link to={link.href} onClick={() => setMenuOpen(false)} className={mobileLinkClass}>
                    {link.label}
                  </Link>
                )
              )}

              {link.children && (
                <div className="mb-1 flex flex-col gap-0.5">
                  {link.children.map((child) =>
                    child.external ? (
                      <a
                        key={child.label}
                        href={child.href}
                        target="_blank"
                        rel="noreferrer"
                        onClick={() => setMenuOpen(false)}
                        className={mobileChildClass}
                      >
                        {child.label}
                      </a>
                    ) : (
                      <Link
                        key={child.label}
                        to={child.href}
                        onClick={() => setMenuOpen(false)}
                        className={mobileChildClass}
                      >
                        {child.label}
                      </Link>
                    )
                  )}
                </div>
              )}
            </div>
          ))}
          <Link
            to="/contact"
            onClick={() => setMenuOpen(false)}
            className="mt-2 rounded-full bg-brand px-3 py-3 text-center text-lg font-extrabold text-white"
          >
            Contact Us
          </Link>
        </div>
      </div>
    </header>
  );
}
