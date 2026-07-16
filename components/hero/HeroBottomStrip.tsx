"use client";

import Image from "next/image";

const items = [
  {
    title: "Reiki Healing",
    subtitle: "Energy Balance",
    image: "/images/hero/reiki.jpg",
  },
  {
    title: "Tarot Reading",
    subtitle: "Life Guidance",
    image: "/images/hero/tarot.jpg",
  },
  {
    title: "Meditation",
    subtitle: "Inner Peace",
    image: "/images/hero/meditation.jpg",
  },
  {
    title: "Crystal Healing",
    subtitle: "Positive Energy",
    image: "/images/hero/crystal.jpg",
  },
  {
    title: "Retreats",
    subtitle: "Transform Your Life",
    image: "/images/hero/retreat.jpg",
  },
];

export default function HeroBottomStrip() {
  return (
    <div className="absolute bottom-0 left-0 z-30 hidden w-full lg:block">

      <div className="mx-auto flex max-w-[1700px] gap-5 px-10 pb-8">

        {items.map((item) => (
          <div
            key={item.title}
            className="
              group
              relative
              h-[180px]
              flex-1
              overflow-hidden
              rounded-2xl
              bg-black
              cursor-pointer
            "
          >

            <Image
              src={item.image}
              alt={item.title}
              fill
              className="
                object-cover
                transition-transform
                duration-700
                group-hover:scale-110
              "
            />

            <div className="absolute inset-0 bg-gradient-to-t from-black via-black/30 to-transparent" />

            <div className="absolute bottom-5 left-5">

              <p className="text-[11px] uppercase tracking-[0.3em] text-[#D4AF37]">
                {item.subtitle}
              </p>

              <h3 className="mt-2 text-xl font-semibold text-white">
                {item.title}
              </h3>

            </div>

          </div>
        ))}

      </div>

    </div>
  );
}