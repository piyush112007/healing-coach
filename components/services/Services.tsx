"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";

const servicesData = [
  {
    id: 1,
    name: "Reiki Healing",
    description: "A deeply relaxing, hands-on healing technique that channels universal life force energy to restore physical, mental, and emotional balance.",
    image: "/images/Services/Reiki Healing.png",
  },
  {
    id: 2,
    name: "Tarot Divination",
    description: "Gain clarity and insight into your life's path, relationships, and decisions through intuitive tarot card readings.",
    image: "/images/Services/Tarrot.png",
  },
  {
    id: 3,
    name: "Spiritual Mentorship",
    description: "Personalized guidance to help you navigate your spiritual awakening, overcome blockages, and connect with your higher self.",
    image: "/images/Services/Spiritual Mentorship.png",
  }
];

export default function Services() {
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prevIndex) => (prevIndex + 1) % servicesData.length);
    }, 5000); // Change every 5 seconds
    return () => clearInterval(interval);
  }, []);

  const currentService = servicesData[currentIndex];

  return (
    <section
      id="services"
      className="relative overflow-hidden bg-[#07111C]"
      style={{ paddingTop: '8rem', paddingBottom: '8rem' }}
    >
      {/* Background Glow */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute left-1/2 top-1/2 h-[900px] w-[900px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#D4AF37]/5 blur-[180px]" />
      </div>

      <div className="relative z-10 mx-auto px-6 sm:px-12 md:px-16 xl:px-20" style={{ maxWidth: '1440px' }}>
        <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-24">

          {/* Left - Content */}
          <div className="flex flex-col justify-center lg:items-start items-center text-center lg:text-left h-full min-h-[400px] order-2 lg:order-1 w-full">
            <div className="flex-1 flex flex-col justify-center w-full services-text-container">
              <AnimatePresence mode="wait">
                <motion.div
                  key={currentService.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -20 }}
                  transition={{ duration: 0.5 }}
                  className="flex flex-col gap-4 lg:gap-6"
                >
                  <h2 className="font-serif text-white tracking-wide services-title">
                    {currentService.name}
                  </h2>
                  <p className="text-gray-300 leading-relaxed services-desc">
                    {currentService.description}
                  </p>
                </motion.div>
              </AnimatePresence>

              {/* Action Area - CTA & Indicators */}
              <div className="flex flex-col lg:items-start items-center" style={{ marginTop: '2rem', gap: '2rem' }}>
                <style>{`
                  .services-text-container {
                    max-width: 100%;
                    padding-left: 0;
                  }
                  .services-title {
                    font-size: 2.75rem;
                    line-height: 1.1;
                  }
                  .services-desc {
                    font-size: 1rem;
                    padding: 0 1rem;
                  }
                  .chakra-bg {
                    width: 320px;
                    height: 320px;
                  }
                  .chakra-img-container {
                    width: 220px;
                    height: 220px;
                  }
                  .service-cta-btn {
                    background-color: black;
                    border: 3px solid #D4AF37;
                    color: #D4AF37;
                    padding: 0.8rem 2.5rem;
                    font-size: 1.1rem;
                    font-weight: 500;
                    text-transform: uppercase;
                    transition: all 0.3s ease;
                    cursor: pointer;
                  }
                  .service-cta-btn:hover {
                    background-color: #D4AF37;
                    color: black;
                  }
                  @media (min-width: 1024px) {
                    .services-text-container {
                      max-width: 36rem;
                      padding-left: 4rem;
                    }
                    .services-title {
                      font-size: 4.5rem;
                    }
                    .services-desc {
                      font-size: 1.25rem;
                      padding: 0;
                    }
                    .chakra-bg {
                      width: 450px;
                      height: 450px;
                    }
                    .chakra-img-container {
                      width: 300px;
                      height: 300px;
                    }
                    .service-cta-btn {
                      padding: 1rem 3rem;
                      font-size: 1.25rem;
                    }
                  }
                `}</style>
                {/* CTA Button */}
                <button className="service-cta-btn">
                  Contact us
                </button>

                {/* Carousel Indicators */}
                <div className="flex gap-2">
                  {servicesData.map((_, index) => (
                    <button
                      key={index}
                      onClick={() => setCurrentIndex(index)}
                      className={`h-2 rounded-full transition-all duration-500 ${index === currentIndex ? "w-8 bg-[#D4AF37]" : "w-2 bg-[#D4AF37]/30 hover:bg-[#D4AF37]/60"
                        }`}
                      aria-label={`Go to slide ${index + 1}`}
                    />
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Right - Visuals */}
          <div className="relative flex justify-center items-center order-1 lg:order-2 mt-8 lg:mt-0">
            {/* Rotating Chakra Background */}
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ repeat: Infinity, duration: 20, ease: "linear" }}
              className="absolute rounded-full overflow-hidden opacity-50 chakra-bg border-2 border-[#D4AF37]"
            >
              <Image
                src="/images/Crystals/Chakra.jpg"
                alt="Chakra Mandala"
                fill
                sizes="(max-width: 768px) 350px, 450px"
                className="object-cover"
              />
            </motion.div>

            {/* Service Image Carousel */}
            <div className="relative z-10 chakra-img-container">
              <AnimatePresence mode="wait">
                <motion.div
                  key={currentService.id}
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.8 }}
                  transition={{ duration: 0.5 }}
                  className="relative w-full h-full"
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={currentService.image}
                    alt={currentService.name}
                    className="object-contain w-full h-full drop-shadow-2xl"
                  />
                </motion.div>
              </AnimatePresence>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
