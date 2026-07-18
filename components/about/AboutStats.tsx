"use client";

import { BsCalendarEvent } from "react-icons/bs";
import { FiUsers } from "react-icons/fi";
import { GiLotus } from "react-icons/gi";

const stats = [
  {
    number: "15+",
    label: "Years Experience",
    icon: <BsCalendarEvent className="h-8 w-8 text-[#D4AF37] sm:h-10 sm:w-10" />
  },
  {
    number: "5000+",
    label: "Lives Guided",
    icon: <FiUsers className="h-8 w-8 text-[#D4AF37] sm:h-10 sm:w-10" />
  },
  {
    number: "100%",
    label: "Personalized Healing",
    icon: <GiLotus className="h-9 w-9 text-[#D4AF37] sm:h-11 sm:w-11" />
  },
];

export default function AboutStats() {
  return (
    <div className="grid grid-cols-1 gap-8 sm:gap-6 lg:grid-cols-3">
      {stats.map((stat) => (
        <div
          key={stat.label}
          className="
            group
            flex
            items-center
            gap-4
            rounded-[32px]
            border
            border-[#D4AF37]/30
            bg-[#040810]/50
            px-6
            py-6
            transition-all
            duration-300
            hover:border-[#D4AF37]/60
            hover:bg-[#040810]/80
            sm:gap-5
            md:px-8
          "
        >
          {/* Icon */}
          <div className="flex h-12 w-12 shrink-0 items-center justify-center transition-transform duration-300 group-hover:scale-110 sm:h-14 sm:w-14">
            {stat.icon}
          </div>

          {/* Text Content */}
          <div className="flex min-w-0 flex-col justify-center">
            <h3 className="text-3xl font-bold text-[#D4AF37] md:text-[34px]">
              {stat.number}
            </h3>
            <p className="mt-0.5 text-xs font-semibold tracking-wide text-white">
              {stat.label}
            </p>
          </div>
        </div>
      ))}
    </div>
  );
}
