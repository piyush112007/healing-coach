"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { FiMenu, FiX } from "react-icons/fi";

const navItems = [
  { label: "ABOUT", id: "about", href: "/about" },
  { label: "SERVICES", id: "services", href: "/#services" },
  { label: "COURSES", id: "courses", href: "/courses" },
  { label: "TAROT", id: "tarot", href: "/tarot" },
  { label: "CRYSTALS", id: "crystals", href: "/#crystals" },
  { label: "CONTACT", id: "contact", href: "/contact" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 40);
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll);

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <>
      <header
        className={`
          fixed
          inset-x-0
          top-0
          z-50
          transition-all
          duration-500
          ${scrolled || isMenuOpen
            ? "bg-[#0f171d]/90 backdrop-blur-xl shadow-lg"
            : "bg-transparent"
          }
        `}
      >
        <nav className="mx-auto flex h-[68px] max-w-[1800px] items-center justify-between px-6 lg:px-10 xl:px-14">

          {/* Logo */}
          <div className="flex-shrink-0">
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
          <div className="hidden lg:flex">
            <ul className="flex items-center gap-6 xl:gap-10 2xl:gap-14">
              {navItems.map((item) => {
                const isActive = pathname === `/${item.id}`;
                return (
                <li key={item.label}>
                  <Link
                    href={item.href}
                    className={`
                      group
                      relative
                      bg-transparent
                      text-[12px] xl:text-[13px]
                      font-medium
                      uppercase
                      tracking-[0.2em] xl:tracking-[0.30em]
                      transition-all
                      duration-300
                      ${isActive ? "text-[#D4AF37]" : "text-white hover:text-[#D4AF37]"}
                    `}
                  >
                    {item.label}
                    <span
                      className={`
                        absolute
                        left-0
                        -bottom-2
                        h-px
                        bg-[#D4AF37]
                        transition-all
                        duration-300
                        ${isActive ? "w-full" : "w-0 group-hover:w-full"}
                      `}
                    />
                  </Link>
                </li>
              )})}
            </ul>
          </div>

          {/* Right Side */}
          <div className="hidden lg:flex items-center gap-4 xl:gap-6">
            <Link
              href="#"
              className="
                group
                relative
                text-[12px] xl:text-[13px]
                font-medium
                uppercase
                tracking-[0.15em] xl:tracking-[0.2em]
                text-white
                transition-all
                duration-300
                hover:!text-[#D4AF37]
              "
            >
              Client Login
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

            <Link
              href="#"
              className="
                group
                relative
                px-4 xl:px-6
                py-2 xl:py-2.5
                text-[12px] xl:text-[13px]
                font-medium
                uppercase
                tracking-[0.15em] xl:tracking-[0.2em]
                text-white
                transition-all
                duration-300
                hover:!text-[#D4AF37]
              "
            >
              Book a Session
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
          </div>

          {/* Mobile Hamburger */}
          <div className="flex lg:hidden">
            <button
              onClick={() => setIsMenuOpen(true)}
              aria-label="Open Menu"
              className="
                flex
                items-center
                justify-center
                p-2
                text-white
                hover:text-[#D4AF37]
                transition-colors
              "
            >
              <FiMenu size={28} />
            </button>
          </div>

        </nav>
      </header>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="fixed inset-0 z-[60] bg-[#0f171d] lg:hidden flex flex-col h-screen overflow-y-auto"
          >
            {/* Overlay Header */}
            <div className="flex h-[68px] items-center justify-between px-6 shrink-0 mt-2">
              <Link href="/" onClick={() => setIsMenuOpen(false)} className="inline-flex items-center">
                <Image
                  src="/logo.png"
                  alt="Bhanupriya Healing Coach"
                  width={320}
                  height={100}
                  priority
                  className="h-[76px] w-auto object-contain brightness-125"
                />
              </Link>
              <button
                onClick={() => setIsMenuOpen(false)}
                aria-label="Close Menu"
                className="flex items-center justify-center p-2 text-white hover:text-[#D4AF37] transition-colors"
              >
                <FiX size={28} />
              </button>
            </div>

            <div className="flex flex-col items-center justify-center flex-1 gap-8 px-6 pb-20">
              {navItems.map((item) => {
                const isActive = pathname === `/${item.id}`;
                return (
                <Link
                  key={item.label}
                  href={item.href}
                  onClick={() => setIsMenuOpen(false)}
                  className={`
                    text-xl
                    font-medium
                    uppercase
                    tracking-widest
                    relative
                    ${isActive ? "text-[#D4AF37]" : "text-white hover:text-[#D4AF37]"}
                  `}
                >
                  {item.label}
                  {isActive && (
                    <span className="absolute left-0 -bottom-2 h-px w-full bg-[#D4AF37]" />
                  )}
                </Link>
              )})}

              <div className="mt-8 flex flex-col gap-6 items-center w-full max-w-sm">
                <Link
                  href="#"
                  onClick={() => setIsMenuOpen(false)}
                  className="
                    group
                    relative
                    text-lg
                    font-medium
                    uppercase
                    tracking-[0.2em]
                    text-white
                    hover:!text-[#D4AF37]
                  "
                >
                  Client Login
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

                <Link
                  href="#"
                  onClick={() => setIsMenuOpen(false)}
                  className="
                    group
                    relative
                    w-full
                    text-center
                    px-6
                    py-4
                    text-lg
                    font-medium
                    uppercase
                    tracking-[0.2em]
                    text-white
                    hover:!text-[#D4AF37]
                    transition-all
                    duration-300
                  "
                >
                  <span className="relative z-10">Book a Session</span>
                  <span
                    className="
                      absolute
                      left-1/2
                      -bottom-2
                      h-px
                      w-0
                      bg-[#D4AF37]
                      transition-all
                      duration-300
                      group-hover:w-1/2
                      -translate-x-1/2
                    "
                  />
                </Link>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}