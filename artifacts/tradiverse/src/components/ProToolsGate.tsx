import { Link } from "wouter";
import { Lock, Sparkles, Zap } from "lucide-react";
import type { ReactNode } from "react";

const GOLD = "#D4A017";
const GOLD_LIGHT = "#F0C040";

interface ProToolsGateProps {
  children: ReactNode;
  enabled: boolean;
  featureName?: string;
}

export default function ProToolsGate({ children, enabled, featureName }: ProToolsGateProps) {
  if (enabled) return <>{children}</>;

  return (
    <div className="relative rounded-2xl overflow-hidden">
      <div className="select-none pointer-events-none" style={{ filter: "blur(5px)", opacity: 0.4 }}>
        {children}
      </div>
      <div className="absolute inset-0 flex items-center justify-center" style={{ background: "rgba(10,10,10,0.75)", backdropFilter: "blur(2px)" }}>
        <div className="text-center px-6 py-8 max-w-sm mx-auto">
          <div className="w-14 h-14 rounded-2xl flex items-center justify-center mx-auto mb-4" style={{ background: "rgba(212,160,23,0.12)", border: `1px solid rgba(212,160,23,0.3)` }}>
            <Lock className="w-7 h-7" style={{ color: GOLD }} />
          </div>
          <div className="inline-flex items-center gap-2 text-xs font-bold px-3 py-1.5 rounded-full mb-3" style={{ background: "rgba(212,160,23,0.1)", color: GOLD, border: `1px solid rgba(212,160,23,0.2)` }}>
            <Zap className="w-3 h-3" />
            Pro Tools Required
          </div>
          <h3 className="text-lg font-extrabold text-white mb-2">
            Unlock Tradiverse.X Pro Tools
          </h3>
          <p className="text-sm text-neutral-400 mb-5 leading-relaxed">
            Access your trading journal, analytics{featureName ? `, ${featureName},` : ","} and combine system.
          </p>
          <Link
            href="/pro-tools"
            className="inline-flex items-center justify-center gap-2 font-bold text-sm rounded-2xl px-6 py-3 transition-all w-full"
            style={{ background: `linear-gradient(135deg, ${GOLD} 0%, ${GOLD_LIGHT} 100%)`, color: "#0a0a0a" }}
          >
            <Sparkles className="w-4 h-4" />
            Unlock for $39.99 — Lifetime Access
          </Link>
          <p className="text-[10px] text-neutral-600 mt-3">Early access pricing · Normally $89.99</p>
        </div>
      </div>
    </div>
  );
}
