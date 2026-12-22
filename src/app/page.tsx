import React from "react";
import Link from "next/link";
import { Button } from "@/components/ui/Button";
import { HeroAbstractSystem } from "@/components/hero/HeroAbstractSystem";
import { TrustedByLogos } from "@/components/home/TrustedByLogos";
import { FeatureShowcase } from "@/components/home/FeatureShowcase";
import { InteractiveDashboard } from "@/components/dashboard/InteractiveDashboard";
import { ComparisonSection } from "@/components/home/ComparisonSection";
import { CustomerStories } from "@/components/home/CustomerStories";
import { PricingSnapshot } from "@/components/home/PricingSnapshot";
import { FaqSection } from "@/components/home/FaqSection";
import { MassiveCta } from "@/components/home/MassiveCta";
import { JsonLd } from "@/components/seo/JsonLd";
import { ShieldCheck, Zap, Activity } from "lucide-react";

export const metadata = {
  title: "PulseOS | Intelligent Operating Infrastructure for Modern SaaS",
  description:
    "PulseOS provides unified microsecond event ingress, zero-latency execution, and autonomous self-healing for high-throughput enterprise applications.",
  openGraph: {
    title: "PulseOS | Intelligent Operating Infrastructure for Modern SaaS",
    description:
      "Build faster. Scale smarter. Deploy microsecond event ingress and autonomous self-healing infrastructure.",
    url: "https://pulseos.dev",
    siteName: "PulseOS",
    images: [{ url: "https://pulseos.dev/og-image.png", width: 1200, height: 630 }],
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "PulseOS | Intelligent Operating Infrastructure",
    description: "The intelligent operating infrastructure designed for modern engineering teams.",
  },
};

export default function HomePage() {
  return (
    <>
      <JsonLd type="Organization" />
      <JsonLd type="SoftwareApplication" />

      {/* ── Hero Section ── */}
      <section className="relative min-h-[100svh] flex items-center justify-center pt-24 pb-12 px-4 sm:px-8 max-w-7xl mx-auto overflow-hidden">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-center w-full">

          {/* Left Column: Heading & CTAs */}
          <div className="lg:col-span-7 space-y-6 text-center lg:text-left">

            {/* Version badge */}
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white dark:bg-[#161D2A] border border-border text-xs font-medium text-primary dark:text-white shadow-subtle">
              <span className="w-2 h-2 rounded-full bg-accent animate-ping" />
              <span className="font-semibold">PulseOS v4.2 Released</span>
              <span className="text-secondary hidden sm:inline">— Microsecond Edge Isolation</span>
            </div>

            {/* Main Heading */}
            <h1 className="text-4xl sm:text-6xl lg:text-7xl font-extrabold text-primary dark:text-white font-display tracking-tight leading-[1.05] text-balance">
              Build faster.
              <br />
              <span className="text-secondary dark:text-gray-400 font-normal">Scale smarter.</span>
            </h1>

            <p className="text-base sm:text-xl text-secondary dark:text-gray-400 max-w-xl leading-relaxed text-pretty mx-auto lg:mx-0">
              The intelligent operating infrastructure for modern engineering teams. Ingest millions of events with microsecond SLAs, autonomous failover, and zero cold starts.
            </p>

            {/* CTAs — full width on mobile */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 pt-2">
              <Link href="/contact" className="flex-1 sm:flex-none">
                <Button variant="primary" size="lg" icon magnetic className="w-full sm:w-auto">
                  Start Free Trial
                </Button>
              </Link>
              <Link href="/platform" className="flex-1 sm:flex-none">
                <Button variant="secondary" size="lg" className="w-full sm:w-auto">
                  View Architecture
                </Button>
              </Link>
            </div>

            {/* Trust bar */}
            <div className="pt-4 border-t border-border flex flex-wrap items-center justify-center lg:justify-start gap-x-6 gap-y-2 text-xs text-secondary dark:text-gray-500 font-mono">
              <span className="flex items-center gap-1.5">
                <ShieldCheck className="w-3.5 h-3.5 text-emerald-500" />
                SOC2 Type II Certified
              </span>
              <span className="flex items-center gap-1.5">
                <Zap className="w-3.5 h-3.5 text-accent" />
                1.1ms Global P99 Latency
              </span>
              <span className="flex items-center gap-1.5">
                <Activity className="w-3.5 h-3.5 text-accent" />
                99.999% Uptime SLA
              </span>
            </div>
          </div>

          {/* Right Column: Abstract SVG System — hidden on very small, shown md+ */}
          <div className="lg:col-span-5 w-full flex justify-center hero-abstract">
            <HeroAbstractSystem />
          </div>
        </div>
      </section>

      {/* ── Section 2: Trusted By ── */}
      <TrustedByLogos />

      {/* ── Section 3: Feature Showcase ── */}
      <FeatureShowcase />

      {/* ── Section 4: Interactive Dashboard Preview ── */}
      <section className="py-12 sm:py-16 px-4 sm:px-8 max-w-7xl mx-auto space-y-6">
        <div className="text-center max-w-2xl mx-auto space-y-3">
          <span className="text-xs font-semibold text-accent uppercase tracking-widest font-display">
            LIVE TELEMETRY
          </span>
          <h2 className="text-2xl sm:text-4xl font-bold text-primary dark:text-white font-display">
            Interactive Control Plane.
          </h2>
          <p className="text-secondary dark:text-gray-400 text-sm sm:text-base">
            Explore live event ingress, microsecond latency telemetry, and autonomous node health.
          </p>
        </div>
        <InteractiveDashboard />
      </section>

      {/* ── Section 5: Comparison ── */}
      <ComparisonSection />

      {/* ── Section 6: Customer Stories ── */}
      <CustomerStories />

      {/* ── Section 7: Pricing Snapshot ── */}
      <PricingSnapshot />

      {/* ── Section 8: FAQ ── */}
      <FaqSection />

      {/* ── Section 9: Massive CTA ── */}
      <MassiveCta />
    </>
  );
}
