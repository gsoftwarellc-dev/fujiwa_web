import Reveal from "./Reveal";

const features = [
  {
    title: "Company You Can Trust",
    desc: "Over 40 years of technological knowledge and profound experience serving the pool and tile industry.",
    icon: (
      <path d="M12 2l8 4v6c0 5-3.4 8.4-8 10-4.6-1.6-8-5-8-10V6l8-4z" />
    ),
  },
  {
    title: "High Quality Products",
    desc: "Porcelain glazed, weather-resistant, frost-proof, acid-proof, and stain-resistant construction.",
    icon: (
      <path d="M12 2l2.9 6.3 6.9.9-5 4.8 1.3 6.8L12 17.6 5.9 20.8l1.3-6.8-5-4.8 6.9-.9L12 2z" />
    ),
  },
  {
    title: "Unlimited Customization",
    desc: "Endless design possibilities, engineered for years of lasting durability and enjoyment.",
    icon: (
      <path d="M12 2a10 10 0 100 20 10 10 0 000-20zm0 4v6l4 2" />
    ),
  },
];

export default function About() {
  return (
    <section id="about" className="bg-fujiwa-ink py-24">
      <div className="mx-auto grid max-w-7xl items-center gap-16 px-6 lg:grid-cols-2 lg:px-10">
        <Reveal>
          <span className="font-display text-sm font-bold uppercase tracking-[0.2em] text-fujiwa-red">
            About Fujiwa Tiles
          </span>
          <h2 className="mt-3 font-display text-4xl font-extrabold text-white sm:text-5xl">
            Four Decades of Porcelain Craftsmanship
          </h2>
          <p className="mt-6 text-lg leading-relaxed text-white">
            Since its establishment in 1984, Fujiwa Tiles became a leading supplier
            of the world's finest pool tile &mdash; from basic to exquisite designs
            &mdash; backed by decades of technological knowledge and profound experience.
          </p>
          <p className="mt-4 text-lg leading-relaxed text-white">
            Through our international production network and product development
            expertise, we help swimming pool builders, contractors, architects, and
            designers bring their ideas to life.
          </p>
          <a
            href="#contact"
            className="mt-8 inline-flex items-center gap-2 rounded-full border-2 border-white/30 px-7 py-3.5 font-display text-sm font-bold text-white transition-all hover:border-white hover:bg-white/10"
          >
            More About Fujiwa
          </a>
        </Reveal>

        <div className="grid gap-5">
          {features.map((f, i) => (
            <Reveal key={f.title} delay={i * 130}>
              <div className="flex items-start gap-5 rounded-2xl border border-white/10 bg-white/5 p-6 backdrop-blur-sm transition-all duration-300 hover:-translate-y-1 hover:border-fujiwa-blue-light/30 hover:bg-white/10">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-white/15">
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#ffffff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    {f.icon}
                  </svg>
                </div>
                <div>
                  <h3 className="font-display text-lg font-bold text-white">{f.title}</h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-white/60">{f.desc}</p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
