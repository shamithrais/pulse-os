"use client";

import React from "react";
import { motion } from "framer-motion";

export function MobileFloatingOrbs() {
  return (
    <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden block md:hidden">
      {/* Orb 1: Deep Blue Glow Top Left */}
      <motion.div
        animate={{
          x: [0, 80, -40, 0],
          y: [0, -100, 60, 0],
          scale: [1, 1.3, 0.9, 1],
        }}
        transition={{
          duration: 18,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="absolute -top-20 -left-20 w-72 h-72 rounded-full bg-accent/25 blur-3xl opacity-70"
      />

      {/* Orb 2: Emerald Glow Center Right */}
      <motion.div
        animate={{
          x: [0, -90, 50, 0],
          y: [0, 120, -80, 0],
          scale: [1, 1.2, 0.8, 1],
        }}
        transition={{
          duration: 22,
          repeat: Infinity,
          ease: "easeInOut",
          delay: 2,
        }}
        className="absolute top-1/3 -right-24 w-80 h-80 rounded-full bg-emerald-500/20 blur-3xl opacity-60"
      />

      {/* Orb 3: Accent Glow Bottom */}
      <motion.div
        animate={{
          x: [0, 60, -80, 0],
          y: [0, -80, 100, 0],
          scale: [1, 1.4, 1],
        }}
        transition={{
          duration: 25,
          repeat: Infinity,
          ease: "easeInOut",
          delay: 4,
        }}
        className="absolute bottom-10 left-10 w-72 h-72 rounded-full bg-accent/20 blur-3xl opacity-65"
      />
    </div>
  );
}
