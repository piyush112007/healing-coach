"use client";

import Image from "next/image";

const cards = [
  {
    title: "Reiki Healing",
    image: "/images/carousel/reiki.jpg",
  },
  {
    title: "Tarot Guidance",
    image: "/images/carousel/tarot.jpg",
  },
  {
    title: "Crystal Healing",
    image: "/images/carousel/crystal.jpg",
  },
  {
    title: "Meditation",
    image: "/images/carousel/meditation.jpg",
  },
  {
    title: "Healing Retreats",
    image: "/images/carousel/retreat.jpg",
  },
];

export default function HeroCarousel() {
  return (
    <div className="absolute bottom-8 left-1/2 z-30 hidden w-full max-w-[1450px] -translate-x-1/2 px-8 lg:block">

      <div className="flex items-center gap-6 overflow-x-auto pb-2">

        {cards.map((card) => (
          <div
            key={card.title}
            className="
              group
              relative
              h-[180px]
              min-w-[260px]
              overflow-hidden
              rounded-3xl
              bg-black
              shadow-2xl
              transition-all
              duration-500
              hover:-translate-y-2
            "
          >

            <Image
              src={card.image}
              alt={card.title}
              fill
              className="
                object-cover
                transition-transform
                duration-700
                group-hover:scale-110
              "
            />

            <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent" />

            <div className="absolute bottom-6 left-6">

              <p className="mb-2 text-[11px] uppercase tracking-[0.35em] text-[#D4AF37]">
                Featured
              </p>

              <h3 className="text-2xl font-semibold text-white">
                {card.title}
              </h3>

            </div>

          </div>
        ))}

      </div>

    </div>
  );
}
