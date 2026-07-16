"use client";

const stats = [
  {
    number: "15+",
    label: "Years Experience",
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
    <div className="grid grid-cols-1 gap-5 sm:grid-cols-3">
      {stats.map((stat) => (
        <div
          key={stat.label}
          className="
            group
            rounded-[24px]
            border
            border-[#D4AF37]/20
            bg-white
            px-8
            py-8
            transition-all
            duration-300
            hover:-translate-y-2
            hover:border-[#D4AF37]/50
            hover:shadow-[0_25px_60px_rgba(0,0,0,0.08)]
          "
        >
          <h3
            className="
              text-4xl
              font-bold
              text-[#C8A247]
              transition-transform
              duration-300
              group-hover:scale-105
            "
          >
            {stat.number}
          </h3>

          <div
            className="
              mt-5
              h-px
              w-10
              bg-[#D4AF37]/40
            "
          />

          <p
            className="
              mt-5
              text-[15px]
              font-medium
              leading-7
              text-[#555]
            "
          >
            {stat.label}
          </p>
        </div>
      ))}
    </div>
  );
}