"use client";

import Image from "next/image";
import { FaYoutube } from "react-icons/fa";

const videos = [
  { id: "1k2D_Ro1nq0" },
  { id: "iK7E0sASD5Y" },
  { id: "87ikIPg7Xyk" },
  { id: "CuUtn2OoXOo" },
  { id: "s5-HWfOlcSs" },
  { id: "j4TaVXegmkQ" },
];

export default function HeroBottomStrip() {
  return (
    <div className="mx-auto w-full">
      <div
        className="
          flex
          gap-6
          overflow-x-auto
          px-10
          lg:px-14
          pb-6
          snap-x
          snap-mandatory
          scrollbar-hide
        "
      >
        {videos.map((video) => (
          <a
            key={video.id}
            href={`https://www.youtube.com/watch?v=${video.id}`}
            target="_blank"
            rel="noopener noreferrer"
            className="
              group
              relative
              h-[170px]
              w-[300px]
              flex-shrink-0
              snap-start
              overflow-hidden
              rounded-[22px]
              bg-[#111]
              shadow-[0_20px_50px_rgba(0,0,0,0.35)]
              transition-all
              duration-500
              hover:-translate-y-2
              hover:shadow-[0_30px_70px_rgba(0,0,0,0.45)]
            "
          >
            {/* Thumbnail */}
            <Image
              src={`https://img.youtube.com/vi/${video.id}/hqdefault.jpg`}
              alt="YouTube Video"
              fill
              unoptimized
              className="
                object-cover
                transition-transform
                duration-700
                group-hover:scale-105
              "
            />

            {/* Overlay */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent" />

            {/* Play Button */}
            <div className="absolute left-1/2 top-1/2 flex h-11 w-11 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-black/20 backdrop-blur-md border border-[#D4AF37] shadow-lg opacity-0 transition-all duration-300 group-hover:scale-110 group-hover:opacity-100">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="ml-0.5 h-4 w-4 text-[#D4AF37]"
                fill="currentColor"
                viewBox="0 0 20 20"
              >
                <path d="M6 4l10 6-10 6V4z" />
              </svg>
            </div>

            {/* YouTube Badge */}
            <div className="absolute right-3 top-3 flex h-7 w-7 items-center justify-center rounded-full bg-[#FF0000] text-white shadow-md">
              <FaYoutube size={16} />
            </div>
          </a>
        ))}
      </div>
    </div>
  );
}
