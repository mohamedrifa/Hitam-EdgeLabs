import React from "react";

/**
 * ValueProps – "Why Hitam EdgeLab?" section
 * Screenshot-inspired layout with 4 tall cards, overlay titles, and a CTA.
 * Drop into a Vite + Tailwind project.
 */

const SAMPLE_CARDS = [
  {
    title: ["Trend–", "Driven"],
    image:
      "https://images.unsplash.com/photo-1465146633011-14f9a957fd68?q=80&w=1600&auto=format&fit=crop",
    tint: "from-emerald-900/60 via-emerald-900/20 to-emerald-900/60",
  },
  {
    title: ["Subscription", "Model"],
    image:
      "https://images.unsplash.com/photo-1496307042754-b4aa456c4a2d?q=80&w=1600&auto=format&fit=crop",
    tint: "from-gray-900/60 via-gray-900/20 to-gray-900/60",
  },
  {
    title: ["AI–Powered"],
    sub: "Smart automation to save time and reduce effort.",
    image:
      "https://images.unsplash.com/photo-1603988363607-e1e4a66962c5?q=80&w=1600&auto=format&fit=crop",
    tint: "from-emerald-900/60 via-emerald-900/20 to-emerald-900/60",
  },
  {
    title: ["Scalable"],
    sub: "Use only what you need — and grow as you go.",
    image:
      "https://images.unsplash.com/photo-1520607162513-77705c0f0d4a?q=80&w=1600&auto=format&fit=crop",
    tint: "from-emerald-900/60 via-emerald-900/20 to-emerald-900/60",
  },
];

function Card({ image, title, sub }) {
  return (
    <div
      className="group relative overflow-hidden w-[359.98px] h-[576.63px] shrink-0 rounded-[10px] shadow-md ring-1 ring-black/5 opacity-90 bg-transparent"
    >
      <img
        src={image}
        alt={Array.isArray(title) ? title.join(" ") : title}
        className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
      />

      {/* Required green vertical gradient overlay */}
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "linear-gradient(180deg, rgba(1, 128, 2, 0.00) 50.96%, #018002 100%)",
        }}
      />

      {/* Text */}
      <div className="absolute inset-0 flex flex-col justify-end p-6 sm:p-7">
        <div className="text-white font-extrabold leading-tight tracking-tight drop-shadow-sm">
          {Array.isArray(title) ? (
            <>
              <div className="text-2xl sm:text-3xl">{title[0]}</div>
              <div className="-mt-1 text-2xl sm:text-3xl">{title[1]}</div>
            </>
          ) : (
            <div className="text-2xl sm:text-3xl">{title}</div>
          )}
        </div>
        {sub && (
          <p className="mt-2 max-w-xs text-xs sm:text-sm text-white/90 leading-snug">
            {sub}
          </p>
        )}
      </div>
    </div>
  );
}

export default function ValueProps({ cards = SAMPLE_CARDS, onCta }) {
  return (
    <section className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 py-10">
      {/* Heading */}
      <div className="text-center">
        <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-emerald-700">
          Why Hitam EdgeLab?
        </h2>
        <p className="mt-1 text-sm text-gray-500">Value Propositions</p>
      </div>

      {/* Cards */}v
      <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
        {cards.map((c, i) => (
          <Card key={i} {...c} />
        ))}
      </div>

      {/* CTA */}
      <div className="mt-8 flex justify-center">
        <button
          onClick={onCta}
          className="inline-flex items-center rounded-full border border-emerald-500/30 bg-emerald-600/90 px-6 py-2 text-sm font-semibold text-white shadow hover:bg-emerald-600 focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500/60"
        >
          Discover Our Work
        </button>
      </div>
    </section>
  );
}
