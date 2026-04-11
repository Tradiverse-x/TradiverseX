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
      {/* Upgrade banner */}
      <div
        className="rounded-2xl overflow-hidden mb-4 shadow-2xl max-w-xl"
        style={{
          border: `1px solid rgba(212,160,23,0.4)`,
          background: "rgba(10,10,10,0.97)",
        }}
      >
        <div className="flex items-center justify-between gap-3 px-4 py-3">
          <div className="min-w-0">
            <p className="text-white font-bold text-sm leading-tight">
              {isBundleOffer ? "Unlock Pro Tools — $39.99" : "Unlock Pro Tools — $49.99"}
            </p>
            <p className="text-neutral-500 text-[11px] mt-0.5">
              {isBundleOffer ? "Member rate · One-time · Lifetime access" : "One-time · Lifetime access · No subscription"}
            </p>
          </div>
          <a
            href={isBundleOffer ? STRIPE_LINKS.proBundle : STRIPE_LINKS.proFull}
            target="_blank"
            rel="noopener noreferrer"
            className="flex-shrink-0 font-bold text-sm rounded-xl px-4 py-2.5 transition-all whitespace-nowrap"
            style={{
              background: `linear-gradient(135deg, ${GOLD} 0%, ${GOLD_LIGHT} 100%)`,
              color: "#0a0a0a",
              boxShadow: `0 0 12px rgba(212,160,23,0.35)`,
            }}
          >
            Unlock Now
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
