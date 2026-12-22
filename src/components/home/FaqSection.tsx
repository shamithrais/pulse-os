"use client";

import React from "react";
import { Accordion } from "@/components/ui/Accordion";
import { JsonLd } from "@/components/seo/JsonLd";

const FAQS = [
  {
    id: "faq-1",
    question: "How does PulseOS achieve sub-millisecond global execution SLAs?",
    answer:
      "PulseOS utilizes isolated WebAssembly micro-containers compiled directly into 38 edge bare-metal locations. Requests are processed near the user without traditional TLS handshakes or Docker container startup delays.",
  },
  {
    id: "faq-2",
    question: "Is PulseOS compliant with enterprise SOC2 and HIPAA standards?",
    answer:
      "Yes. PulseOS is fully SOC2 Type II, ISO27001, and HIPAA certified. Every byte traversing our event mesh is encrypted end-to-end using AES-256-GCM and TLS 1.3 with hardware security module (HSM) key rotation.",
  },
  {
    id: "faq-3",
    question: "Can we integrate PulseOS into our existing AWS, GCP, or Azure VPCs?",
    answer:
      "Absoutely. PulseOS provides native VPC Peering, PrivateLink, and hybrid edge gateways so your traffic never traverses the public internet if strict compliance isolation is required.",
  },
  {
    id: "faq-4",
    question: "What happens during a major upstream cloud provider regional failure?",
    answer:
      "PulseOS operates a multi-cloud consensus mesh. If AWS US-East-1 experiences an outage, our mesh autonomously reroutes event streams to GCP or bare-metal edge nodes within 8 milliseconds with zero request drops.",
  },
  {
    id: "faq-5",
    question: "What support SLA is included with Enterprise Grid plans?",
    answer:
      "Enterprise Grid customers receive a guaranteed 15-minute response SLA for critical incidents, 24/7 dedicated Slack/Teams connect channels, and assigned Solutions Architects.",
  },
];

export function FaqSection() {
  return (
    <section className="py-24 bg-bg-main dark:bg-[#0B0F17] border-y border-border dark:border-gray-800 px-4 sm:px-8">
      <JsonLd type="FAQPage" data={{ faqs: FAQS }} />

      <div className="max-w-4xl mx-auto space-y-12">
        <div className="text-center space-y-4">
          <span className="text-xs font-semibold text-accent uppercase tracking-widest font-display">
            ARCHITECTURE ANSWERS
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-primary dark:text-white font-display tracking-tight">
            Frequently Asked Questions.
          </h2>
          <p className="text-secondary dark:text-gray-400 text-base sm:text-lg">
            Everything you need to know about integrating PulseOS into your engineering stack.
          </p>
        </div>

        <Accordion items={FAQS} />
      </div>
    </section>
  );
}
