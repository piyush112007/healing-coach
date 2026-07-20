"use client";

import Link from "next/link";

interface CTAButtonProps {
  text: string;
  href: string;
  variant?: "primary";
}

export default function CTAButton({
  text,
  href,
}: CTAButtonProps) {
  return (
    <Link
      href={href}
      className="
        inline-flex
        items-center
        justify-center
        rounded-full
        bg-[#D4AF37]
        px-8
        py-4
        text-[14px]
        font-semibold
        uppercase
        tracking-[0.12em]
        text-[#111]
        transition-all
        duration-300
        hover:-translate-y-1
        hover:bg-[#E7C86E]
        hover:shadow-[0_18px_45px_rgba(212,175,55,0.35)]
      "
    >
      {text}
    </Link>
  );
}
