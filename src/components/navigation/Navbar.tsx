"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/Button";
import { ThemeToggle } from "@/components/ui/ThemeToggle";
import { Menu, X, Activity, ArrowUpRight } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

const NAV_LINKS = [
  { name: "Home", href: "/" },
  { name: "Platform", href: "/platform" },
  { name: "Pricing", href: "/pricing" },
  { name: "Contact", href: "/contact" },
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header
      className={cn(
        "fixed top-0 left-0 right-0 z-50 transition-all duration-300 py-4 px-4 sm:px-8",
        scrolled ? "glass-header py-3.5 shadow-subtle" : "bg-transparent"
      )}
    >
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        {/* Logo Left */}
        <Link
          href="/"
          className="flex items-center gap-2.5 text-primary dark:text-white font-display font-bold text-xl tracking-tight focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent rounded-md group"
          aria-label="PulseOS Home"
        >
          <div className="w-8 h-8 rounded-lg bg-primary dark:bg-accent flex items-center justify-center text-white transition-transform duration-300 group-hover:scale-105 shadow-sm">
            <Activity className="w-4 h-4 text-accent dark:text-white" />
          </div>
          <span className="flex items-center font-display">
            Pulse<span className="text-secondary dark:text-gray-400 font-normal ml-0.5">OS</span>
          </span>
        </Link>

        {/* Menu Center (Desktop) */}
        <nav className="hidden md:flex items-center gap-1 bg-white/80 dark:bg-[#111827]/80 border border-border dark:border-gray-800 px-3 py-1.5 rounded-full shadow-subtle backdrop-blur-md">
          {NAV_LINKS.map((link) => {
            const isActive = pathname === link.href;
            return (
              <Link
                key={link.name}
                href={link.href}
                className={cn(
                  "relative px-4 py-1.5 text-sm font-medium transition-colors duration-200 rounded-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent",
                  isActive ? "text-primary dark:text-white font-semibold" : "text-secondary dark:text-gray-400 hover:text-primary dark:hover:text-white"
                )}
              >
                {isActive && (
                  <motion.div
                    layoutId="nav-active"
                    className="absolute inset-0 bg-bg-subtle dark:bg-gray-800 rounded-full -z-10"
                    transition={{ type: "spring", stiffness: 380, damping: 30 }}
                  />
                )}
                {link.name}
              </Link>
            );
          })}
        </nav>

        {/* CTA Right (Desktop) */}
        <div className="hidden md:flex items-center gap-3">
          <ThemeToggle />
          <Link
            href="/pricing"
            className="text-sm font-medium text-secondary dark:text-gray-400 hover:text-primary dark:hover:text-white transition-colors px-3 py-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent rounded-md"
          >
            Sign In
          </Link>
          <Link href="/contact">
            <Button variant="primary" size="sm" magnetic>
              Request Access
            </Button>
          </Link>
        </div>

        {/* Mobile Controls */}
        <div className="flex md:hidden items-center gap-2">
          <ThemeToggle />
          <button
            type="button"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-expanded={mobileMenuOpen}
            aria-label="Toggle Navigation Menu"
            className="p-2 rounded-lg text-primary dark:text-white border border-border dark:border-gray-700 hover:bg-bg-subtle dark:hover:bg-gray-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer Navigation */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25, ease: "easeInOut" }}
            className="md:hidden border-b border-border dark:border-gray-800 bg-white/95 dark:bg-[#111827]/95 backdrop-blur-xl px-6 py-6 mt-3 rounded-2xl shadow-card overflow-hidden"
          >
            <nav className="flex flex-col gap-4">
              {NAV_LINKS.map((link) => (
                <Link
                  key={link.name}
                  href={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className="text-lg font-medium text-primary dark:text-white hover:text-accent flex items-center justify-between py-2 border-b border-border/50 dark:border-gray-800/50 font-display"
                >
                  {link.name}
                  <ArrowUpRight className="w-4 h-4 text-secondary dark:text-gray-500" />
                </Link>
              ))}
              <div className="flex flex-col gap-3 pt-3">
                <Link href="/contact" onClick={() => setMobileMenuOpen(false)}>
                  <Button variant="primary" size="md" className="w-full">
                    Request Access
                  </Button>
                </Link>
                <Link href="/pricing" onClick={() => setMobileMenuOpen(false)}>
                  <Button variant="secondary" size="md" className="w-full">
                    Sign In
                  </Button>
                </Link>
              </div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
