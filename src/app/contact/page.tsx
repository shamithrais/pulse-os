"use client";

import React, { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { JsonLd } from "@/components/seo/JsonLd";
import { Mail, Phone, MapPin, Clock, CheckCircle2, Send } from "lucide-react";

const contactSchema = z.object({
  fullName: z.string().min(2, "Full name must be at least 2 characters."),
  email: z.string().email("Please enter a valid work email address."),
  company: z.string().min(2, "Company name is required."),
  volume: z.string().min(1, "Please select expected monthly volume."),
  message: z.string().min(10, "Message must be at least 10 characters long."),
});

type ContactFormData = z.infer<typeof contactSchema>;

const inputClasses =
  "w-full px-4 py-3 rounded-xl border border-border dark:border-gray-700 bg-bg-main dark:bg-[#0D1117] text-sm text-primary dark:text-white placeholder:text-secondary/60 dark:placeholder:text-gray-500 focus:outline-none focus:ring-2 focus:ring-accent focus:border-transparent transition-all";

export default function ContactPage() {
  const [submitted, setSubmitted] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
    reset,
  } = useForm<ContactFormData>({
    resolver: zodResolver(contactSchema),
  });

  const onSubmit = async (data: ContactFormData) => {
    await new Promise((resolve) => setTimeout(resolve, 800));
    setSubmitted(true);
    reset();
  };

  return (
    <>
      <JsonLd
        type="BreadcrumbList"
        data={{
          items: [
            { name: "Home", url: "https://pulseos.dev" },
            { name: "Contact", url: "https://pulseos.dev/contact" },
          ],
        }}
      />

      <section className="pt-32 pb-24 px-4 sm:px-8 max-w-7xl mx-auto">
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-accent/10 text-accent text-xs font-semibold uppercase tracking-widest font-display">
            ARCHITECTURE ADVISORY
          </div>
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-primary dark:text-white font-display tracking-tight">
            Connect With Our Infrastructure Engineers.
          </h1>
          <p className="text-secondary dark:text-gray-400 text-lg">
            No aggressive sales tactics. Direct technical consultation with principal systems architects.
          </p>
        </div>

        {/* Split Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Left Column: Contact Form */}
          <div className="lg:col-span-7">
            <Card className="p-8 sm:p-10 border-border dark:border-gray-800 bg-white dark:bg-[#111827] shadow-card">
              {submitted ? (
                <div className="text-center py-12 space-y-6">
                  <div className="w-16 h-16 rounded-full bg-emerald-50 dark:bg-emerald-950/40 text-emerald-600 dark:text-emerald-400 border border-emerald-200 dark:border-emerald-800/40 flex items-center justify-center mx-auto">
                    <CheckCircle2 className="w-8 h-8" />
                  </div>
                  <h2 className="text-2xl font-bold text-primary dark:text-white font-display">
                    Architecture Request Dispatched
                  </h2>
                  <p className="text-secondary dark:text-gray-400 text-sm max-w-md mx-auto">
                    Our Principal Systems Architect will contact you within 15 minutes with initial benchmarks and migration guidance.
                  </p>
                  <Button variant="secondary" size="md" onClick={() => setSubmitted(false)}>
                    Send Another Inquiry
                  </Button>
                </div>
              ) : (
                <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-xs font-semibold text-primary dark:text-white font-display mb-2 uppercase tracking-wider">
                        Full Name *
                      </label>
                      <input
                        {...register("fullName")}
                        placeholder="Elena Rostova"
                        className={inputClasses}
                      />
                      {errors.fullName && (
                        <p className="text-xs text-red-500 mt-1">{errors.fullName.message}</p>
                      )}
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-primary dark:text-white font-display mb-2 uppercase tracking-wider">
                        Work Email *
                      </label>
                      <input
                        {...register("email")}
                        type="email"
                        placeholder="elena@company.com"
                        className={inputClasses}
                      />
                      {errors.email && (
                        <p className="text-xs text-red-500 mt-1">{errors.email.message}</p>
                      )}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-xs font-semibold text-primary dark:text-white font-display mb-2 uppercase tracking-wider">
                        Company Name *
                      </label>
                      <input
                        {...register("company")}
                        placeholder="HyperScale Systems"
                        className={inputClasses}
                      />
                      {errors.company && (
                        <p className="text-xs text-red-500 mt-1">{errors.company.message}</p>
                      )}
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-primary dark:text-white font-display mb-2 uppercase tracking-wider">
                        Monthly Event Volume *
                      </label>
                      <select
                        {...register("volume")}
                        className={inputClasses}
                      >
                        <option value="">Select event throughput</option>
                        <option value="1M-10M">1M - 10M events/mo</option>
                        <option value="10M-50M">10M - 50M events/mo</option>
                        <option value="50M-500M">50M - 500M events/mo</option>
                        <option value="500M+">500M+ Enterprise Scale</option>
                      </select>
                      {errors.volume && (
                        <p className="text-xs text-red-500 mt-1">{errors.volume.message}</p>
                      )}
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-primary dark:text-white font-display mb-2 uppercase tracking-wider">
                      Technical Architecture Requirements *
                    </label>
                    <textarea
                      {...register("message")}
                      rows={4}
                      placeholder="Describe your current cloud setup, latency targets, and target migration timeline..."
                      className={inputClasses}
                    />
                    {errors.message && (
                      <p className="text-xs text-red-500 mt-1">{errors.message.message}</p>
                    )}
                  </div>

                  <Button
                    type="submit"
                    variant="accent"
                    size="lg"
                    isLoading={isSubmitting}
                    className="w-full"
                  >
                    Dispatch Architecture Request <Send className="w-4 h-4 ml-2" />
                  </Button>
                </form>
              )}
            </Card>
          </div>

          {/* Right Column: Office Vector & Details */}
          <div className="lg:col-span-5 space-y-8">
            {/* Response SLA Guarantee Badge */}
            <div className="p-6 rounded-2xl bg-emerald-50 dark:bg-emerald-950/30 border border-emerald-200 dark:border-emerald-800/40 flex items-start gap-4">
              <div className="w-10 h-10 rounded-xl bg-emerald-600 text-white flex items-center justify-center flex-shrink-0">
                <Clock className="w-5 h-5" />
              </div>
              <div>
                <h3 className="text-sm font-bold text-emerald-950 dark:text-emerald-300 font-display">
                  Guaranteed 15-Minute Response SLA
                </h3>
                <p className="text-xs text-emerald-800 dark:text-emerald-400 mt-1">
                  During global market hours, inquiries bypass generic support queues and route directly to senior systems engineers.
                </p>
              </div>
            </div>

            {/* Embedded SVG Office Vector Illustration */}
            <Card className="p-6 bg-gradient-to-br from-white dark:from-[#111827] to-bg-subtle dark:to-[#0D1117] border-border dark:border-gray-800 space-y-4">
              <h3 className="text-base font-bold text-primary dark:text-white font-display">Global Engineering HQ</h3>
              <div className="relative aspect-video rounded-xl bg-primary/5 dark:bg-white/5 border border-border dark:border-gray-800 flex items-center justify-center overflow-hidden">
                <svg className="w-full h-full p-6 text-primary dark:text-white" viewBox="0 0 400 200" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <rect x="50" y="40" width="120" height="120" rx="8" fill="currentColor" opacity="0.8" />
                  <rect x="190" y="70" width="160" height="90" rx="8" fill="#0057FF" opacity="0.8" />
                  <circle cx="110" cy="100" r="16" fill="#0057FF" />
                  <path d="M70 70H150M70 130H150" stroke="#FAFAFA" strokeWidth="2" strokeDasharray="4 4" />
                </svg>
                <span className="absolute bottom-3 left-4 text-[10px] font-mono font-bold text-primary dark:text-white bg-white dark:bg-[#161D2A] px-2 py-0.5 rounded border border-border dark:border-gray-700">
                  SAN FRANCISCO · LONDON · TOKYO
                </span>
              </div>
            </Card>

            {/* Direct Contact Links */}
            <div className="space-y-4 font-sans text-sm">
              <div className="flex items-center gap-3 text-secondary dark:text-gray-400">
                <Mail className="w-4 h-4 text-accent" />
                <span>architecture@pulseos.dev</span>
              </div>
              <div className="flex items-center gap-3 text-secondary dark:text-gray-400">
                <Phone className="w-4 h-4 text-accent" />
                <span>+1 (800) 902-8401</span>
              </div>
              <div className="flex items-center gap-3 text-secondary dark:text-gray-400">
                <MapPin className="w-4 h-4 text-accent" />
                <span>500 Howard Street, Suite 800, San Francisco, CA</span>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
