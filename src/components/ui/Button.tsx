"use client";

import React, { useRef, useState } from "react";
import { cn } from "@/lib/utils";
import { ArrowRight, Loader2 } from "lucide-react";

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "secondary" | "outline" | "accent" | "ghost";
  size?: "sm" | "md" | "lg";
  icon?: boolean;
  isLoading?: boolean;
  magnetic?: boolean;
}

export function Button({
  children,
  className,
  variant = "primary",
  size = "md",
  icon = false,
  isLoading = false,
  magnetic = false,
  disabled,
  ...props
}: ButtonProps) {
  const btnRef = useRef<HTMLButtonElement>(null);
  const [position, setPosition] = useState({ x: 0, y: 0 });

  const handleMouseMove = (e: React.MouseEvent<HTMLButtonElement>) => {
    if (!magnetic || !btnRef.current) return;
    const { left, top, width, height } = btnRef.current.getBoundingClientRect();
    const x = (e.clientX - (left + width / 2)) * 0.15;
    const y = (e.clientY - (top + height / 2)) * 0.15;
    setPosition({ x, y });
  };

  const handleMouseLeave = () => {
    if (!magnetic) return;
    setPosition({ x: 0, y: 0 });
  };

  const baseStyles =
    "inline-flex items-center justify-center font-medium transition-all duration-300 ease-out focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 disabled:opacity-50 disabled:pointer-events-none active:scale-[0.98]";

  const variants = {
    primary:
      "bg-primary dark:bg-white text-white dark:text-[#0B0F17] hover:bg-primary-hover dark:hover:bg-gray-200 shadow-subtle rounded-full border border-primary dark:border-white",
    secondary:
      "bg-white dark:bg-[#161D2A] text-primary dark:text-gray-200 border border-border dark:border-gray-700 hover:border-primary/40 dark:hover:border-gray-500 hover:bg-bg-subtle dark:hover:bg-gray-800 shadow-subtle rounded-full",
    accent:
      "bg-accent text-white hover:bg-accent-hover shadow-glow rounded-full border border-accent",
    outline:
      "bg-transparent text-primary dark:text-gray-200 border border-border dark:border-gray-700 hover:border-primary dark:hover:border-gray-500 rounded-full hover:bg-white dark:hover:bg-gray-800",
    ghost:
      "bg-transparent text-secondary dark:text-gray-400 hover:text-primary dark:hover:text-white hover:bg-black/5 dark:hover:bg-white/5 rounded-lg",
  };

  const sizes = {
    sm: "text-xs px-3.5 py-1.5 gap-1.5",
    md: "text-sm px-5 py-2.5 gap-2",
    lg: "text-base px-7 py-3.5 gap-2.5 font-semibold",
  };

  return (
    <button
      ref={btnRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{
        transform: magnetic ? `translate3d(${position.x}px, ${position.y}px, 0)` : undefined,
      }}
      className={cn(baseStyles, variants[variant], sizes[size], className)}
      disabled={disabled || isLoading}
      {...props}
    >
      {isLoading ? (
        <Loader2 className="w-4 h-4 animate-spin text-current" />
      ) : (
        <>
          {children}
          {icon && (
            <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />
          )}
        </>
      )}
    </button>
  );
}
