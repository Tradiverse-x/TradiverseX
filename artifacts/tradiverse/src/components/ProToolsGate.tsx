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
      {/* Upgrade banner — compact bar */}
      <div
        className="relative rounded-2xl overflow-hidden mb-4"
        style={{
          background: "linear-gradient(135deg, #111 0%, #1a1a1a 100%)",
          border: `1px solid rgba(212,160,23,0.45)`,
          boxShadow: `0 8px 32px rgba(0,0,0,0.4), 0 0 0 1px rgba(212,160,23,0.12), 0 0 20px rgba(212,160,23,0.08)`,
        }}
      >
        <div className="absolute top-0 left-0 right-0 h-px" style={{ background: `linear-gradient(90deg, transparent, ${GOLD}, transparent)` }} />

        <div className="flex items-center gap-3 px-4 py-3">
          {/* Icon */}
          <div
            className="w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0"
            style={{ background: "rgba(212,160,23,0.15)", border: `1px solid rgba(212,160,23,0.35)` }}
          >
            {isBundleOffer
              ? <Sparkles className="w-3.5 h-3.5" style={{ color: GOLD }} />
              : <Zap className="w-3.5 h-3.5" style={{ color: GOLD }} />}
          </div>

          {/* Text — two tight lines */}
          <div className="flex-1 min-w-0">
            <p className="text-[13px] font-bold text-white leading-tight">
              {isBundleOffer ? "Complete your setup" : "Unlock Pro Tools"}
            </p>
            <p className="text-[11px] text-neutral-400 leading-tight mt-0.5">
              Journal · Analytics · Calendar · Combine
            </p>
          </div>

          {/* Button */}
          <a
            href={isBundleOffer ? STRIPE_LINKS.proBundle : STRIPE_LINKS.proFull}
            target="_blank"
            rel="noopener noreferrer"
            className="flex-shrink-0 text-[12px] font-bold rounded-xl px-3.5 py-2 transition-all whitespace-nowrap"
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
      <div
        className="select-none pointer-events-none"
        style={{ opacity: 0.7, filter: "blur(1px)", userSelect: "none" }}
      >
        {children}
      </div>
    </div>
  );
}
