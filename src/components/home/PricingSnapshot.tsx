"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Check, Sparkles } from "lucide-react";
import { Card } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";

const PLANS = [
  {
    name: "Starter Engine",
    description: "For fast-moving teams deploying initial microservices.",
    monthlyPrice: 199,
    yearlyPrice: 159,
    features: [
      "Up to 5M monthly events",
      "Sub-5ms Edge SLA",
      "3 Global Regions",
      "Community Slack Support",
      "Standard SOC2 Compliance",
    ],
    highlight: false,
    cta: "Start Free Trial",
  },
  {
    name: "Growth Scale",
    description: "For high-throughput platforms demanding zero latency.",
    monthlyPrice: 799,
    yearlyPrice: 649,
    features: [
      "Up to 50M monthly events",
      "Sub-1.5ms Edge SLA",
      "All 38 Global Edge Nodes",
      "24/7 Dedicated SRE Channel",
      "Custom WebAssembly Runtimes",
      "Automated Financial Ledger Router",
    ],
    highlight: true,
    cta: "Deploy Growth Stack",
  },
  {
    name: "Enterprise Grid",
    description: "For mission-critical global enterprises needing custom SLAs.",
    monthlyPrice: "Custom",
    yearlyPrice: "Custom",
    features: [
      "Unlimited Event Scale",
      "Custom Microsecond SLA",
      "Isolated Single-Tenant Hardware",
      "100% Uptime Financial Guarantee",
      "Dedicated Solutions Architect",
      "Custom On-Premises Mesh Gateway",
    ],
    highlight: false,
    cta: "Contact Architecture Team",
  },
];

export function PricingSnapshot() {
  const [isAnnual, setIsAnnual] = useState(true);

  return (
    <section className="py-24 px-4 sm:px-8 max-w-7xl mx-auto space-y-12">
      <div className="text-center max-w-3xl mx-auto space-y-4">
        <span className="text-xs font-semibold text-accent uppercase tracking-widest font-display">
          TRANSPARENT ECONOMICS
        </span>
        <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-primary dark:text-white font-display tracking-tight">
          Predictable pricing. Zero hidden ingress markup.
        </h2>
        <p className="text-secondary dark:text-gray-400 text-base sm:text-lg">
          Scale effortlessly from early startup to global infrastructure grid.
        </p>

        {/* Monthly/Yearly Toggle */}
        <div className="pt-4 flex items-center justify-center gap-3">
          <span className={`text-sm font-medium ${!isAnnual ? "text-primary dark:text-white" : "text-secondary dark:text-gray-400"}`}>
            Monthly Billing
          </span>
          <button
            type="button"
            onClick={() => setIsAnnual(!isAnnual)}
            aria-label="Toggle Annual Billing"
            className="w-14 h-8 rounded-full bg-primary dark:bg-accent p-1 transition-colors relative focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
          >
            <div
              className={`w-6 h-6 rounded-full bg-white transition-transform duration-300 ${
                isAnnual ? "translate-x-6" : "translate-x-0"
              }`}
            />
          </button>
          <span className={`text-sm font-medium ${isAnnual ? "text-primary dark:text-white" : "text-secondary dark:text-gray-400"}`}>
            Annual Billing
          </span>
          <span className="px-2.5 py-0.5 rounded-full bg-emerald-100 dark:bg-emerald-950/60 text-emerald-800 dark:text-emerald-300 text-xs font-bold font-mono border border-emerald-300 dark:border-emerald-800">
            SAVE 20%
          </span>
        </div>
      </div>

      {/* 3 Tier Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-stretch">
        {PLANS.map((plan) => (
          <Card
            key={plan.name}
            className={`flex flex-col justify-between p-8 relative transition-all duration-300 ${
              plan.highlight
                ? "bg-white dark:bg-[#111827] border-2 border-accent shadow-glow scale-[1.02] z-10"
                : "bg-bg-card dark:bg-[#111827] border-border dark:border-gray-800"
            }`}
          >
            {plan.highlight && (
              <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 bg-accent text-white text-[11px] font-bold uppercase tracking-wider px-3.5 py-1 rounded-full flex items-center gap-1 shadow-sm">
                <Sparkles className="w-3 h-3" /> MOST POPULAR FOR TEAMS
              </div>
            )}

            <div className="space-y-6">
              <div>
                <h3 className="text-xl font-bold text-primary dark:text-white font-display">{plan.name}</h3>
                <p className="text-xs text-secondary dark:text-gray-400 mt-1">{plan.description}</p>
              </div>

              <div className="py-2 border-y border-border dark:border-gray-800">
                {typeof plan.monthlyPrice === "number" ? (
                  <div className="flex items-baseline gap-1 font-mono">
                    <span className="text-4xl font-bold text-primary dark:text-white">
                      ${isAnnual ? plan.yearlyPrice : plan.monthlyPrice}
                    </span>
                    <span className="text-xs text-secondary dark:text-gray-400">/ month</span>
                  </div>
                ) : (
                  <div className="text-3xl font-bold font-mono text-primary dark:text-white py-1">Custom</div>
                )}
              </div>

              <ul className="space-y-3 text-sm">
                {plan.features.map((feat) => (
                  <li key={feat} className="flex items-start gap-2.5 text-primary dark:text-gray-200">
                    <Check className="w-4 h-4 text-accent flex-shrink-0 mt-0.5" />
                    <span>{feat}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="pt-8">
              <Link href="/pricing">
                <Button
                  variant={plan.highlight ? "accent" : "secondary"}
                  size="md"
                  className="w-full"
                >
                  {plan.cta}
                </Button>
              </Link>
            </div>
          </Card>
        ))}
      </div>
    </section>
  );
}
