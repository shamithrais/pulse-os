"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { Check, Minus, Sparkles } from "lucide-react";
import { FaqSection } from "@/components/home/FaqSection";
import { JsonLd } from "@/components/seo/JsonLd";

const MATRIX_FEATURES = [
  { feature: "Monthly Event Allowance", starter: "5,000,000", growth: "50,000,000", enterprise: "Unlimited" },
  { feature: "Global Edge Locations", starter: "3 Regions", growth: "38 Nodes", enterprise: "38 + On-Prem" },
  { feature: "Execution SLA", starter: "< 5.0ms", growth: "< 1.5ms", enterprise: "< 0.8ms Custom" },
  { feature: "WASM Micro-Isolates", starter: true, growth: true, enterprise: true },
  { feature: "Financial Ledger Router", starter: false, growth: true, enterprise: true },
  { feature: "Dedicated Slack SRE Channel", starter: false, growth: true, enterprise: true },
  { feature: "Isolated Hardware Option", starter: false, growth: false, enterprise: true },
  { feature: "Zero-Downtime Migration Support", starter: false, growth: false, enterprise: true },
];

export default function PricingPage() {
  const [isAnnual, setIsAnnual] = useState(true);

  return (
    <>
      <JsonLd
        type="BreadcrumbList"
        data={{
          items: [
            { name: "Home", url: "https://pulseos.dev" },
            { name: "Pricing", url: "https://pulseos.dev/pricing" },
          ],
        }}
      />

      {/* Header */}
      <section className="pt-32 pb-16 px-4 sm:px-8 max-w-7xl mx-auto text-center space-y-6">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-accent/10 text-accent text-xs font-semibold uppercase tracking-widest font-display">
          TRANSPARENT PRICING
        </div>
        <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-primary dark:text-white font-display tracking-tight max-w-4xl mx-auto">
          Built for Scale. Zero Surprise Costs.
        </h1>
        <p className="text-secondary dark:text-gray-400 text-lg sm:text-xl max-w-2xl mx-auto">
          Simple flat-rate billing with zero hidden bandwidth penalties. Switch between monthly and annual plans anytime.
        </p>

        {/* Toggle */}
        <div className="pt-6 flex items-center justify-center gap-4">
          <span className={`text-sm font-semibold ${!isAnnual ? "text-primary dark:text-white" : "text-secondary dark:text-gray-400"}`}>
            Monthly Billing
          </span>
          <button
            type="button"
            onClick={() => setIsAnnual(!isAnnual)}
            aria-label="Toggle annual billing discount"
            className="w-16 h-9 rounded-full bg-primary dark:bg-accent p-1 transition-colors relative focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
          >
            <div
              className={`w-7 h-7 rounded-full bg-white transition-transform duration-300 shadow-sm ${
                isAnnual ? "translate-x-7" : "translate-x-0"
              }`}
            />
          </button>
          <span className={`text-sm font-semibold ${isAnnual ? "text-primary dark:text-white" : "text-secondary dark:text-gray-400"}`}>
            Annual Billing
          </span>
          <span className="px-3 py-1 rounded-full bg-emerald-100 dark:bg-emerald-950/60 text-emerald-800 dark:text-emerald-300 text-xs font-bold font-mono border border-emerald-300 dark:border-emerald-800">
            SAVE 20%
          </span>
        </div>
      </section>

      {/* Pricing Cards Grid */}
      <section className="pb-20 px-4 sm:px-8 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Card 1 */}
          <Card className="p-8 flex flex-col justify-between border-border dark:border-gray-800 bg-white dark:bg-[#111827]">
            <div className="space-y-6">
              <h2 className="text-2xl font-bold text-primary dark:text-white font-display">Starter Engine</h2>
              <p className="text-xs text-secondary dark:text-gray-400">Ideal for fast-moving startups and single microservices.</p>
              <div className="py-4 border-y border-border dark:border-gray-800">
                <span className="text-4xl font-bold font-mono text-primary dark:text-white">
                  ${isAnnual ? 159 : 199}
                </span>
                <span className="text-xs text-secondary dark:text-gray-400 ml-1">/ month</span>
              </div>
              <ul className="space-y-3 text-sm">
                <li className="flex items-center gap-2 text-primary dark:text-gray-200">
                  <Check className="w-4 h-4 text-accent" /> 5M Monthly Events Included
                </li>
                <li className="flex items-center gap-2 text-primary dark:text-gray-200">
                  <Check className="w-4 h-4 text-accent" /> Sub-5ms SLA
                </li>
                <li className="flex items-center gap-2 text-primary dark:text-gray-200">
                  <Check className="w-4 h-4 text-accent" /> Standard SOC2 Compliance
                </li>
              </ul>
            </div>
            <div className="pt-8">
              <Link href="/contact">
                <Button variant="secondary" size="md" className="w-full">
                  Start Starter Trial
                </Button>
              </Link>
            </div>
          </Card>

          {/* Card 2 Highlighted */}
          <Card className="p-8 flex flex-col justify-between border-2 border-accent shadow-glow bg-white dark:bg-[#111827] relative">
            <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 bg-accent text-white text-[11px] font-bold uppercase tracking-wider px-3.5 py-1 rounded-full flex items-center gap-1 shadow-sm">
              <Sparkles className="w-3.5 h-3.5" /> RECOMMENDED FOR PRODUCTION
            </div>
            <div className="space-y-6">
              <h2 className="text-2xl font-bold text-primary dark:text-white font-display">Growth Scale</h2>
              <p className="text-xs text-secondary dark:text-gray-400">For high-throughput applications demanding ultra-low latency.</p>
              <div className="py-4 border-y border-border dark:border-gray-800">
                <span className="text-4xl font-bold font-mono text-primary dark:text-white">
                  ${isAnnual ? 649 : 799}
                </span>
                <span className="text-xs text-secondary dark:text-gray-400 ml-1">/ month</span>
              </div>
              <ul className="space-y-3 text-sm">
                <li className="flex items-center gap-2 text-primary dark:text-gray-200">
                  <Check className="w-4 h-4 text-accent" /> 50M Monthly Events Included
                </li>
                <li className="flex items-center gap-2 text-primary dark:text-gray-200">
                  <Check className="w-4 h-4 text-accent" /> Sub-1.5ms Global SLA
                </li>
                <li className="flex items-center gap-2 text-primary dark:text-gray-200">
                  <Check className="w-4 h-4 text-accent" /> 24/7 Slack SRE Channel
                </li>
                <li className="flex items-center gap-2 text-primary dark:text-gray-200">
                  <Check className="w-4 h-4 text-accent" /> Financial Ledger Router
                </li>
              </ul>
            </div>
            <div className="pt-8">
              <Link href="/contact">
                <Button variant="accent" size="md" className="w-full">
                  Deploy Growth Stack
                </Button>
              </Link>
            </div>
          </Card>

          {/* Card 3 */}
          <Card className="p-8 flex flex-col justify-between border-border dark:border-gray-800 bg-white dark:bg-[#111827]">
            <div className="space-y-6">
              <h2 className="text-2xl font-bold text-primary dark:text-white font-display">Enterprise Grid</h2>
              <p className="text-xs text-secondary dark:text-gray-400">For global enterprises requiring custom single-tenant hardware.</p>
              <div className="py-4 border-y border-border dark:border-gray-800">
                <span className="text-3xl font-bold font-mono text-primary dark:text-white">Custom</span>
              </div>
              <ul className="space-y-3 text-sm">
                <li className="flex items-center gap-2 text-primary dark:text-gray-200">
                  <Check className="w-4 h-4 text-accent" /> Unlimited Event Allowance
                </li>
                <li className="flex items-center gap-2 text-primary dark:text-gray-200">
                  <Check className="w-4 h-4 text-accent" /> Single-Tenant Hardware Isolation
                </li>
                <li className="flex items-center gap-2 text-primary dark:text-gray-200">
                  <Check className="w-4 h-4 text-accent" /> 100% Financial Uptime Guarantee
                </li>
              </ul>
            </div>
            <div className="pt-8">
              <Link href="/contact">
                <Button variant="primary" size="md" className="w-full">
                  Talk to Architecture Team
                </Button>
              </Link>
            </div>
          </Card>
        </div>
      </section>

      {/* Feature Comparison Matrix Table */}
      <section className="py-16 bg-bg-main dark:bg-[#0B0F17] border-y border-border dark:border-gray-800 px-4 sm:px-8">
        <div className="max-w-7xl mx-auto space-y-8">
          <div className="text-center max-w-2xl mx-auto">
            <h2 className="text-3xl font-bold text-primary dark:text-white font-display">Detailed Feature Matrix</h2>
            <p className="text-xs text-secondary dark:text-gray-400">Compare granular capabilities across engine tiers.</p>
          </div>

          <div className="bg-white dark:bg-[#111827] border border-border dark:border-gray-800 rounded-3xl overflow-hidden shadow-card">
            <table className="w-full text-left text-sm">
              <thead className="bg-bg-subtle dark:bg-[#161D2A] border-b border-border dark:border-gray-800">
                <tr>
                  <th className="p-4 font-bold text-primary dark:text-white font-display">FEATURE CAPABILITY</th>
                  <th className="p-4 font-bold text-primary dark:text-white font-display">STARTER</th>
                  <th className="p-4 font-bold text-primary dark:text-white font-display">GROWTH</th>
                  <th className="p-4 font-bold text-primary dark:text-white font-display">ENTERPRISE</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border/70 dark:divide-gray-800/70 font-sans">
                {MATRIX_FEATURES.map((m) => (
                  <tr key={m.feature} className="hover:bg-bg-subtle/50 dark:hover:bg-gray-800/50 transition-colors">
                    <td className="p-4 font-medium text-primary dark:text-gray-200">{m.feature}</td>
                    <td className="p-4 text-secondary dark:text-gray-400">
                      {typeof m.starter === "boolean" ? (
                        m.starter ? <Check className="w-4 h-4 text-emerald-600 dark:text-emerald-400" /> : <Minus className="w-4 h-4 text-secondary/40 dark:text-gray-600" />
                      ) : (
                        m.starter
                      )}
                    </td>
                    <td className="p-4 text-secondary dark:text-gray-400">
                      {typeof m.growth === "boolean" ? (
                        m.growth ? <Check className="w-4 h-4 text-emerald-600 dark:text-emerald-400" /> : <Minus className="w-4 h-4 text-secondary/40 dark:text-gray-600" />
                      ) : (
                        m.growth
                      )}
                    </td>
                    <td className="p-4 font-bold text-primary dark:text-white">
                      {typeof m.enterprise === "boolean" ? (
                        m.enterprise ? <Check className="w-4 h-4 text-accent" /> : <Minus className="w-4 h-4 text-secondary/40 dark:text-gray-600" />
                      ) : (
                        m.enterprise
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <FaqSection />
    </>
  );
}
