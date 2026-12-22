"use client";

import React from "react";
import { Zap, Cpu, GitBranch } from "lucide-react";
import { SpotlightCard } from "@/components/ui/SpotlightCard";
import { GsapScrollReveal } from "@/components/animations/GsapScrollReveal";

const FEATURES = [
  {
    badge: "LIGHTNING INGRESS",
    icon: Zap,
    title: "Zero-Latency Event Dispatch Mesh.",
    description:
      "Ingest 10M+ events per second with automatic edge serialization. PulseOS bypasses standard HTTP overhead by establishing direct WebAssembly runtime tunnels.",
    metrics: "1.1ms global P99 SLA",
    detail: "Zero memory allocation spikes under burst load.",
    graphic: "mesh",
  },
  {
    badge: "AUTONOMOUS HEALTH",
    icon: Cpu,
    title: "Self-Healing Infrastructure Fabric.",
    description:
      "Detect deadlocks, network partitions, and resource exhaustion before your customer notices. Automated rerouting resolves 99.98% of anomalies without human intervention.",
    metrics: "Sub-10ms auto-failover",
    detail: "Continuous node state attestation across 38 regions.",
    graphic: "healing",
  },
  {
    badge: "REVENUE ROUTING",
    icon: GitBranch,
    title: "Deterministic Financial Ledger Stream.",
    description:
      "Unify meter-based pricing, subscription entitlement, and usage tracking directly inside the infrastructure layer. Never lose a billable event again.",
    metrics: "100% ACID compliance",
    detail: "Cryptographically verified audit logs per customer transaction.",
    graphic: "ledger",
  },
];

export function FeatureShowcase() {
  return (
    <section className="py-24 px-4 sm:px-8 max-w-7xl mx-auto space-y-24">
      {FEATURES.map((feature, idx) => {
        const IconComponent = feature.icon;
        const isReversed = idx % 2 === 1;

        return (
          <GsapScrollReveal key={feature.badge} direction={isReversed ? "right" : "left"}>
            <div
              className={`min-h-[70vh] flex flex-col justify-center ${
                isReversed ? "lg:flex-row-reverse" : "lg:flex-row"
              } items-center gap-12 lg:gap-16 border-b border-border/60 dark:border-gray-800/60 pb-20 last:border-0`}
            >
              {/* Feature Content Left/Right */}
              <div className="w-full lg:w-1/2 space-y-6">
                <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-accent/10 text-accent text-xs font-semibold uppercase tracking-widest font-display shadow-sm">
                  <IconComponent className="w-4 h-4" />
                  <span>{feature.badge}</span>
                </div>

                <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-primary dark:text-white font-display tracking-tight leading-tight">
                  {feature.title}
                </h2>

                <p className="text-secondary dark:text-gray-400 text-lg leading-relaxed max-w-xl">
                  {feature.description}
                </p>

                <div className="pt-4 grid grid-cols-2 gap-4 border-t border-border dark:border-gray-800 max-w-md">
                  <div>
                    <p className="text-xs text-secondary dark:text-gray-500 font-medium uppercase tracking-wider">
                      Performance Metric
                    </p>
                    <p className="text-base font-bold text-primary dark:text-white font-mono mt-0.5">
                      {feature.metrics}
                    </p>
                  </div>
                  <div>
                    <p className="text-xs text-secondary dark:text-gray-500 font-medium uppercase tracking-wider">
                      Reliability
                    </p>
                    <p className="text-xs text-primary dark:text-gray-200 font-semibold mt-1">
                      {feature.detail}
                    </p>
                  </div>
                </div>
              </div>

              {/* Feature Graphic Panel with Spotlight */}
              <div className="w-full lg:w-1/2">
                <SpotlightCard className="p-8 bg-gradient-to-br from-white dark:from-[#111827] to-bg-subtle dark:to-[#0D1117] border-border dark:border-gray-800 relative overflow-hidden group">
                  <div className="absolute -right-16 -top-16 w-64 h-64 bg-accent/5 rounded-full blur-3xl group-hover:bg-accent/10 transition-colors" />

                  {feature.graphic === "mesh" && (
                    <div className="space-y-4 font-mono text-xs">
                      <div className="flex items-center justify-between p-3.5 rounded-xl bg-white dark:bg-[#161D2A] border border-border dark:border-gray-800 shadow-subtle hover:border-accent/40 transition-colors">
                        <span className="text-secondary dark:text-gray-400">INPUT: /v1/ingress</span>
                        <span className="text-emerald-600 dark:text-emerald-400 font-bold">SERIALIZED (0.2ms)</span>
                      </div>
                      <div className="flex items-center justify-between p-3.5 rounded-xl bg-white dark:bg-[#161D2A] border border-border dark:border-gray-800 shadow-subtle ml-6 hover:border-accent/40 transition-colors">
                        <span className="text-secondary dark:text-gray-400">WASM ROUTER</span>
                        <span className="text-accent font-bold">DISPATCHED (0.5ms)</span>
                      </div>
                      <div className="flex items-center justify-between p-3.5 rounded-xl bg-white dark:bg-[#161D2A] border border-border dark:border-gray-800 shadow-subtle ml-12 hover:border-accent/40 transition-colors">
                        <span className="text-secondary dark:text-gray-400">EDGE SINK</span>
                        <span className="text-primary dark:text-white font-bold">ACKNOWLEDGED</span>
                      </div>
                    </div>
                  )}

                  {feature.graphic === "healing" && (
                    <div className="space-y-4">
                      <div className="p-4 rounded-xl bg-white dark:bg-[#161D2A] border border-border dark:border-gray-800 shadow-subtle flex items-center justify-between hover:border-accent/40 transition-colors">
                        <div className="flex items-center gap-3">
                          <div className="w-3 h-3 rounded-full bg-emerald-500 animate-ping" />
                          <span className="text-sm font-semibold text-primary dark:text-white">Node US-East-1A</span>
                        </div>
                        <span className="text-xs text-secondary dark:text-gray-400 font-mono">100% Healthy</span>
                      </div>
                      <div className="p-4 rounded-xl bg-white dark:bg-[#161D2A] border border-border dark:border-gray-800 shadow-subtle flex items-center justify-between hover:border-accent/40 transition-colors">
                        <div className="flex items-center gap-3">
                          <div className="w-3 h-3 rounded-full bg-emerald-500" />
                          <span className="text-sm font-semibold text-primary dark:text-white">Node EU-Central-1</span>
                        </div>
                        <span className="text-xs text-secondary dark:text-gray-400 font-mono">Auto-Balanced</span>
                      </div>
                    </div>
                  )}

                  {feature.graphic === "ledger" && (
                    <div className="p-5 rounded-xl bg-white dark:bg-[#161D2A] border border-border dark:border-gray-800 shadow-subtle space-y-3 font-mono text-xs hover:border-accent/40 transition-colors">
                      <div className="flex justify-between border-b border-border dark:border-gray-800 pb-2">
                        <span className="text-secondary dark:text-gray-400">TRANSACTION HASH</span>
                        <span className="text-primary dark:text-white font-bold">0x89f...20a1</span>
                      </div>
                      <div className="flex justify-between border-b border-border dark:border-gray-800 pb-2">
                        <span className="text-secondary dark:text-gray-400">ENTITLEMENT</span>
                        <span className="text-emerald-600 dark:text-emerald-400 font-bold">ALLOWED (UNLIMITED)</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-secondary dark:text-gray-400">BILLABLE UNITS</span>
                        <span className="text-accent font-bold">14,290 EVENTS</span>
                      </div>
                    </div>
                  )}
                </SpotlightCard>
              </div>
            </div>
          </GsapScrollReveal>
        );
      })}
    </section>
  );
}
