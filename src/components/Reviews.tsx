type Review = {
  name: string;
  role: string;
  avatar: string;
  stars: number;
  text: string;
};

const row1: Review[] = [
  {
    name: "Daniel Reyes",
    role: "Owner, Reyes Custom Pools",
    avatar: "https://randomuser.me/api/portraits/men/32.jpg",
    stars: 5,
    text: "We've specified Fujiwa on every build for the last four years. The color consistency between lots is the reason — no surprises when a job runs long.",
  },
  {
    name: "Marissa Cole",
    role: "Principal, Cole Landscape Design",
    avatar: "https://randomuser.me/api/portraits/women/65.jpg",
    stars: 5,
    text: "The waterline tile still looks exactly like it did on install day, three seasons in. Clients notice, and that keeps referrals coming.",
  },
  {
    name: "Anthony Marino",
    role: "Project Manager, Marino Outdoor",
    avatar: "https://randomuser.me/api/portraits/men/44.jpg",
    stars: 5,
    text: "Ordering is straightforward and the Anaheim team actually answers the phone. When a shipment needed to move up a week, they made it happen.",
  },
  {
    name: "Karen Whitfield",
    role: "Designer, Whitfield Interiors",
    avatar: "https://randomuser.me/api/portraits/women/22.jpg",
    stars: 5,
    text: "The mosaic range gives me options nobody else carries. I pulled the Dolphin motif for a family remodel and the homeowners were thrilled.",
  },
  {
    name: "Victor Nguyen",
    role: "Superintendent, Blue Ridge Pools",
    avatar: "https://randomuser.me/api/portraits/men/11.jpg",
    stars: 5,
    text: "Frost proof is not marketing here. We install at elevation and have not had a single freeze-thaw failure on a Fujiwa surface.",
  },
  {
    name: "Denise Alvarez",
    role: "Owner, Alvarez Pool & Spa",
    avatar: "https://randomuser.me/api/portraits/women/47.jpg",
    stars: 5,
    text: "Depth markers and code compliance sorted in one order. It sounds small until you have an inspection scheduled for Monday morning.",
  },
];

const row2: Review[] = [
  {
    name: "Gregory Pace",
    role: "Founder, Pace Aquatics",
    avatar: "https://randomuser.me/api/portraits/men/62.jpg",
    stars: 5,
    text: "We renovated a twenty-year-old commercial pool with their porcelain. Two years of heavy chlorine and the glaze has not dulled at all.",
  },
  {
    name: "Amanda Foster",
    role: "Buyer, Foster Tile Supply",
    avatar: "https://randomuser.me/api/portraits/women/55.jpg",
    stars: 5,
    text: "As a dealer, what matters is stock depth and reliable lead times. Fujiwa delivers on both, which makes my job considerably easier.",
  },
  {
    name: "Rafael Ortiz",
    role: "Lead Installer, Ortiz Masonry",
    avatar: "https://randomuser.me/api/portraits/men/38.jpg",
    stars: 5,
    text: "The tile cuts clean and the mesh backing sits flat. Less rework on the crew side means we finish jobs on schedule.",
  },
  {
    name: "Lauren Pham",
    role: "Architect, Pham Studio",
    avatar: "https://randomuser.me/api/portraits/women/33.jpg",
    stars: 5,
    text: "I appreciate that the catalog shows the tile underwater. Specifying a waterline color from a dry sample is guesswork otherwise.",
  },
  {
    name: "Curtis Bell",
    role: "Owner, Bell Brothers Construction",
    avatar: "https://randomuser.me/api/portraits/men/56.jpg",
    stars: 5,
    text: "Free samples arrived in three days and matched the online photos closely. That alone won us the bid with a picky homeowner.",
  },
  {
    name: "Sandra Kim",
    role: "Operations, Kim Pool Services",
    avatar: "https://randomuser.me/api/portraits/women/12.jpg",
    stars: 5,
    text: "Their Dallas warehouse has saved more than one of our Texas projects. Regional stock makes a real difference on tight timelines.",
  },
];

const row3: Review[] = [
  {
    name: "Peter Osei",
    role: "Director, Osei Resort Group",
    avatar: "https://randomuser.me/api/portraits/men/75.jpg",
    stars: 5,
    text: "We surfaced four resort pools with the darker series. Guests comment on the water color constantly — it reads far deeper than it is.",
  },
  {
    name: "Julia Hartmann",
    role: "Designer, Hartmann Exteriors",
    avatar: "https://randomuser.me/api/portraits/women/41.jpg",
    stars: 5,
    text: "Coping and field tile from the same house means the transitions actually line up. That coordination is worth a great deal on a build.",
  },
  {
    name: "Marcus Webb",
    role: "Estimator, Webb Pool Co.",
    avatar: "https://randomuser.me/api/portraits/men/18.jpg",
    stars: 5,
    text: "Pricing is transparent and the quotes come back fast. I can turn around a client estimate the same afternoon most of the time.",
  },
  {
    name: "Nicole Barrett",
    role: "Owner, Barrett Backyards",
    avatar: "https://randomuser.me/api/portraits/women/68.jpg",
    stars: 5,
    text: "Started with one spa remodel and now use them on everything. The porcelain holds up to sunscreen, salt, and everything else a pool sees.",
  },
  {
    name: "Ellis Grant",
    role: "GC, Grant Residential",
    avatar: "https://randomuser.me/api/portraits/men/29.jpg",
    stars: 5,
    text: "Been in the trade since the nineties. Fujiwa is one of the few suppliers whose product I never have to second-guess on a spec sheet.",
  },
  {
    name: "Teresa Lang",
    role: "Renovation Lead, Lang & Daughters",
    avatar: "https://randomuser.me/api/portraits/women/44.jpg",
    stars: 5,
    text: "Matching tile for a fifteen-year-old pool seemed impossible. They found a series close enough that the repair is genuinely invisible.",
  },
];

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

function ReviewCard({ review }: { review: Review }) {
  return (
    <div className="w-80 flex-shrink-0 rounded-[10px] border border-slate-200 bg-white p-6 shadow-sm transition-all duration-300 hover:border-brand/40 hover:shadow-md">
      <div className="mb-4 flex items-center gap-3">
        <img
          src={review.avatar}
          alt=""
          loading="lazy"
          className="h-11 w-11 flex-shrink-0 rounded-full border-2 border-brand/15 object-cover"
        />
        <div>
          <div className="flex items-center gap-1.5">
            <span className="text-sm font-bold leading-tight text-brand">{review.name}</span>
            <svg width="16" height="16" viewBox="0 0 22 22" className="flex-shrink-0" aria-hidden="true">
              <path
                fill="#1D9BF0"
                d="M20.396 11c-.018-.646-.215-1.275-.57-1.816-.354-.54-.852-.972-1.438-1.246.223-.607.27-1.264.14-1.897-.131-.634-.437-1.218-.882-1.687-.47-.445-1.053-.75-1.687-.882-.633-.13-1.29-.083-1.897.14-.273-.587-.704-1.086-1.245-1.44S11.647 1.62 11 1.604c-.646.017-1.273.213-1.813.568s-.969.854-1.24 1.44c-.608-.223-1.267-.272-1.902-.14-.635.13-1.22.436-1.69.882-.445.47-.749 1.055-.878 1.688-.13.633-.08 1.29.144 1.896-.587.274-1.087.705-1.443 1.245-.356.54-.555 1.17-.574 1.817.02.647.218 1.276.574 1.817.356.54.856.972 1.443 1.245-.224.606-.274 1.263-.144 1.896.13.634.433 1.218.877 1.688.47.443 1.054.747 1.687.878.633.132 1.29.084 1.897-.136.274.586.705 1.084 1.246 1.439.54.354 1.17.551 1.816.569.647-.016 1.276-.213 1.817-.567s.972-.854 1.245-1.44c.607.22 1.265.268 1.897.136.633-.132 1.218-.436 1.688-.878.443-.47.847-1.054.877-1.687.032-.634-.016-1.29-.14-1.897.586-.274 1.084-.705 1.439-1.246.354-.54.551-1.17.569-1.816z"
              />
              <path fill="#fff" d="M9.662 14.338L6.5 11.176l1.414-1.414 1.748 1.748 4.662-4.662 1.414 1.414z" />
            </svg>
          </div>
          <div className="mt-0.5 text-xs leading-tight text-slate-500">{review.role}</div>
        </div>
      </div>

      <Stars count={review.stars} />

      <p className="text-sm leading-relaxed text-slate-700">&ldquo;{review.text}&rdquo;</p>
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
  // Doubled so the -50% shift lands on the duplicate and loops seamlessly.
  const doubled = [...reviews, ...reviews];

  return (
    <div className="w-full overflow-hidden">
      <div
        className={`flex gap-5 ${direction === "left" ? "marquee-left" : "marquee-right"}`}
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
            Real projects from real contractors. Here&apos;s what the trade says about building with Fujiwa.
          </p>
        </div>
      </div>

      <div className="flex flex-col gap-5">
        <MarqueeRow reviews={row1} direction="left" speed={20} />
        <MarqueeRow reviews={row2} direction="right" speed={22} />
        <MarqueeRow reviews={row3} direction="left" speed={18} />
      </div>
    </section>
  );
}
