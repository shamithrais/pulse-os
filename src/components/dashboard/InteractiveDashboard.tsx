"use client";

import React, { useState, useEffect } from "react";
import { Activity, ShieldCheck, Zap, ArrowUpRight, Server, CheckCircle2 } from "lucide-react";
import { cn } from "@/lib/utils";

const LOGS = [
  { id: "LOG-9081", endpoint: "POST /v1/telemetry/ingress", status: 200, latency: "1.1ms", region: "iad-1", payload: "14.2 KB" },
  { id: "LOG-9082", endpoint: "GET /v1/billing/ledger/stream", status: 200, latency: "0.8ms", region: "fra-1", payload: "4.8 KB" },
  { id: "LOG-9083", endpoint: "PUT /v1/clusters/auto-scale", status: 200, latency: "2.4ms", region: "sfo-1", payload: "1.2 KB" },
  { id: "LOG-9084", endpoint: "POST /v1/security/token/verify", status: 200, latency: "0.5ms", region: "iad-1", payload: "0.9 KB" },
  { id: "LOG-9085", endpoint: "GET /v1/metrics/aggregate", status: 200, latency: "1.9ms", region: "hnd-1", payload: "8.4 KB" },
];

export function InteractiveDashboard() {
  const [activeTab, setActiveTab] = useState<"velocity" | "revenue" | "health">("velocity");
  const [throughput, setThroughput] = useState(4829102);
  const [latency, setLatency] = useState(1.14);
  const [timeframe, setTimeframe] = useState<"1h" | "24h" | "7d">("24h");

  // Simulate real-time live pulse counter updates
  useEffect(() => {
    const interval = setInterval(() => {
      setThroughput((prev) => prev + Math.floor(Math.random() * 25) - 10);
      setLatency((prev) => parseFloat((1.12 + Math.random() * 0.08).toFixed(2)));
    }, 1800);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="w-full bg-white dark:bg-[#111827] border border-border dark:border-gray-800 rounded-3xl shadow-card overflow-hidden my-8">
      {/* Header bar */}
      <div className="px-6 py-4 border-b border-border dark:border-gray-800 bg-bg-main dark:bg-[#0D1117] flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="flex gap-1.5">
            <span className="w-3 h-3 rounded-full bg-red-400/80 inline-block" />
            <span className="w-3 h-3 rounded-full bg-yellow-400/80 inline-block" />
            <span className="w-3 h-3 rounded-full bg-green-400/80 inline-block" />
          </div>
          <span className="h-4 w-[1px] bg-border dark:bg-gray-800 mx-1" />
          <span className="text-xs font-mono font-medium text-secondary dark:text-gray-400">
            pulse-prod-us-east.cluster.internal
          </span>
        </div>

        {/* Tab selection */}
        <div className="flex items-center gap-1 bg-white dark:bg-[#161D2A] border border-border dark:border-gray-700 p-1 rounded-xl shadow-subtle text-xs">
          {[
            { id: "velocity", label: "Pipeline Velocity" },
            { id: "revenue", label: "Revenue Engine" },
            { id: "health", label: "System Health" },
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id as any)}
              className={cn(
                "px-3 py-1.5 rounded-lg font-medium transition-colors",
                activeTab === tab.id
                  ? "bg-primary dark:bg-accent text-white shadow-sm"
                  : "text-secondary dark:text-gray-400 hover:text-primary dark:hover:text-white"
              )}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      {/* Main Stats Banner */}
      <div className="p-6 md:p-8 grid grid-cols-1 md:grid-cols-4 gap-6 border-b border-border dark:border-gray-800 bg-white dark:bg-[#111827]">
        <div className="p-4 rounded-2xl bg-bg-main dark:bg-[#0D1117] border border-border dark:border-gray-800">
          <div className="flex items-center justify-between text-xs text-secondary dark:text-gray-400 font-medium mb-1">
            <span>TOTAL EVENT THROUGHPUT</span>
            <Activity className="w-3.5 h-3.5 text-accent" />
          </div>
          <p className="text-2xl font-bold font-mono text-primary dark:text-white tracking-tight" suppressHydrationWarning>
            {throughput.toLocaleString("en-US")}
          </p>
          <p className="text-xs text-emerald-600 dark:text-emerald-400 font-medium mt-1 flex items-center gap-1">
            <ArrowUpRight className="w-3.5 h-3.5" /> +14.2% vs last hour
          </p>
        </div>

        <div className="p-4 rounded-2xl bg-bg-main dark:bg-[#0D1117] border border-border dark:border-gray-800">
          <div className="flex items-center justify-between text-xs text-secondary dark:text-gray-400 font-medium mb-1">
            <span>P99 EDGE LATENCY</span>
            <Zap className="w-3.5 h-3.5 text-accent" />
          </div>
          <p className="text-2xl font-bold font-mono text-primary dark:text-white tracking-tight">{latency} ms</p>
          <p className="text-xs text-emerald-600 dark:text-emerald-400 font-medium mt-1 flex items-center gap-1">
            <CheckCircle2 className="w-3.5 h-3.5" /> Sub-millisecond SLA active
          </p>
        </div>

        <div className="p-4 rounded-2xl bg-bg-main dark:bg-[#0D1117] border border-border dark:border-gray-800">
          <div className="flex items-center justify-between text-xs text-secondary dark:text-gray-400 font-medium mb-1">
            <span>FAILURE RECOVERY</span>
            <ShieldCheck className="w-3.5 h-3.5 text-accent" />
          </div>
          <p className="text-2xl font-bold font-mono text-primary dark:text-white tracking-tight">0.000%</p>
          <p className="text-xs text-secondary dark:text-gray-400 font-medium mt-1">Zero dropped requests</p>
        </div>

        <div className="p-4 rounded-2xl bg-bg-main dark:bg-[#0D1117] border border-border dark:border-gray-800">
          <div className="flex items-center justify-between text-xs text-secondary dark:text-gray-400 font-medium mb-1">
            <span>ACTIVE REGIONS</span>
            <Server className="w-3.5 h-3.5 text-accent" />
          </div>
          <p className="text-2xl font-bold font-mono text-primary dark:text-white tracking-tight">38 Nodes</p>
          <p className="text-xs text-emerald-600 dark:text-emerald-400 font-medium mt-1">100% Mesh Health</p>
        </div>
      </div>

      {/* Interactive Animated SVG Graph */}
      <div className="p-6 md:p-8 bg-gradient-to-b from-white to-bg-main dark:from-[#111827] dark:to-[#0D1117]">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h3 className="text-base font-bold text-primary dark:text-white font-display">
              Real-time Ingress & Microsecond Execution Wave
            </h3>
            <p className="text-xs text-secondary dark:text-gray-400">
              Synchronized global edge event dispatch metric stream
            </p>
          </div>
          <div className="flex items-center gap-2">
            {(["1h", "24h", "7d"] as const).map((t) => (
              <button
                key={t}
                onClick={() => setTimeframe(t)}
                className={cn(
                  "px-2.5 py-1 text-xs rounded-md font-medium transition-colors border",
                  timeframe === t
                    ? "bg-primary dark:bg-accent text-white border-primary dark:border-accent"
                    : "bg-white dark:bg-[#161D2A] text-secondary dark:text-gray-300 border-border dark:border-gray-700 hover:bg-bg-subtle dark:hover:bg-gray-800"
                )}
              >
                {t}
              </button>
            ))}
          </div>
        </div>

        {/* SVG Graph Visualizer */}
        <div className="relative h-48 w-full">
          <svg className="w-full h-full overflow-visible" viewBox="0 0 800 200" preserveAspectRatio="none">
            {/* Grid Lines */}
            <line x1="0" y1="50" x2="800" y2="50" stroke="#374151" strokeOpacity="0.3" strokeDasharray="3 3" />
            <line x1="0" y1="100" x2="800" y2="100" stroke="#374151" strokeOpacity="0.3" strokeDasharray="3 3" />
            <line x1="0" y1="150" x2="800" y2="150" stroke="#374151" strokeOpacity="0.3" strokeDasharray="3 3" />

            {/* Gradient Fill under path */}
            <defs>
              <linearGradient id="area-gradient" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#0057FF" stopOpacity="0.35" />
                <stop offset="100%" stopColor="#0057FF" stopOpacity="0.0" />
              </linearGradient>
            </defs>

            <path
              d="M 0 160 Q 100 120, 200 140 T 400 80 T 600 110 T 800 40 L 800 200 L 0 200 Z"
              fill="url(#area-gradient)"
            />

            {/* Wave Line */}
            <path
              d="M 0 160 Q 100 120, 200 140 T 400 80 T 600 110 T 800 40"
              fill="none"
              stroke="#0057FF"
              strokeWidth="3"
              strokeLinecap="round"
            />

            {/* Anchored Pulse Points — SVG-native animation */}
            <circle cx="200" cy="140" r="5" fill="#0057FF" />
            <circle cx="200" cy="140" r="5" fill="none" stroke="#0057FF" strokeWidth="2" opacity="0">
              <animate attributeName="r" from="5" to="14" dur="1.8s" repeatCount="indefinite" />
              <animate attributeName="opacity" from="0.7" to="0" dur="1.8s" repeatCount="indefinite" />
            </circle>

            <circle cx="400" cy="80" r="4.5" fill="#0057FF" />
            <circle cx="400" cy="80" r="4.5" fill="none" stroke="#0057FF" strokeWidth="1.5" opacity="0">
              <animate attributeName="r" from="4.5" to="12" dur="2.2s" begin="0.6s" repeatCount="indefinite" />
              <animate attributeName="opacity" from="0.5" to="0" dur="2.2s" begin="0.6s" repeatCount="indefinite" />
            </circle>

            <circle cx="800" cy="40" r="6" fill="#0057FF" />
          </svg>
        </div>
      </div>

      {/* Live Stream Table */}
      <div className="p-6 border-t border-border dark:border-gray-800 bg-white dark:bg-[#111827] overflow-x-auto">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
            <h4 className="text-xs font-bold text-primary dark:text-white uppercase tracking-wider font-display">
              Live Edge Request Stream
            </h4>
          </div>
          <span className="text-xs text-secondary dark:text-gray-400 font-mono">5 active workers</span>
        </div>

        <table className="w-full text-left text-xs font-mono">
          <thead>
            <tr className="text-secondary dark:text-gray-400 border-b border-border dark:border-gray-800 pb-2">
              <th className="pb-2 font-medium">REQUEST ID</th>
              <th className="pb-2 font-medium">METHOD & PATH</th>
              <th className="pb-2 font-medium">STATUS</th>
              <th className="pb-2 font-medium">LATENCY</th>
              <th className="pb-2 font-medium">NODE</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-border/60 dark:divide-gray-800/60">
            {LOGS.map((log) => (
              <tr key={log.id} className="hover:bg-bg-subtle dark:hover:bg-gray-800/60 transition-colors">
                <td className="py-2.5 font-bold text-primary dark:text-white">{log.id}</td>
                <td className="py-2.5 text-primary dark:text-gray-200">{log.endpoint}</td>
                <td className="py-2.5">
                  <span className="px-2 py-0.5 rounded bg-emerald-50 dark:bg-emerald-950/40 text-emerald-700 dark:text-emerald-400 font-bold border border-emerald-200 dark:border-emerald-800/40">
                    {log.status} OK
                  </span>
                </td>
                <td className="py-2.5 text-secondary dark:text-gray-400">{log.latency}</td>
                <td className="py-2.5 text-secondary dark:text-gray-400">{log.region}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
