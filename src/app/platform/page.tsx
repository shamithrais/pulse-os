import React from "react";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { JsonLd } from "@/components/seo/JsonLd";
import { Cpu, Database, Lock, Globe, CheckCircle2 } from "lucide-react";
import Link from "next/link";

export const metadata = {
  title: "Platform Architecture & Engine | PulseOS",
  description:
    "Explore the technical architecture, zero-latency WebAssembly edge mesh, self-healing failover protocol, and security compliance behind PulseOS.",
};

const TIMELINE_STAGES = [
  {
    stage: "01. Ingress & Inspection",
    time: "< 0.2ms",
    title: "Edge Serialization Engine",
    description: "Every HTTP/3 and gRPC request is cryptographically validated at the nearest edge PoP without cold-start container invocation.",
  },
  {
    stage: "02. WASM Dispatch",
    time: "< 0.5ms",
    title: "Isolated WASM Pipeline",
    description: "Isolated V8 micro-contexts execute user business logic, entitlement verification, and payload transformation in parallel.",
  },
  {
    stage: "03. Consensus & Ledger",
    time: "< 0.8ms",
    title: "Deterministic Durable Replication",
    description: "Transactions are appended to the high-throughput distributed ledger with multi-region consensus before client acknowledgement.",
  },
  {
    stage: "04. Autonomous Sinks",
    time: "< 1.2ms",
    title: "Self-Healing Downstream Dispatch",
    description: "Data streams flow into customer datastores, Kafka queues, or analytics warehouses with sub-millisecond reliability.",
  },
];

export default function PlatformPage() {
  return (
    <>
      <JsonLd
        type="BreadcrumbList"
        data={{
          items: [
            { name: "Home", url: "https://pulseos.dev" },
            { name: "Platform", url: "https://pulseos.dev/platform" },
          ],
        }}
      />

      {/* Platform Hero */}
      <section className="pt-32 pb-16 px-4 sm:px-8 max-w-7xl mx-auto space-y-6 text-center">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-accent/10 text-accent text-xs font-semibold uppercase tracking-widest font-display">
          SYSTEM ARCHITECTURE
        </div>
        <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-primary dark:text-white font-display tracking-tight max-w-4xl mx-auto">
          Engineered for Microsecond Precision at Scale.
        </h1>
        <p className="text-secondary dark:text-gray-300 text-lg sm:text-xl max-w-2xl mx-auto leading-relaxed">
          A deep dive into the edge serialization mesh, WebAssembly execution isolates, and autonomous self-healing consensus fabric powering PulseOS.
        </p>
      </section>

      {/* Interactive System Pipeline Timeline */}
      <section className="py-16 px-4 sm:px-8 max-w-7xl mx-auto space-y-12">
        <div className="border-b border-border dark:border-gray-800 pb-6">
          <h2 className="text-2xl sm:text-3xl font-bold text-primary dark:text-white font-display">
            Life of a Request: Microsecond Execution Pipeline
          </h2>
          <p className="text-secondary dark:text-gray-400 text-sm mt-1">
            Total end-to-end execution budget: 1.2 milliseconds global P99
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {TIMELINE_STAGES.map((t) => (
            <Card key={t.stage} className="p-6 space-y-4 border-border dark:border-gray-800 bg-white dark:bg-[#111827] relative">
              <div className="flex items-center justify-between text-xs font-mono">
                <span className="font-bold text-accent">{t.stage}</span>
                <span className="px-2 py-0.5 rounded bg-primary dark:bg-accent text-white font-bold">{t.time}</span>
              </div>
              <h3 className="text-lg font-bold text-primary dark:text-white font-display">{t.title}</h3>
              <p className="text-xs text-secondary dark:text-gray-300 leading-relaxed">{t.description}</p>
            </Card>
          ))}
        </div>
      </section>

      {/* Interactive Architecture Vector Section */}
      <section className="py-16 bg-bg-main dark:bg-[#0B0F17] border-y border-border dark:border-gray-800 px-4 sm:px-8">
        <div className="max-w-7xl mx-auto space-y-8">
          <div className="text-center max-w-2xl mx-auto space-y-3">
            <h2 className="text-3xl font-bold text-primary dark:text-white font-display">
              Multi-Region Consensus & Mesh Topology
            </h2>
            <p className="text-secondary dark:text-gray-400 text-sm">
              38 Edge Nodes synchronized via zero-copy QUIC transport tunnels.
            </p>
          </div>

          <div className="bg-white dark:bg-[#111827] border border-border dark:border-gray-800 rounded-3xl p-8 sm:p-12 shadow-card overflow-hidden">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center font-mono">
              <div className="p-6 rounded-2xl bg-bg-main dark:bg-[#0D1117] border border-border dark:border-gray-800 space-y-3">
                <div className="w-10 h-10 rounded-xl bg-primary dark:bg-accent text-white flex items-center justify-center mx-auto shadow-sm">
                  <Globe className="w-5 h-5" />
                </div>
                <h3 className="text-base font-bold text-primary dark:text-white font-display">Edge Ingress PoP</h3>
                <p className="text-xs text-secondary dark:text-gray-300 font-sans leading-relaxed">
                  Anycast routing instantly anchors client connections to nearest edge server.
                </p>
                <div className="text-[11px] text-emerald-600 dark:text-emerald-400 font-bold pt-1">Latency &lt; 0.5ms</div>
              </div>

              <div className="p-6 rounded-2xl bg-white dark:bg-[#161D2A] border-2 border-accent shadow-glow space-y-3">
                <div className="w-10 h-10 rounded-xl bg-accent text-white flex items-center justify-center mx-auto shadow-sm">
                  <Cpu className="w-5 h-5" />
                </div>
                <h3 className="text-base font-bold text-primary dark:text-white font-display">WASM Core Engine</h3>
                <p className="text-xs text-secondary dark:text-gray-300 font-sans leading-relaxed">
                  Isolated V8 sandbox executes custom filters with zero garbage collection pauses.
                </p>
                <div className="text-[11px] text-accent font-bold pt-1">10M+ Isolated Micro-tasks</div>
              </div>

              <div className="p-6 rounded-2xl bg-bg-main dark:bg-[#0D1117] border border-border dark:border-gray-800 space-y-3">
                <div className="w-10 h-10 rounded-xl bg-primary dark:bg-accent text-white flex items-center justify-center mx-auto shadow-sm">
                  <Database className="w-5 h-5" />
                </div>
                <h3 className="text-base font-bold text-primary dark:text-white font-display">Durable Ledger Store</h3>
                <p className="text-xs text-secondary dark:text-gray-300 font-sans leading-relaxed">
                  Raft consensus replicates immutable state across 3 independent cloud providers.
                </p>
                <div className="text-[11px] text-emerald-600 dark:text-emerald-400 font-bold pt-1">100% Data Durability</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Security & SOC2 Section */}
      <section className="py-24 px-4 sm:px-8 max-w-7xl mx-auto space-y-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-6 space-y-6">
            <span className="text-xs font-semibold text-accent uppercase tracking-widest font-display">
              ENTERPRISE SECURITY
            </span>
            <h2 className="text-3xl sm:text-4xl font-bold text-primary dark:text-white font-display tracking-tight">
              Bank-Grade Security Built Into Every Layer.
            </h2>
            <p className="text-secondary dark:text-gray-300 text-base leading-relaxed">
              PulseOS enforces strict zero-trust architecture. All data payload streams are encrypted at rest and in transit using hardware security modules.
            </p>

            <ul className="space-y-4.5 text-sm">
              {[
                "SOC2 Type II & ISO27001 Audited Annually",
                "AES-256-GCM Payload Encryption with HSM Key Management",
                "Strict Zero-Trust RBAC & Fine-Grained API Tokens",
                "Automated Continuous Vulnerability & Dependency Scans",
              ].map((item) => (
                <li key={item} className="flex items-center gap-3 text-primary dark:text-gray-200 font-medium">
                  <CheckCircle2 className="w-5 h-5 text-emerald-600 dark:text-emerald-400 flex-shrink-0" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-6">
            <Card className="p-8 sm:p-10 bg-primary dark:bg-[#111827] border border-border dark:border-gray-800 text-white space-y-8 shadow-card">
              <div className="flex items-center gap-3">
                <Lock className="w-6 h-6 text-accent" />
                <h3 className="text-xl font-bold font-display text-white">Compliance Certifications</h3>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs font-mono">
                <div className="p-4 rounded-xl bg-white/10 dark:bg-white/5 border border-white/15 dark:border-gray-700/60 space-y-1">
                  <p className="text-white/60 dark:text-gray-400">AUDIT STATUS</p>
                  <p className="text-sm font-bold text-emerald-400">SOC2 TYPE II PASSED</p>
                </div>
                <div className="p-4 rounded-xl bg-white/10 dark:bg-white/5 border border-white/15 dark:border-gray-700/60 space-y-1">
                  <p className="text-white/60 dark:text-gray-400">ENCRYPTION</p>
                  <p className="text-sm font-bold text-accent">TLS 1.3 / AES-256</p>
                </div>
              </div>

              <div className="pt-2">
                <Link href="/contact" className="block">
                  <Button variant="accent" size="md" className="w-full">
                    Request Security Audit Report
                  </Button>
                </Link>
              </div>
            </Card>
          </div>
        </div>
      </section>
    </>
  );
}
