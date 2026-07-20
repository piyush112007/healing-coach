"use client";

import { motion } from "framer-motion";
import { useState } from "react";
import Image from "next/image";

export default function ChakraMandala({ className = "", style = {}, onClick }: { className?: string, style?: React.CSSProperties, onClick?: () => void }) {
  const [rotationAngle, setRotationAngle] = useState(0);
  const [isAnimating, setIsAnimating] = useState(false);

  const handleClick = () => {
    if (isAnimating) return;
    
    setIsAnimating(true);
    setRotationAngle((prev) => prev + 90);
    if (onClick) {
      onClick();
    }
  };

  return (
    <div className={`flex justify-start ${className}`} style={style}>
      <motion.div
        onClick={handleClick}
        animate={{ rotate: rotationAngle }}
        transition={{
          type: "tween",
          ease: "linear",
          duration: 0.7,
        }}
        onAnimationComplete={() => setIsAnimating(false)}
        className="cursor-pointer w-full h-full"
      >
        <Image
          src="/images/Chakra-Photoroom.png"
          alt="Chakra Mandala"
          width={900}
          height={900}
          className="w-full h-full object-contain drop-shadow-2xl"
          priority
        />
      </motion.div>
    </div>
  );
}
