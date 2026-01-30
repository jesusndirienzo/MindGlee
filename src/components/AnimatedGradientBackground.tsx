"use client";

import React from "react";
import { motion } from "motion/react";

interface AnimatedGradientBackgroundProps {
  children: React.ReactNode;
  className?: string;
}

export default function AnimatedGradientBackground({
  children,
  className = "",
}: AnimatedGradientBackgroundProps) {
  return (
    <div className={`relative min-h-screen overflow-hidden ${className}`}>
      <motion.div
        className="absolute inset-0 -z-10"
        style={{
          backgroundImage: "url('/gradients/mesh-gradient.svg')",
          backgroundSize: "150%",
          backgroundPosition: "center",
          backgroundRepeat: "no-repeat",
        }}
        animate={{
          backgroundPosition: ["0% 50%", "100% 50%", "0% 50%"],
          scale: [1, 1, 1],
        }}
        transition={{
          duration: 20,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      />

      <div className="relative z-10">{children}</div>
    </div>
  );
}
