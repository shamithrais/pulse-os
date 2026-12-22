import React from "react";

export const metadata = {
  title: "Privacy Policy | PulseOS",
  description: "PulseOS Enterprise Data Privacy and Protection Policy.",
};

export default function PrivacyPage() {
  return (
    <article className="pt-32 pb-24 px-4 sm:px-8 max-w-4xl mx-auto space-y-8 font-sans">
      <div className="border-b border-border pb-6 space-y-2">
        <span className="text-xs font-mono text-accent font-semibold uppercase">LEGAL COMPLIANCE</span>
        <h1 className="text-4xl font-bold text-primary font-display">Privacy Policy</h1>
        <p className="text-xs text-secondary font-mono">Last Updated: July 24, 2026</p>
      </div>

      <div className="space-y-6 text-sm text-secondary leading-relaxed">
        <section className="space-y-3">
          <h2 className="text-lg font-bold text-primary font-display">1. Information Collection & Usage</h2>
          <p>
            PulseOS Technologies Inc. ("PulseOS", "we", "our") operates as a data processor for customer telemetry and event streams. We collect minimal operational metrics required to execute zero-latency WebAssembly workloads.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="text-lg font-bold text-primary font-display">2. Payload Encryption & Isolation</h2>
          <p>
            Customer payload data traversing the PulseOS edge mesh is encrypted in transit via TLS 1.3 and at rest using AES-256-GCM. We do not inspect, retain, or monetize customer application payloads.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="text-lg font-bold text-primary font-display">3. Third-Party Disclosures & SOC2 Standards</h2>
          <p>
            We strictly do not sell customer operational data. Infrastructure logs are accessible only to authenticated organization members with explicit RBAC privileges.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="text-lg font-bold text-primary font-display">4. Contact Privacy Officer</h2>
          <p>
            For privacy audits, GDPR data subject requests, or security disclosures, contact privacy@pulseos.dev.
          </p>
        </section>
      </div>
    </article>
  );
}
