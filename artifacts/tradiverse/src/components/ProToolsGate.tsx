import { Zap, Sparkles } from "lucide-react";
import type { ReactNode } from "react";
import { STRIPE_LINKS } from "@/lib/stripeLinks";

const GOLD = "#D4A017";
const GOLD_LIGHT = "#F0C040";

interface ProToolsGateProps {
  children: ReactNode;
  enabled: boolean;
  isPremium?: boolean;
  featureName?: string;
}

export default function ProToolsGate({ children, enabled, isPremium = false }: ProToolsGateProps) {
  if (enabled) return <>{children}</>;

  const isBundleOffer = isPremium;

  return (
    <div className="relative">
      {/* Upgrade banner — top of page */}
      <div
        className="relative rounded-2xl overflow-hidden mb-4"
        style={{
          background: "linear-gradient(135deg, #111 0%, #1a1a1a 100%)",
          border: `1px solid rgba(212,160,23,0.45)`,
          boxShadow: `0 8px 32px rgba(0,0,0,0.4), 0 0 0 1px rgba(212,160,23,0.12), 0 0 20px rgba(212,160,23,0.08)`,
        }}
      >
        <div className="absolute top-0 left-0 right-0 h-px" style={{ background: `linear-gradient(90deg, transparent, ${GOLD}, transparent)` }} />
        <div className="flex items-center gap-4 px-5 py-4">
          <div
            className="w-9 h-9 rounded-xl flex items-center justify-center flex-shrink-0"
            style={{ background: "rgba(212,160,23,0.15)", border: `1px solid rgba(212,160,23,0.35)` }}
          >
            {isBundleOffer
              ? <Sparkles className="w-4 h-4" style={{ color: GOLD }} />
              : <Zap className="w-4 h-4" style={{ color: GOLD }} />}
          </div>
          <div className="flex-1 min-w-0">
            {isBundleOffer ? (
              <>
                <p className="text-sm font-bold text-white leading-tight">Complete your setup</p>
                <p className="text-[11px] leading-tight mt-0.5" style={{ color: GOLD }}>Add Pro Tools for $39.99 — bundle offer for Premium members</p>
                <p className="text-[10px] text-neutral-500 mt-0.5 leading-tight">Journal · Analytics · Calendar · Combine Program</p>
              </>
            ) : (
              <>
                <p className="text-sm font-bold text-white leading-tight">Unlock Tradiverse.X Pro Tools</p>
                <p className="text-[11px] leading-tight mt-0.5" style={{ color: GOLD }}>Unlock your full trading system</p>
                <p className="text-[10px] text-neutral-500 mt-0.5 leading-tight">Journal · Analytics · Calendar · Combine Program</p>
              </>
            )}
          </div>
          <a
            href={isBundleOffer ? STRIPE_LINKS.proBundle : STRIPE_LINKS.proFull}
            target="_blank"
            rel="noopener noreferrer"
            className="flex-shrink-0 text-xs font-bold rounded-xl px-4 py-2.5 transition-all whitespace-nowrap"
            style={{
              background: `linear-gradient(135deg, ${GOLD} 0%, ${GOLD_LIGHT} 100%)`,
              color: "#0a0a0a",
              pointerEvents: "auto",
              boxShadow: `0 0 12px rgba(212,160,23,0.4)`,
            }}
          >
            {isBundleOffer ? "$39.99 — Member Rate" : "$49.99 — Lifetime"}
          </a>
        </div>
      </div>

      {/* Blurred content preview */}
      <div className="relative overflow-hidden" style={{ maxHeight: 400 }}>
        <div
          className="select-none pointer-events-none"
          style={{ opacity: 0.7, filter: "blur(1px)", userSelect: "none" }}
        >
          {children}
        </div>
        <div
          className="absolute bottom-0 left-0 right-0 h-24 pointer-events-none"
          style={{ background: "linear-gradient(to bottom, transparent, #f5f5f5)" }}
        />
      </div>
    </div>
  );
}
