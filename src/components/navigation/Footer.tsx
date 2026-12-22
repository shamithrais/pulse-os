"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Activity, ArrowRight, CheckCircle2 } from "lucide-react";
import { Button } from "@/components/ui/Button";

export function Footer() {
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (email.trim()) {
      setSubscribed(true);
      setEmail("");
    }
  };

  return (
    <footer className="bg-white dark:bg-[#0D1117] border-t border-border dark:border-gray-800 pt-16 pb-12 px-4 sm:px-8">
      <div className="max-w-7xl mx-auto">
        {/* Top Grid */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 pb-16 border-b border-border dark:border-gray-800">
          {/* Brand & Newsletter Column */}
          <div className="md:col-span-5 flex flex-col justify-between">
            <div>
              <Link href="/" className="flex items-center gap-2 text-primary dark:text-white font-display font-bold text-xl">
                <div className="w-8 h-8 rounded-lg bg-primary dark:bg-accent flex items-center justify-center text-white">
                  <Activity className="w-4 h-4 text-accent dark:text-white" />
                </div>
                <span>PulseOS</span>
              </Link>
              <p className="mt-4 text-secondary dark:text-gray-400 text-sm leading-relaxed max-w-sm">
                The intelligent infrastructure operating system. Engineered for high-throughput, low-latency enterprise revenue operations.
              </p>
            </div>

            <div className="mt-8">
              <h3 className="text-sm font-semibold text-primary dark:text-white uppercase tracking-wider mb-3">
                Subscribe to Engineering Intelligence
              </h3>
              {subscribed ? (
                <div className="flex items-center gap-2 text-emerald-600 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-800/40 px-4 py-3 rounded-xl text-sm font-medium">
                  <CheckCircle2 className="w-4 h-4" />
                  <span>You&apos;re subscribed to the quarterly update.</span>
                </div>
              ) : (
                <form onSubmit={handleSubscribe} className="flex flex-col sm:flex-row gap-2 max-w-md">
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="engineer@company.com"
                    required
                    suppressHydrationWarning
                    aria-label="Email address for newsletter"
                    className="flex-1 px-4 py-2.5 rounded-xl border border-border dark:border-gray-700 bg-bg-main dark:bg-[#161D2A] text-sm text-primary dark:text-white placeholder:text-secondary/60 dark:placeholder:text-gray-500 focus:outline-none focus:ring-2 focus:ring-accent focus:border-transparent transition-all"
                  />
                  <Button type="submit" variant="primary" size="md">
                    Join <ArrowRight className="w-4 h-4 ml-1" />
                  </Button>
                </form>
              )}
            </div>
          </div>

          {/* Links Column 1: Product */}
          <div className="md:col-span-2">
            <h4 className="text-sm font-semibold text-primary dark:text-white font-display mb-4 uppercase tracking-wider">
              Platform
            </h4>
            <ul className="space-y-3 text-sm">
              <li>
                <Link href="/platform" className="text-secondary dark:text-gray-400 hover:text-primary dark:hover:text-white transition-colors">
                  Architecture
                </Link>
              </li>
              <li>
                <Link href="/platform" className="text-secondary dark:text-gray-400 hover:text-primary dark:hover:text-white transition-colors">
                  Live Pipelines
                </Link>
              </li>
              <li>
                <Link href="/platform" className="text-secondary dark:text-gray-400 hover:text-primary dark:hover:text-white transition-colors">
                  Security & SOC2
                </Link>
              </li>
              <li>
                <Link href="/platform" className="text-secondary dark:text-gray-400 hover:text-primary dark:hover:text-white transition-colors">
                  Edge Engine
                </Link>
              </li>
              <li>
                <Link href="/pricing" className="text-secondary dark:text-gray-400 hover:text-primary dark:hover:text-white transition-colors">
                  Pricing Calculator
                </Link>
              </li>
            </ul>
          </div>

          {/* Links Column 2: Solutions */}
          <div className="md:col-span-2">
            <h4 className="text-sm font-semibold text-primary dark:text-white font-display mb-4 uppercase tracking-wider">
              Company
            </h4>
            <ul className="space-y-3 text-sm">
              <li>
                <Link href="/contact" className="text-secondary dark:text-gray-400 hover:text-primary dark:hover:text-white transition-colors">
                  About Us
                </Link>
              </li>
              <li>
                <Link href="/contact" className="text-secondary dark:text-gray-400 hover:text-primary dark:hover:text-white transition-colors">
                  Contact Sales
                </Link>
              </li>
              <li>
                <Link href="/contact" className="text-secondary dark:text-gray-400 hover:text-primary dark:hover:text-white transition-colors">
                  System Status
                </Link>
              </li>
              <li>
                <Link href="/pricing" className="text-secondary dark:text-gray-400 hover:text-primary dark:hover:text-white transition-colors">
                  Enterprise Support
                </Link>
              </li>
            </ul>
          </div>

          {/* Links Column 3: Legal */}
          <div className="md:col-span-3">
            <h4 className="text-sm font-semibold text-primary dark:text-white font-display mb-4 uppercase tracking-wider">
              Legal & Compliance
            </h4>
            <ul className="space-y-3 text-sm">
              <li>
                <Link href="/privacy" className="text-secondary dark:text-gray-400 hover:text-primary dark:hover:text-white transition-colors">
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link href="/terms" className="text-secondary dark:text-gray-400 hover:text-primary dark:hover:text-white transition-colors">
                  Terms of Service
                </Link>
              </li>
              <li>
                <Link href="/privacy" className="text-secondary dark:text-gray-400 hover:text-primary dark:hover:text-white transition-colors">
                  Security Disclosures
                </Link>
              </li>
              <li>
                <Link href="/terms" className="text-secondary dark:text-gray-400 hover:text-primary dark:hover:text-white transition-colors">
                  Cookie Preferences
                </Link>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Credits & Legal Requirement */}
        <div className="pt-8 flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-secondary dark:text-gray-500">
          <p>© {new Date().getFullYear()} PulseOS Technologies Inc. All rights reserved.</p>

          <div className="flex items-center gap-6">
            <a
              href="https://digitalheroesco.com"
              target="_blank"
              rel="noopener noreferrer"
              className="text-primary dark:text-gray-300 hover:text-accent font-medium transition-colors flex items-center gap-1 border-b border-primary/20 dark:border-gray-600 pb-0.5"
            >
              Built for Digital Heroes Training Task
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
