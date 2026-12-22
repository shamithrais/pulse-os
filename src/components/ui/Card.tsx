import React from "react";
import { cn } from "@/lib/utils";

interface CardProps extends React.HTMLAttributes<HTMLDivElement> {
  hoverEffect?: boolean;
  glass?: boolean;
}

export function Card({ children, className, hoverEffect = true, glass = false, ...props }: CardProps) {
  return (
    <div
      className={cn(
        "rounded-2xl border border-border dark:border-gray-800 p-6 md:p-8 transition-all duration-300",
        glass ? "glass-card" : "bg-bg-card dark:bg-[#111827] shadow-subtle",
        hoverEffect && "hover:border-primary/20 dark:hover:border-gray-700 hover:shadow-card hover:-translate-y-1",
        className
      )}
      {...props}
    >
      {children}
    </div>
  );
}
