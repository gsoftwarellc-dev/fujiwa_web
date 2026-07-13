import { useEffect, useRef } from "react";
import Reveal from "./Reveal";

export default function Testimonials() {
  const slotRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const slot = slotRef.current;
    if (!slot) return;

    const claim = (node: Element) => {
      if (node.parentElement === slot) return;
      slot.appendChild(node);
    };

    // Trustindex's loader appends its widget directly to <body>; if it has
    // already landed there by the time we mount, move it into this section.
    document.querySelectorAll("body > .ti-widget").forEach(claim);

    const observer = new MutationObserver((mutations) => {
      for (const mutation of mutations) {
        mutation.addedNodes.forEach((node) => {
          if (node instanceof Element && node.classList.contains("ti-widget")) {
            claim(node);
          }
        });
      }
    });
    observer.observe(document.body, { childList: true });

    return () => observer.disconnect();
  }, []);

  return (
    <section className="bg-white py-24">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <Reveal className="mx-auto max-w-2xl text-center">
          <span className="font-display text-sm font-bold uppercase tracking-[0.2em] text-fujiwa-blue">
            Testimonials
          </span>
          <h2 className="mt-3 font-display text-4xl font-extrabold text-fujiwa-ink sm:text-5xl">
            What Our Clients Think
          </h2>
        </Reveal>

        <div ref={slotRef} className="mt-14" />
      </div>
    </section>
  );
}
