import { useEffect, useState } from "react";
import logo from "../assets/fujiwa-logo.png";

const links = [
  { label: "Home", href: "#top" },
  { label: "Products", href: "#collections" },
  { label: "Gallery", href: "#gallery" },
  { label: "About", href: "#about" },
  { label: "Contact", href: "#contact" },
];

const sectionIds = links.map((l) => l.href.slice(1));

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("top");

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const sections = sectionIds
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(entry.target.id);
        });
      },
      { rootMargin: "-45% 0px -45% 0px", threshold: 0 }
    );

    sections.forEach((s) => observer.observe(s));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <header
      className={`fixed top-0 z-50 w-full transition-all duration-300 ${
        scrolled ? "bg-white/95 shadow-md backdrop-blur-sm" : "bg-white/0"
      }`}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-3 lg:px-10">
        <a href="#top" className="group flex items-center gap-3">
          <img
            src={logo}
            alt="Fujiwa Tiles"
            className="h-14 w-auto drop-shadow-sm transition-transform duration-300 group-hover:scale-105"
          />
        </a>

        <nav className="hidden items-center gap-9 lg:flex">
          {links.map((l) => {
            const isActive = active === l.href.slice(1);
            return (
              <a
                key={l.label}
                href={l.href}
                className={`relative font-display text-sm font-semibold tracking-wide transition-colors hover:text-fujiwa-blue-light ${
                  scrolled ? "text-fujiwa-ink" : "text-white"
                } ${isActive ? "text-fujiwa-blue-light" : ""}`}
              >
                {l.label}
                <span
                  className={`absolute -bottom-1.5 left-0 h-0.5 w-full origin-left rounded-full bg-fujiwa-blue-light transition-transform duration-300 ${
                    isActive ? "scale-x-100" : "scale-x-0"
                  }`}
                />
              </a>
            );
          })}
        </nav>

        <div className="hidden items-center gap-4 lg:flex">
          <a
            href="tel:7147386011"
            className={`font-display text-sm font-bold transition-colors ${
              scrolled ? "text-fujiwa-blue" : "text-white"
            }`}
          >
            (714) 738-6011
          </a>
          <a
            href="#contact"
            className="rounded-full bg-fujiwa-red px-6 py-2.5 font-display text-sm font-bold text-white shadow-md shadow-fujiwa-red/30 transition-all hover:-translate-y-0.5 hover:shadow-lg hover:shadow-fujiwa-red/40"
          >
            Get a Quote
          </a>
        </div>

        <button
          onClick={() => setOpen((v) => !v)}
          aria-label="Toggle menu"
          aria-expanded={open}
          className="flex h-10 w-10 flex-col items-center justify-center gap-1.5 lg:hidden"
        >
          <span
            className={`h-0.5 w-6 transition-all duration-300 ${
              scrolled || open ? "bg-fujiwa-ink" : "bg-white"
            } ${open ? "translate-y-2 rotate-45" : ""}`}
          />
          <span
            className={`h-0.5 w-6 transition-all duration-300 ${
              scrolled || open ? "bg-fujiwa-ink" : "bg-white"
            } ${open ? "opacity-0" : ""}`}
          />
          <span
            className={`h-0.5 w-6 transition-all duration-300 ${
              scrolled || open ? "bg-fujiwa-ink" : "bg-white"
            } ${open ? "-translate-y-2 -rotate-45" : ""}`}
          />
        </button>
      </div>

      <div
        className={`overflow-hidden border-t border-fujiwa-sand bg-white transition-all duration-300 lg:hidden ${
          open ? "max-h-96 opacity-100" : "max-h-0 border-t-0 opacity-0"
        }`}
      >
        <nav className="flex flex-col gap-4 px-6 py-4">
          {links.map((l, i) => (
            <a
              key={l.label}
              href={l.href}
              onClick={() => setOpen(false)}
              style={{ transitionDelay: open ? `${i * 40}ms` : "0ms" }}
              className={`font-display text-base font-semibold text-fujiwa-ink transition-all duration-300 ${
                open ? "translate-x-0 opacity-100" : "-translate-x-2 opacity-0"
              }`}
            >
              {l.label}
            </a>
          ))}
          <a
            href="#contact"
            onClick={() => setOpen(false)}
            className="mt-2 rounded-full bg-fujiwa-red px-6 py-3 text-center font-display text-sm font-bold text-white"
          >
            Get a Quote
          </a>
        </nav>
      </div>
    </header>
  );
}
