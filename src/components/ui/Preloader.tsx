"use client";

import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Activity } from "lucide-react";

export function Preloader() {
  const [loading, setLoading] = useState(true);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(timer);
          setTimeout(() => setLoading(false), 300);
          return 100;
        }
        return prev + Math.floor(Math.random() * 18) + 12;
      });
    }, 90);

    return () => clearInterval(timer);
  }, []);

  return (
    <AnimatePresence>
      {loading && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.5, ease: "easeInOut" } }}
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-white text-primary dark:bg-[#0B0F17] dark:text-white"
        >
          <div className="flex flex-col items-center space-y-6 max-w-xs text-center">
            {/* Animated Pulse Logo */}
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: [0.9, 1.1, 1], opacity: 1 }}
              transition={{ duration: 0.8, repeat: Infinity, repeatType: "mirror" }}
              className="w-14 h-14 rounded-2xl bg-primary text-white flex items-center justify-center shadow-card border border-border/40 dark:bg-white dark:text-primary"
            >
              <Activity className="w-7 h-7 text-accent" />
            </motion.div>

            {/* Title & Progress Text */}
            <div className="space-y-1">
              <h1 className="text-xl font-bold font-display tracking-tight flex items-center justify-center gap-1">
                Pulse<span className="text-accent">OS</span>
              </h1>
              <p className="text-xs font-mono text-secondary">
                Initializing Edge Core Engine... {progress}%
              </p>
            </div>

            {/* Sleek Progress Bar */}
            <div className="w-48 h-1 rounded-full bg-border overflow-hidden relative">
              <motion.div
                className="h-full bg-accent"
                initial={{ width: "0%" }}
                animate={{ width: `${progress}%` }}
                transition={{ duration: 0.1 }}
              />
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
