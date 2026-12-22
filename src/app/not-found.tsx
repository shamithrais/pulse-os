import React from "react";
import Link from "next/link";
import { Button } from "@/components/ui/Button";
import { Activity, ArrowLeft } from "lucide-react";

export default function NotFound() {
  return (
    <div className="min-h-[80vh] flex flex-col items-center justify-center px-4 text-center space-y-6 pt-24">
      <div className="w-16 h-16 rounded-2xl bg-primary text-white flex items-center justify-center shadow-card">
        <Activity className="w-8 h-8 text-accent animate-pulse" />
      </div>

      <div className="space-y-2">
        <span className="font-mono text-xs font-bold text-accent uppercase tracking-widest">
          ERROR 404 · EDGE ROUTE UNRESOLVED
        </span>
        <h1 className="text-4xl sm:text-5xl font-extrabold text-primary font-display tracking-tight">
          Page Not Found.
        </h1>
        <p className="text-secondary text-base max-w-md mx-auto">
          The requested endpoint does not exist on the PulseOS edge mesh.
        </p>
      </div>

      <div className="pt-4 flex items-center gap-4">
        <Link href="/">
          <Button variant="primary" size="md" icon magnetic>
            <ArrowLeft className="w-4 h-4 mr-2" /> Return to Core Platform
          </Button>
        </Link>
      </div>
    </div>
  );
}
