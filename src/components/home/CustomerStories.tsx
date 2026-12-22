"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { Quote, Star } from "lucide-react";
import { Card } from "@/components/ui/Card";

const TESTIMONIALS = [
  {
    id: "story-1",
    author: "Elena Rostova",
    role: "VP of Engineering",
    company: "HyperScale Global",
    metric: "4.2x Faster Ingress",
    quote:
      "Migrating our core telemetry pipeline to PulseOS reduced our global P99 API latency from 180ms to 1.2ms overnight. It's the most polished infrastructure software we've ever operated.",
    rating: 5,
  },
  {
    id: "story-2",
    author: "Marcus Vance",
    role: "Chief Architect",
    company: "FinTech Ledger Corp",
    metric: "$1.4M Cloud Savings",
    quote:
      "PulseOS eliminated our Kubernetes maintenance overhead completely. The autonomous failover handled a major cloud region disruption without missing a single financial event transaction.",
    rating: 5,
  },
  {
    id: "story-3",
    author: "Sophia Chen",
    role: "Head of Infrastructure",
    company: "Nexus AI Platform",
    metric: "99.999% SLA Kept",
    quote:
      "The engineering quality and attention to detail in PulseOS are staggering. It feels like software designed by Stripe and Apple engineering leaders together.",
    rating: 5,
  },
];

export function CustomerStories() {
  const [activeId, setActiveId] = useState<string>("story-1");

  return (
    <section className="py-24 px-4 sm:px-8 max-w-7xl mx-auto space-y-12">
      <div className="text-center max-w-3xl mx-auto space-y-4">
        <span className="text-xs font-semibold text-accent uppercase tracking-widest font-display">
          CUSTOMER IMPACT
        </span>
        <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-primary dark:text-white font-display tracking-tight">
          Trusted by standard-setting engineering teams.
        </h2>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {TESTIMONIALS.map((t) => {
          const isActive = activeId === t.id;
          return (
            <motion.div
              key={t.id}
              onClick={() => setActiveId(t.id)}
              whileHover={{ y: -6 }}
              transition={{ duration: 0.3 }}
              className="cursor-pointer"
            >
              <Card
                className={`h-full flex flex-col justify-between p-8 border transition-all duration-300 ${
                  isActive
                    ? "border-primary dark:border-accent shadow-card ring-1 ring-primary/20 dark:ring-accent/20 bg-white dark:bg-[#111827]"
                    : "border-border dark:border-gray-800 bg-bg-card dark:bg-[#111827] hover:border-primary/40 dark:hover:border-gray-700"
                }`}
              >
                <div className="space-y-6">
                  <div className="flex items-center justify-between">
                    <span className="px-3 py-1 rounded-full bg-accent/10 text-accent font-mono text-xs font-bold">
                      {t.metric}
                    </span>
                    <div className="flex text-amber-400">
                      {[...Array(t.rating)].map((_, i) => (
                        <Star key={i} className="w-3.5 h-3.5 fill-current" />
                      ))}
                    </div>
                  </div>

                  <p className="text-primary dark:text-gray-200 text-base leading-relaxed font-sans italic">
                    "{t.quote}"
                  </p>
                </div>

                <div className="pt-6 border-t border-border dark:border-gray-800 mt-6 flex items-center justify-between">
                  <div>
                    <h3 className="text-sm font-bold text-primary dark:text-white font-display">{t.author}</h3>
                    <p className="text-xs text-secondary dark:text-gray-400">{t.role}, {t.company}</p>
                  </div>
                  <Quote className="w-5 h-5 text-secondary/30 dark:text-gray-600" />
                </div>
              </Card>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
}
