"use client";

import React from "react";
import { motion } from "framer-motion";
import { Activity, ShieldCheck, Zap, Cpu, Database } from "lucide-react";

export function HeroAbstractSystem() {
  return (
    <div className="relative w-full aspect-square max-w-[540px] mx-auto flex items-center justify-center">
      {/* Background Ambient Glow */}
      <div className="absolute inset-0 bg-gradient-to-tr from-accent/10 via-transparent to-primary/5 rounded-full blur-3xl opacity-60 animate-pulse-slow" />

      {/* SVG Canvas for Connecting Nodes & Paths */}
      <svg
        className="absolute inset-0 w-full h-full pointer-events-none"
        viewBox="0 0 500 500"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        {/* Curved Connection Line 1 */}
        <motion.path
          d="M 120 180 C 220 120, 280 240, 380 180"
          stroke="url(#gradient-line-1)"
          strokeWidth="1.5"
          strokeDasharray="4 4"
          initial={{ pathLength: 0, opacity: 0 }}
          animate={{ pathLength: 1, opacity: 0.6 }}
          transition={{ duration: 2.5, ease: "easeInOut" }}
        />

        {/* Curved Connection Line 2 */}
        <motion.path
          d="M 140 320 C 250 380, 320 220, 360 320"
          stroke="url(#gradient-line-2)"
          strokeWidth="1.5"
          initial={{ pathLength: 0, opacity: 0 }}
          animate={{ pathLength: 1, opacity: 0.4 }}
          transition={{ duration: 3, delay: 0.5, ease: "easeInOut" }}
        />

        {/* Stationary Pulsing Path Anchor Nodes */}
        <circle cx="120" cy="180" r="4" fill="#0057FF" className="animate-ping opacity-75" />
        <circle cx="380" cy="180" r="4" fill="#0057FF" />
        <circle cx="140" cy="320" r="3" fill="#0057FF" />
        <circle cx="360" cy="320" r="3.5" fill="#0057FF" />

        <defs>
          <linearGradient id="gradient-line-1" x1="0" y1="0" x2="500" y2="500" gradientUnits="userSpaceOnUse">
            <stop stopColor="#0057FF" stopOpacity="0.8" />
            <stop offset="1" stopColor="#0057FF" stopOpacity="0.2" />
          </linearGradient>
          <linearGradient id="gradient-line-2" x1="500" y1="0" x2="0" y2="500" gradientUnits="userSpaceOnUse">
            <stop stopColor="#0057FF" stopOpacity="0.6" />
            <stop offset="1" stopColor="#0057FF" stopOpacity="0.3" />
          </linearGradient>
        </defs>
      </svg>

      {/* Central Core Engine Node */}
      <motion.div
        initial={{ scale: 0.8, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
        className="relative z-20 w-32 h-32 rounded-3xl bg-white/90 dark:bg-[#111827]/90 border border-border/80 dark:border-gray-800 shadow-glow flex flex-col items-center justify-center p-4 backdrop-blur-xl"
      >
        <div className="w-12 h-12 rounded-2xl bg-primary dark:bg-accent text-white flex items-center justify-center shadow-md mb-2">
          <Activity className="w-6 h-6 text-accent dark:text-white animate-pulse" />
        </div>
        <span className="text-[11px] font-bold tracking-widest text-primary dark:text-white uppercase font-display">
          Pulse Core
        </span>
        <span className="text-[10px] text-emerald-600 dark:text-emerald-400 font-mono flex items-center gap-1 mt-0.5">
          <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-ping" />
          99.999%
        </span>
      </motion.div>

      {/* Floating Layer 1: Latency Card (Top Left) */}
      <motion.div
        animate={{
          y: [-8, 8, -8],
          rotate: [-1, 1, -1],
        }}
        transition={{
          duration: 6,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="absolute top-8 left-4 z-30 bg-white/90 dark:bg-[#111827]/90 border border-border dark:border-gray-800 p-3.5 rounded-2xl shadow-card backdrop-blur-md flex items-center gap-3"
      >
        <div className="w-9 h-9 rounded-xl bg-accent/10 text-accent flex items-center justify-center">
          <Zap className="w-4 h-4" />
        </div>
        <div>
          <p className="text-[11px] text-secondary dark:text-gray-400 font-medium uppercase tracking-wider">Edge Latency</p>
          <p className="text-sm font-bold text-primary dark:text-white font-mono">1.2ms avg</p>
        </div>
      </motion.div>

      {/* Floating Layer 2: Security Token (Top Right) */}
      <motion.div
        animate={{
          y: [8, -8, 8],
          rotate: [1, -1, 1],
        }}
        transition={{
          duration: 7,
          repeat: Infinity,
          ease: "easeInOut",
          delay: 0.5,
        }}
        className="absolute top-12 right-2 z-30 bg-white/90 dark:bg-[#111827]/90 border border-border dark:border-gray-800 p-3.5 rounded-2xl shadow-card backdrop-blur-md flex items-center gap-3"
      >
        <div className="w-9 h-9 rounded-xl bg-emerald-50 dark:bg-emerald-950/40 text-emerald-600 dark:text-emerald-400 flex items-center justify-center border border-emerald-200 dark:border-emerald-800/40">
          <ShieldCheck className="w-4 h-4" />
        </div>
        <div>
          <p className="text-[11px] text-secondary dark:text-gray-400 font-medium uppercase tracking-wider">SOC2 Type II</p>
          <p className="text-xs font-semibold text-primary dark:text-white">Enforced & Active</p>
        </div>
      </motion.div>

      {/* Floating Layer 3: Throughput Metric (Bottom Left) */}
      <motion.div
        animate={{
          y: [6, -6, 6],
        }}
        transition={{
          duration: 5.5,
          repeat: Infinity,
          ease: "easeInOut",
          delay: 1,
        }}
        className="absolute bottom-10 left-6 z-30 bg-white/90 dark:bg-[#111827]/90 border border-border dark:border-gray-800 p-3.5 rounded-2xl shadow-card backdrop-blur-md flex items-center gap-3"
      >
        <div className="w-9 h-9 rounded-xl bg-primary dark:bg-accent text-white flex items-center justify-center">
          <Database className="w-4 h-4" />
        </div>
        <div>
          <p className="text-[11px] text-secondary dark:text-gray-400 font-medium uppercase tracking-wider">Event Flow</p>
          <p className="text-xs font-bold text-primary dark:text-white font-mono">4.2M events/sec</p>
        </div>
      </motion.div>

      {/* Floating Layer 4: Compute Node (Bottom Right) */}
      <motion.div
        animate={{
          y: [-6, 6, -6],
        }}
        transition={{
          duration: 6.5,
          repeat: Infinity,
          ease: "easeInOut",
          delay: 1.5,
        }}
        className="absolute bottom-8 right-6 z-30 bg-white/90 dark:bg-[#111827]/90 border border-border dark:border-gray-800 p-3.5 rounded-2xl shadow-card backdrop-blur-md flex items-center gap-3"
      >
        <div className="w-9 h-9 rounded-xl bg-bg-subtle dark:bg-gray-800 text-primary dark:text-white flex items-center justify-center border border-border dark:border-gray-700">
          <Cpu className="w-4 h-4 text-accent" />
        </div>
        <div>
          <p className="text-[11px] text-secondary dark:text-gray-400 font-medium uppercase tracking-wider">Cluster State</p>
          <p className="text-xs font-semibold text-primary dark:text-white">Zero Cold Starts</p>
        </div>
      </motion.div>

      {/* Slow Moving Particles */}
      {[
        { top: "25%", left: "40%", delay: 0 },
        { top: "65%", left: "30%", delay: 1 },
        { top: "35%", left: "75%", delay: 2 },
        { top: "75%", left: "70%", delay: 1.5 },
      ].map((p, i) => (
        <motion.div
          key={i}
          className="absolute w-2 h-2 rounded-full bg-accent/40 blur-[1px]"
          style={{ top: p.top, left: p.left }}
          animate={{
            scale: [1, 1.8, 1],
            opacity: [0.3, 0.8, 0.3],
          }}
          transition={{
            duration: 4,
            repeat: Infinity,
            delay: p.delay,
            ease: "easeInOut",
          }}
        />
      ))}
    </div>
  );
}
