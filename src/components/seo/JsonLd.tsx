import React from "react";

interface JsonLdProps {
  type: "Organization" | "SoftwareApplication" | "FAQPage" | "BreadcrumbList";
  data?: Record<string, any>;
}

export function JsonLd({ type, data }: JsonLdProps) {
  let schema: Record<string, any> = {};

  if (type === "Organization") {
    schema = {
      "@context": "https://schema.org",
      "@type": "Organization",
      name: "PulseOS",
      url: "https://pulseos.dev",
      logo: "https://pulseos.dev/icon.png",
      sameAs: [
        "https://twitter.com/pulseos",
        "https://github.com/pulseos",
        "https://linkedin.com/company/pulseos",
      ],
      description:
        "The Intelligent Infrastructure Operating System for Enterprise Engineering and Revenue Optimization.",
    };
  } else if (type === "SoftwareApplication") {
    schema = {
      "@context": "https://schema.org",
      "@type": "SoftwareApplication",
      name: "PulseOS Enterprise Platform",
      operatingSystem: "Cloud / All Platform",
      applicationCategory: "BusinessApplication",
      aggregateRating: {
        "@type": "AggregateRating",
        ratingValue: "4.95",
        ratingCount: "1420",
      },
      offers: {
        "@type": "Offer",
        price: "0",
        priceCurrency: "USD",
      },
    };
  } else if (type === "FAQPage" && data?.faqs) {
    schema = {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: data.faqs.map((faq: { question: string; answer: string }) => ({
        "@type": "Question",
        name: faq.question,
        acceptedAnswer: {
          "@type": "Answer",
          text: faq.answer,
        },
      })),
    };
  } else if (type === "BreadcrumbList" && data?.items) {
    schema = {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: data.items.map((item: { name: string; url: string }, index: number) => ({
        "@type": "ListItem",
        position: index + 1,
        name: item.name,
        item: item.url,
      })),
    };
  }

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
}
