import { Zap, Sparkles, Crown } from "lucide-react";
import type { ReactNode } from "react";
import { STRIPE_LINKS } from "@/lib/stripeLinks";

const GOLD = "#D4A017";
const GOLD_LIGHT = "#F0C040";

const SILVER = "#C8C8C8";
const SILVER_LIGHT = "#F0F0F0";

interface ProToolsGateProps {
  children: ReactNode;
  enabled: boolean;
  isPremium?: boolean;
  featureName?: string;
  gateType?: "protools" | "premium";
}

export default function ProToolsGate({ children, enabled, isPremium = false, gateType = "protools" }: ProToolsGateProps) {
  if (enabled) return <>{children}</>;

  const isPremiumGate = gateType === "premium";
  const isBundleOffer = !isPremiumGate && isPremium;

  return (
    <div className="relative">
      {/* Upgrade banner */}
      <div
        className="relative rounded-2xl overflow-hidden mb-4 shadow-2xl max-w-xl"
        style={isPremiumGate ? {
          background: "linear-gradient(135deg, #0a0a0a 0%, #1c1c1c 100%)",
          border: `1px solid rgba(200,200,200,0.35)`,
          boxShadow: `0 8px 32px rgba(0,0,0,0.6), 0 0 0 1px rgba(200,200,200,0.08), 0 0 24px rgba(255,255,255,0.04)`,
        } : {
          background: "linear-gradient(135deg, #111 0%, #1a1a1a 100%)",
          border: `1px solid rgba(212,160,23,0.45)`,
          boxShadow: `0 8px 32px rgba(0,0,0,0.4), 0 0 0 1px rgba(212,160,23,0.12), 0 0 20px rgba(212,160,23,0.08)`,
        }}
      >
        {/* Top accent line */}
        <div
          className="absolute top-0 left-0 right-0 h-px"
          style={{
            background: isPremiumGate
              ? `linear-gradient(90deg, transparent, ${SILVER}, transparent)`
              : `linear-gradient(90deg, transparent, ${GOLD}, transparent)`,
          }}
        />

        <div className="flex items-center gap-3 px-4 py-3">
          {/* Icon */}
          <div
            className="w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0"
            style={isPremiumGate ? {
              background: "rgba(200,200,200,0.12)",
              border: `1px solid rgba(200,200,200,0.28)`,
            } : {
              background: "rgba(212,160,23,0.15)",
              border: `1px solid rgba(212,160,23,0.35)`,
            }}
          >
            {isPremiumGate
              ? <Crown className="w-3.5 h-3.5" style={{ color: SILVER_LIGHT }} />
              : isBundleOffer
                ? <Sparkles className="w-3.5 h-3.5" style={{ color: GOLD }} />
                : <Zap className="w-3.5 h-3.5" style={{ color: GOLD }} />}
          </div>

          <div className="flex-1 min-w-0">
            <p className="text-white font-bold text-sm leading-tight">
              {isPremiumGate
                ? "Unlock Premium — $29.99/month"
                : isBundleOffer
                  ? "Unlock Pro Tools — $39.99"
                  : "Unlock Pro Tools — $49.99"}
            </p>
            <p className="text-neutral-500 text-[11px] mt-0.5">
              {isPremiumGate
                ? "All lessons, quizzes & Trading Journal included"
                : isBundleOffer
                  ? "Member rate · One-time · Lifetime access"
                  : "One-time · Lifetime access · No subscription"}
            </p>
          </div>

          <a
            href={isPremiumGate ? STRIPE_LINKS.premium : isBundleOffer ? STRIPE_LINKS.proBundle : STRIPE_LINKS.proFull}
            target="_blank"
            rel="noopener noreferrer"
            className="flex-shrink-0 font-bold text-sm rounded-xl px-4 py-2.5 transition-all whitespace-nowrap"
            style={isPremiumGate ? {
              background: `linear-gradient(135deg, ${SILVER} 0%, ${SILVER_LIGHT} 100%)`,
              color: "#0a0a0a",
              boxShadow: `0 0 16px rgba(200,200,200,0.18)`,
            } : {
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
