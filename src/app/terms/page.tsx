import React from "react";

export const metadata = {
  title: "Terms of Service | PulseOS",
  description: "PulseOS Enterprise Platform Terms of Service and Master Subscription Agreement.",
};

export default function TermsPage() {
  return (
    <article className="pt-32 pb-24 px-4 sm:px-8 max-w-4xl mx-auto space-y-8 font-sans">
      <div className="border-b border-border pb-6 space-y-2">
        <span className="text-xs font-mono text-accent font-semibold uppercase">AGREEMENT</span>
        <h1 className="text-4xl font-bold text-primary font-display">Terms of Service</h1>
        <p className="text-xs text-secondary font-mono">Last Updated: July 24, 2026</p>
      </div>

      <div className="space-y-6 text-sm text-secondary leading-relaxed">
        <section className="space-y-3">
          <h2 className="text-lg font-bold text-primary font-display">1. Master Subscription Agreement</h2>
          <p>
            By deploying workloads on the PulseOS infrastructure platform, your organization agrees to adhere to our SLA terms, acceptable use policies, and API rate limits.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="text-lg font-bold text-primary font-display">2. Service Level Guarantees (SLA)</h2>
          <p>
            Growth and Enterprise plans include uptime availability guarantees ranging from 99.9% to 99.999%. Detailed uptime credits apply according to your plan schedule.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="text-lg font-bold text-primary font-display">3. Intellectual Property Rights</h2>
          <p>
            You retain 100% ownership of your WebAssembly binaries, code filters, and event payloads. PulseOS retains ownership of the underlying core platform infrastructure.
          </p>
        </section>
      </div>
    </article>
  );
}
