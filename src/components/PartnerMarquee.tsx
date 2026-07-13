const partners = [
  "QuickPool Construction",
  "Bellafina Pools",
  "Aqua Vista Builders",
  "Coastal Pool & Spa",
  "Sunstate Pool Co.",
  "Blue Horizon Pools",
  "Premier Pool Design",
  "Crystal Waters Inc.",
];

const track = [...partners, ...partners];

export default function PartnerMarquee() {
  return (
    <section className="border-y border-fujiwa-sand bg-white py-10">
      <p className="mx-auto mb-6 max-w-7xl px-6 text-center font-display text-xs font-bold uppercase tracking-[0.2em] text-fujiwa-blue/70 lg:px-10">
        Trusted by Pool Builders &amp; Contractors Nationwide
      </p>

      <div className="relative overflow-hidden">
        <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-16 bg-gradient-to-r from-white to-transparent sm:w-32" />
        <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-16 bg-gradient-to-l from-white to-transparent sm:w-32" />

        <div className="flex w-max animate-marquee items-center gap-12 sm:gap-16">
          {track.map((name, i) => (
            <span
              key={`${name}-${i}`}
              className="shrink-0 font-display text-xl font-bold tracking-tight text-fujiwa-ink/30 transition-colors hover:text-fujiwa-blue sm:text-2xl"
            >
              {name}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
