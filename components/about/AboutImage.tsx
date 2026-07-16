"use client";

import Image from "next/image";

export default function AboutImage() {
  return (
    <div className="relative flex justify-end">

    <Image
  src="/images/about/about.jpg"
  alt="Bhanupriya Healing Coach"
  width={760}
  height={950}
  priority
  className="
    relative
    z-10
    w-full
    max-w-[760px]
    rounded-[36px]
    object-cover
    shadow-[0_45px_120px_rgba(0,0,0,.45)]
    transition-all
    duration-700
    hover:scale-[1.02]
  "
/>

    </div>
  );
}