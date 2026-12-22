"use client";

import React from "react";
import { XCircle, CheckCircle2, ShieldAlert, Zap } from "lucide-react";
import { SpotlightCard } from "@/components/ui/SpotlightCard";
import { GsapScrollReveal } from "@/components/animations/GsapScrollReveal";

export function ComparisonSection() {
  return (
    <section className="py-24 bg-bg-main dark:bg-[#0B0F17] border-y border-border dark:border-gray-800 px-4 sm:px-8">
      <div className="max-w-7xl mx-auto space-y-12">
        <GsapScrollReveal direction="up">
          <div className="text-center max-w-3xl mx-auto space-y-4">
            <span className="text-xs font-semibold text-accent uppercase tracking-widest font-display">
              INFRASTRUCTURE EVOLUTION
            </span>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-primary dark:text-white font-display tracking-tight">
              Legacy Cloud Stack vs PulseOS Infrastructure.
            </h2>
            <p className="text-secondary dark:text-gray-400 text-base sm:text-lg">
              Stop stitching together legacy API gateways, polling message brokers, and third-party monitoring plugins.
            </p>
          </div>
        </GsapScrollReveal>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Card 1: The Legacy Way */}
          <GsapScrollReveal direction="left" delay={0.1}>
            <SpotlightCard
              spotlightColor="rgba(239, 68, 68, 0.08)"
              className="bg-white/60 dark:bg-[#111827]/80 border-red-200/80 dark:border-red-900/40 p-8 space-y-6 h-full"
            >
              <div className="flex items-center gap-3 border-b border-border dark:border-gray-800 pb-4">
                <div className="w-10 h-10 rounded-xl bg-red-50 dark:bg-red-950/40 text-red-600 dark:text-red-400 flex items-center justify-center border border-red-200 dark:border-red-900/50">
                  <ShieldAlert className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-xl font-bold text-primary dark:text-white font-display">Traditional SaaS Stack</h3>
                  <p className="text-xs text-secondary dark:text-gray-400">Fragmented, high latency, manual DevOps</p>
                </div>
              </div>

              <ul className="space-y-4 text-sm">
                <li className="flex items-start gap-3 text-secondary dark:text-gray-300">
                  <XCircle className="w-5 h-5 text-red-500 flex-shrink-0 mt-0.5" />
                  <span>
                    <strong className="text-primary dark:text-white">High Cold Starts:</strong> Standard serverless functions incur 200ms–800ms cold start penalties on spikes.
                  </span>
                </li>
                <li className="flex items-start gap-3 text-secondary dark:text-gray-300">
                  <XCircle className="w-5 h-5 text-red-500 flex-shrink-0 mt-0.5" />
                  <span>
                    <strong className="text-primary dark:text-white">Data Loss Risk:</strong> Asynchronous message queues drop un-routed events during regional outages.
                  </span>
                </li>
                <li className="flex items-start gap-3 text-secondary dark:text-gray-300">
                  <XCircle className="w-5 h-5 text-red-500 flex-shrink-0 mt-0.5" />
                  <span>
                    <strong className="text-primary dark:text-white">Unpredictable Invoices:</strong> Vendor lock-in results in massive egress markup fees at scale.
                  </span>
                </li>
                <li className="flex items-start gap-3 text-secondary dark:text-gray-300">
                  <XCircle className="w-5 h-5 text-red-500 flex-shrink-0 mt-0.5" />
                  <span>
                    <strong className="text-primary dark:text-white">Manual Scaling Rules:</strong> Requires dedicated Site Reliability Engineers to manage Kubernetes clusters.
                  </span>
                </li>
              </ul>
            </SpotlightCard>
          </GsapScrollReveal>

          {/* Card 2: The PulseOS Way */}
          <GsapScrollReveal direction="right" delay={0.2}>
            <SpotlightCard
              spotlightColor="rgba(0, 87, 255, 0.15)"
              className="bg-white dark:bg-[#111827] border-2 border-accent shadow-glow p-8 space-y-6 relative overflow-hidden h-full"
            >
              <div className="absolute top-0 right-0 bg-accent text-white text-[10px] font-bold uppercase tracking-widest px-3.5 py-1 rounded-bl-xl font-display shadow-sm">
                RECOMMENDED ENGINE
              </div>

              <div className="flex items-center gap-3 border-b border-border dark:border-gray-800 pb-4">
                <div className="w-10 h-10 rounded-xl bg-accent text-white flex items-center justify-center shadow-md">
                  <Zap className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-xl font-bold text-primary dark:text-white font-display">PulseOS Engine</h3>
                  <p className="text-xs text-accent font-semibold">Unified, microsecond, self-healing</p>
                </div>
              </div>

              <ul className="space-y-4 text-sm">
                <li className="flex items-start gap-3 text-primary dark:text-gray-200">
                  <CheckCircle2 className="w-5 h-5 text-accent flex-shrink-0 mt-0.5" />
                  <span>
                    <strong className="text-primary dark:text-white">Zero Cold Starts:</strong> Edge-compiled WebAssembly isolates maintain warm execution state globally.
                  </span>
                </li>
                <li className="flex items-start gap-3 text-primary dark:text-gray-200">
                  <CheckCircle2 className="w-5 h-5 text-accent flex-shrink-0 mt-0.5" />
                  <span>
                    <strong className="text-primary dark:text-white">Deterministic Consensus:</strong> Cryptographic event log verification guarantees 100% data durability.
                  </span>
                </li>
                <li className="flex items-start gap-3 text-primary dark:text-gray-200">
                  <CheckCircle2 className="w-5 h-5 text-accent flex-shrink-0 mt-0.5" />
                  <span>
                    <strong className="text-primary dark:text-white">Predictable Flat Pricing:</strong> Transparent meter rates with zero surprise bandwidth charges.
                  </span>
                </li>
                <li className="flex items-start gap-3 text-primary dark:text-gray-200">
                  <CheckCircle2 className="w-5 h-5 text-accent flex-shrink-0 mt-0.5" />
                  <span>
                    <strong className="text-primary dark:text-white">Autonomous Ops:</strong> Self-healing mesh automatically balances node workloads with zero downtime.
                  </span>
                </li>
              </ul>
            </SpotlightCard>
          </GsapScrollReveal>
        </div>
      </div>
    </section>
  );
}
