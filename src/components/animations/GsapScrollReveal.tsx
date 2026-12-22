"use client";

import React, { useEffect, useRef } from "react";
import { motion } from "framer-motion";
import gsap from "gsap";

interface GsapScrollRevealProps {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  direction?: "up" | "down" | "left" | "right";
}

export function GsapScrollReveal({
  children,
  className,
  delay = 0,
  direction = "up",
}: GsapScrollRevealProps) {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!containerRef.current) return;

    // Simple observer-based GSAP smooth reveal trigger
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            gsap.to(entry.target, {
              opacity: 1,
              y: 0,
              x: 0,
              duration: 0.8,
              delay,
              ease: "power3.out",
            });
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.15 }
    );

    const initialY = direction === "up" ? 40 : direction === "down" ? -40 : 0;
    const initialX = direction === "left" ? 40 : direction === "right" ? -40 : 0;

    gsap.set(containerRef.current, {
      opacity: 0,
      y: initialY,
      x: initialX,
    });

    observer.observe(containerRef.current);

    return () => observer.disconnect();
  }, [delay, direction]);

  return (
    <div ref={containerRef} className={className}>
      {children}
    </div>
  );
}
