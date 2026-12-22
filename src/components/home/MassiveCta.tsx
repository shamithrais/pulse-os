"use client";

import React from "react";
import Link from "next/link";
import { Button } from "@/components/ui/Button";
import { ArrowRight, Activity } from "lucide-react";

export function MassiveCta() {
  return (
    <section className="py-32 px-4 sm:px-8 max-w-7xl mx-auto text-center">
      <div className="relative rounded-3xl bg-primary text-white p-12 sm:p-20 overflow-hidden shadow-card">
        {/* Subtle background glow */}
        <div className="absolute top-0 right-0 w-96 h-96 bg-accent/20 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-accent/10 rounded-full blur-3xl pointer-events-none" />

        <div className="relative z-10 max-w-3xl mx-auto space-y-8">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/10 text-white text-xs font-semibold uppercase tracking-wider font-display">
            <Activity className="w-4 h-4 text-accent" /> READY FOR PRODUCTION DEPLOYMENT
          </div>

          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-bold font-display tracking-tight leading-tight">
            Build faster. Scale smarter.
          </h2>

          <p className="text-white/80 text-lg sm:text-xl max-w-2xl mx-auto leading-relaxed">
            Deploy PulseOS in less than five minutes and experience microsecond infrastructure performance today.
          </p>

          <div className="pt-4 flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link href="/contact">
              <Button variant="accent" size="lg" icon magnetic>
                Request Enterprise Trial
              </Button>
            </Link>
            <Link href="/platform">
              <Button variant="secondary" size="lg">
                Explore Platform Architecture
              </Button>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
