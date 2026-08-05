type Review = {
  name: string;
  role: string;
  date?: string;
  stars: number;
  text: string;
};

// Real Google reviews, pulled from fujiwatiles.com/testimonials/ (Trustindex).
// Every entry is a real Google review — do not pad this list with invented ones.
const reviews: Review[] = [
  {
    name: "E C",
    role: "Google Review",
    date: "Dec 30, 2021",
    stars: 5,
    text: "They were extremely helpful. Talked to us about pricing. Showed us pool with there tile. Best customer service around for pool tile.",
  },
  {
    name: "Marisa P",
    role: "Google Review",
    date: "Nov 5, 2022",
    stars: 5,
    text: "Nozomi was so helpful!! Great to see Fujiwa tiles in-person.",
  },
  {
    name: "Fontaine Malczynski",
    role: "Google Review",
    date: "Apr 1, 2022",
    stars: 5,
    text: "Only for tile pool professionals only..",
  },
  {
    name: "Junior jr",
    role: "Google Review",
    date: "Sep 25, 2022",
    stars: 5,
    text: "Goooood. Tksss",
  },
  {
    name: "ugur karabiyik",
    role: "Google Review",
    stars: 5,
    text: "If it wasn't for Diego, I probably wouldn't be ordering from Fujiya. His professionalism, responsiveness, and willingness to help made the entire process smooth and stress free. He truly goes above and beyond.",
  },
  {
    name: "Stephanie Modell",
    role: "Google Review",
    stars: 5,
    text: "Great selection of ceramic tile. New and in style tile can be found here with great pricing. Very helpful and knowledgeable staff.",
  },
  {
    name: "John Steinmetz",
    role: "Google Review",
    stars: 5,
    text: "Excellent product and a wide variety of choices.",
  },
  {
    name: "Jon Connella",
    role: "Google Review",
    stars: 5,
    text: "They have or can get anything you need.",
  },
  {
    name: "Arthur Greenup II",
    role: "Google Review",
    stars: 5,
    text: "Professional staff, plenty of choices.",
  },
  {
    name: "Tony Brucato",
    role: "Google Review",
    stars: 5,
    text: "I just love buying my tile from here.",
  },
  {
    name: "Michael Rangel",
    role: "Google Review",
    stars: 5,
    text: "Beautiful tile selection.",
  },
  {
    name: "Hezi K",
    role: "Google Review",
    stars: 5,
    text: "Beautiful personal service!!!",
  },
  {
    name: "Arin Navasartian",
    role: "Google Review",
    stars: 5,
    text: "Great price.",
  },
  {
    name: "Jose Robles",
    role: "Google Review",
    stars: 5,
    text: "Good service.",
  },
];

// Split across two lanes by alternating, so each row mixes long and short
// reviews rather than clustering all the one-liners together.
const row1 = reviews.filter((_, i) => i % 2 === 0);
const row2 = reviews.filter((_, i) => i % 2 === 1);

function Stars({ count }: { count: number }) {
  return (
    <div className="mb-3 flex gap-0.5" aria-label={`${count} out of 5 stars`}>
      {Array.from({ length: count }).map((_, i) => (
        <svg key={i} width="15" height="15" viewBox="0 0 24 24" fill="#f5a623" aria-hidden="true">
          <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
        </svg>
      ))}
    </div>
  );
}

// Fixed height so every card matches across both lanes, sized to fit the
// longest review without clipping.
function ReviewCard({ review }: { review: Review }) {
  return (
    <div className="flex h-[280px] w-80 flex-shrink-0 flex-col rounded-[10px] border border-slate-200 bg-white p-6 shadow-sm transition-all duration-300 hover:border-brand/40 hover:shadow-md">
      <div className="mb-4 flex items-center gap-3">
        <div
          aria-hidden="true"
          className="flex h-11 w-11 flex-shrink-0 items-center justify-center rounded-full bg-skyline text-base font-extrabold text-brand"
        >
          {review.name.charAt(0)}
        </div>
        <div className="min-w-0">
          <div className="flex items-center gap-1.5">
            <span className="truncate text-sm font-bold leading-tight text-brand">{review.name}</span>
            {/* Google "G" marks the review's verified source. */}
            <svg width="15" height="15" viewBox="0 0 48 48" className="flex-shrink-0" aria-hidden="true">
              <path fill="#4285F4" d="M45.1 24.5c0-1.6-.1-2.8-.4-4H24v7.3h12.1c-.2 2-1.6 5-4.5 7l6.9 5.3c4.1-3.8 6.6-9.4 6.6-15.6z" />
              <path fill="#34A853" d="M24 46c5.9 0 10.9-2 14.5-5.3l-6.9-5.3c-1.9 1.3-4.4 2.2-7.6 2.2-5.8 0-10.7-3.8-12.5-9.1l-7.1 5.5C8.1 41.1 15.4 46 24 46z" />
              <path fill="#FBBC05" d="M11.5 28.5c-.5-1.4-.7-2.9-.7-4.5s.3-3.1.7-4.5l-7.1-5.5C2.9 17 2 20.4 2 24s.9 7 2.4 10z" />
              <path fill="#EA4335" d="M24 10.2c3.2 0 6 1.1 8.2 3.2l6.1-6.1C34.9 3.9 29.9 2 24 2 15.4 2 8.1 6.9 4.4 14l7.1 5.5c1.8-5.3 6.7-9.3 12.5-9.3z" />
            </svg>
          </div>
          <div className="mt-0.5 text-xs leading-tight text-slate-500">
            {review.date ? `${review.role} · ${review.date}` : review.role}
          </div>
        </div>
      </div>

      <Stars count={review.stars} />

      <p className="overflow-hidden text-sm leading-relaxed text-slate-700">
        &ldquo;{review.text}&rdquo;
      </p>
    </div>
  );
}

function MarqueeRow({
  reviews,
  direction = "left",
  speed = 40,
}: {
  reviews: Review[];
  direction?: "left" | "right";
  speed?: number;
}) {
  // Doubled so the -50% shift lands exactly on the duplicate and loops seamlessly.
  const doubled = [...reviews, ...reviews];

  return (
    <div className="w-full overflow-hidden">
      <div
        className={`flex items-stretch gap-5 ${direction === "left" ? "marquee-left" : "marquee-right"}`}
        style={{ width: "max-content", "--speed": `${speed}s` } as React.CSSProperties}
      >
        {doubled.map((review, i) => (
          <ReviewCard key={`${review.name}-${i}`} review={review} />
        ))}
      </div>
    </div>
  );
}

export default function Reviews() {
  return (
    <section id="reviews" className="relative overflow-hidden bg-skyline py-16 sm:py-20">
      {/* Wide, multi-stop gradients so the edges dissolve gradually instead of
          reading as a translucent panel with a visible boundary. */}
      <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-24 bg-[linear-gradient(to_right,rgb(232_241_251)_0%,rgb(232_241_251/0.85)_25%,rgb(232_241_251/0.5)_55%,rgb(232_241_251/0)_100%)] sm:w-48" />
      <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-24 bg-[linear-gradient(to_left,rgb(232_241_251)_0%,rgb(232_241_251/0.85)_25%,rgb(232_241_251/0.5)_55%,rgb(232_241_251/0)_100%)] sm:w-48" />

      <div className="relative z-10 mx-auto mb-12 max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-5 flex items-center gap-3">
          <span className="h-px w-10 bg-brand/50" />
          <span className="text-sm font-semibold uppercase tracking-[0.28em] text-brand">Client Reviews</span>
        </div>
        <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
          <h2 className="text-3xl font-extrabold leading-[1.05] text-brand sm:text-4xl lg:text-5xl">
            Trusted by Builders
            <br />
            <span className="italic text-[#f5a623]">Across the Country</span>
          </h2>
          <p className="max-w-sm text-base leading-relaxed text-slate-700 lg:pb-1 lg:text-right">
            Verified Google reviews from customers who visited our showroom and built with Fujiwa.
          </p>
        </div>
      </div>

      <div className="flex flex-col gap-5">
        <MarqueeRow reviews={row1} direction="left" speed={70} />
        <MarqueeRow reviews={row2} direction="right" speed={80} />
      </div>

      <div className="relative z-10 mt-12 text-center">
        <a
          href="https://www.fujiwatiles.com/testimonials/"
          target="_blank"
          rel="noreferrer"
          className="inline-flex rounded-full border border-brand/30 bg-white px-6 py-3 text-sm font-bold text-brand transition-transform hover:-translate-y-0.5"
        >
          Read all reviews
        </a>
      </div>
    </section>
  );
}
