import type { Metadata, Viewport } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { SmoothScrollProvider } from "@/components/providers/SmoothScrollProvider";
import { Navbar } from "@/components/navigation/Navbar";
import { Footer } from "@/components/navigation/Footer";
import { ReactiveBackground } from "@/components/effects/ReactiveBackground";
import { CursorSpotlight } from "@/components/effects/CursorSpotlight";
import { Preloader } from "@/components/ui/Preloader";
import { MobileFloatingOrbs } from "@/components/effects/MobileFloatingOrbs";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://pulseos.dev"),
  title: {
    default: "PulseOS | Intelligent Operating Infrastructure",
    template: "%s | PulseOS",
  },
  description:
    "The intelligent operating infrastructure for modern SaaS. Ingest millions of events with microsecond SLAs, autonomous self-healing, and zero cold starts.",
  keywords: [
    "infrastructure",
    "operating system",
    "event mesh",
    "webassembly",
    "low latency",
    "edge computing",
    "SaaS platform",
  ],
  authors: [{ name: "PulseOS Team" }],
  creator: "PulseOS Technologies",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://pulseos.dev",
    siteName: "PulseOS",
    title: "PulseOS | Intelligent Operating Infrastructure",
    description: "The intelligent operating infrastructure for modern engineering teams.",
    images: [
      {
        url: "https://pulseos.dev/og-image.png",
        width: 1200,
        height: 630,
        alt: "PulseOS Infrastructure Engine",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "PulseOS | Intelligent Operating Infrastructure",
    description: "The intelligent operating infrastructure for modern engineering teams.",
    images: ["https://pulseos.dev/og-image.png"],
    creator: "@pulseos",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

export const viewport: Viewport = {
  themeColor: "#FAFAFA",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable}`} suppressHydrationWarning>
      <body
        className="bg-bg text-primary font-sans antialiased min-h-screen flex flex-col relative overflow-x-hidden"
        suppressHydrationWarning
      >
        <a href="#main-content" className="skip-to-content">
          Skip to main content
        </a>
        <Preloader />
        <SmoothScrollProvider>
          <ReactiveBackground />
          <MobileFloatingOrbs />
          <CursorSpotlight />
          <Navbar />
          <main id="main-content" className="flex-1 relative z-10">
            {children}
          </main>
          <Footer />
        </SmoothScrollProvider>
      </body>
    </html>
  );
}
