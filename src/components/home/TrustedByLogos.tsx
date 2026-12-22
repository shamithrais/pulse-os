"use client";

import React from "react";

const LOGOS = [
  { name: "Acme Corp", mark: "ACME" },
  { name: "HyperScale", mark: "HYPERSCALE" },
  { name: "Vanguard Dev", mark: "VANGUARD" },
  { name: "Nexus Quantum", mark: "NEXUS" },
  { name: "Linear Systems", mark: "LINEARIS" },
  { name: "Aura Stack", mark: "AURA" },
  { name: "Kinetics", mark: "KINETICS" },
  { name: "Starlight Labs", mark: "STARLIGHT" },
];

export function TrustedByLogos() {
  return (
    <section className="py-16 border-y border-border dark:border-gray-800 bg-white dark:bg-[#0D1117] overflow-hidden" aria-label="Trusted by industry leaders">
      <div className="max-w-7xl mx-auto px-4 text-center mb-8">
        <p className="text-xs font-semibold uppercase tracking-widest text-secondary dark:text-gray-500 font-display">
          POWERING INFRASTRUCTURE FOR THE WORLD&apos;S HIGHEST-THROUGHPUT TEAMS
        </p>
      </div>

      <div className="relative w-full flex overflow-x-hidden group">
        {/* Left/Right Fading Gradients */}
        <div className="absolute left-0 top-0 bottom-0 w-24 bg-gradient-to-r from-white dark:from-[#0D1117] to-transparent z-10 pointer-events-none" />
        <div className="absolute right-0 top-0 bottom-0 w-24 bg-gradient-to-l from-white dark:from-[#0D1117] to-transparent z-10 pointer-events-none" />

        {/* Marquee Track */}
        <div className="flex animate-marquee group-hover:[animation-play-state:paused] whitespace-nowrap gap-12 sm:gap-20">
          {[...LOGOS, ...LOGOS, ...LOGOS].map((logo, index) => (
            <div
              key={`${logo.name}-${index}`}
              className="flex items-center gap-2 text-secondary/60 dark:text-gray-500 hover:text-primary dark:hover:text-white transition-colors cursor-pointer"
            >
              <div className="w-5 h-5 rounded bg-secondary/20 dark:bg-gray-700 flex items-center justify-center text-[10px] font-bold text-primary dark:text-white font-mono">
                {logo.mark[0]}
              </div>
              <span className="font-display font-bold text-lg tracking-wider text-secondary/80 dark:text-gray-400 hover:text-primary dark:hover:text-white transition-colors">
                {logo.mark}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
