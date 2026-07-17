"use client";

const stats = [
  {
    number: "15+",
    label: "Years of Experience",
  },
  {
    number: "5000+",
    label: "Lives Guided",
  },
  {
    number: "100%",
    label: "Personalized Healing",
  },
];

export default function AboutStats() {
  return (
    <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
      {stats.map((stat) => (
        <div
          key={stat.label}
          className="
            group
            relative
            overflow-hidden
            rounded-3xl
            border
            border-white/10
            bg-white/[0.04]
            backdrop-blur-xl
            px-8
            py-10
            transition-all
            duration-500
            hover:-translate-y-2
            hover:border-[#D4AF37]/40
            hover:bg-white/[0.06]
            hover:shadow-[0_30px_70px_rgba(0,0,0,0.35)]
          "
        >
          {/* Gold Glow */}
          <div
            className="
              absolute
              -right-16
              -top-16
              h-36
              w-36
              rounded-full
              bg-[#D4AF37]/10
              blur-3xl
              transition-all
              duration-500
              group-hover:bg-[#D4AF37]/20
            "
          />

          {/* Number */}
          <h3
            className="
              relative
              text-5xl
              font-bold
              text-[#D4AF37]
              transition-transform
              duration-500
              group-hover:scale-105
            "
          >
            {stat.number}
          </h3>

          {/* Divider */}
          <div className="mt-6 h-[2px] w-14 rounded-full bg-[#D4AF37]/60 transition-all duration-500 group-hover:w-20" />

          {/* Label */}
          <p
            className="
              mt-6
              text-base
              font-medium
              leading-7
              tracking-wide
              text-white/75
            "
          >
            {stat.label}
          </p>
        </div>
      ))}
    </div>
  );
}
