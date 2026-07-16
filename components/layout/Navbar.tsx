"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";

const navItems = [
  { label: "ABOUT", href: "#" },
  { label: "SERVICES", href: "#" },
  { label: "COURSES", href: "#" },
  { label: "TAROT", href: "#" },
  { label: "CRYSTALS", href: "#" },
  { label: "CONTACT", href: "#" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 40);
    };

    handleScroll();

    window.addEventListener("scroll", handleScroll);

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header
      className={`
        fixed
        inset-x-0
        top-0
        z-50
        transition-all
        duration-500
        ${
          scrolled
            ? "bg-[#07111C]/80 backdrop-blur-xl shadow-lg"
            : "bg-transparent"
        }
      `}
    >
      <nav className="mx-auto grid h-[68px] max-w-[1800px] grid-cols-12 items-center px-6 lg:px-10 xl:px-14">

        {/* Logo */}
        <div className="col-span-3">
          <Link href="/" className="inline-flex items-center">
            <Image
              src="/logo.png"
              alt="Bhanupriya Healing Coach"
              width={320}
              height={100}
              priority
              className="
                h-[76px]
                w-auto
                object-contain
                brightness-125
                transition-all
                duration-300
                hover:scale-105
              "
            />
          </Link>
        </div>

        {/* Navigation */}
        <div className="col-span-6 hidden justify-center lg:flex">
          <ul className="flex items-center gap-14">
            {navItems.map((item) => (
              <li key={item.label}>
                <Link
                  href={item.href}
                  className="
                    group
                    relative
                    text-[13px]
                    font-medium
                    uppercase
                    tracking-[0.30em]
                    text-white
                    transition-all
                    duration-300
                    hover:text-[#D4AF37]
                  "
                >
                  {item.label}

                  <span
                    className="
                      absolute
                      left-0
                      -bottom-2
                      h-px
                      w-0
                      bg-[#D4AF37]
                      transition-all
                      duration-300
                      group-hover:w-full
                    "
                  />
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Right Side */}
        <div className="col-span-3 hidden justify-end lg:flex">
          <div className="flex items-center gap-6">

            <Link
              href="#"
              className="
                text-[14px]
                font-medium
                text-white
                transition-all
                duration-300
                hover:text-[#D4AF37]
              "
            >
              Client Login
            </Link>

            <Link
              href="#"
              className="
                rounded-full
                bg-[#D4AF37]
                px-7
                py-3
                text-[14px]
                font-semibold
                text-black
                transition-all
                duration-300
                hover:-translate-y-1
                hover:bg-[#E7C86E]
                hover:shadow-[0_18px_45px_rgba(212,175,55,.35)]
              "
            >
              Book a Session
            </Link>

          </div>
        </div>

        {/* Mobile */}
        <div className="col-span-9 flex justify-end lg:hidden">
          <button
            aria-label="Open Menu"
            className="
              flex
              h-11
              w-11
              items-center
              justify-center
              rounded-full
              border
              border-white/20
              bg-white/10
              text-white
            "
          >
            ☰
          </button>
        </div>

      </nav>
    </header>
  );
}