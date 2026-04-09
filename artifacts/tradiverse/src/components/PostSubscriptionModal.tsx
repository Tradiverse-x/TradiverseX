import { Zap, Check, X } from "lucide-react";
import { STRIPE_LINKS } from "@/lib/stripeLinks";

const GOLD = "#D4A017";
const GOLD_LIGHT = "#F0C040";

const FEATURES = [
  "Trading Journal — log and review every trade",
  "Trading Calendar — visualize P&L by day",
  "Analytics Dashboard — win rate, profit factor & more",
  "Pass Your Combine — all 12 modules unlocked",
];

interface Props {
  onClose: () => void;
}

export default function PostSubscriptionModal({ onClose }: Props) {
  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
      style={{ background: "rgba(0,0,0,0.6)" }}
    >
      <div
        className="relative w-full max-w-sm rounded-3xl overflow-hidden shadow-2xl"
        style={{
          background: "linear-gradient(160deg, #111 0%, #1a1a1a 100%)",
          border: `1px solid rgba(212,160,23,0.3)`,
        }}
      >
        {/* Gold top line */}
        <div className="absolute top-0 left-0 right-0 h-px" style={{ background: `linear-gradient(90deg, transparent, ${GOLD}, transparent)` }} />

        {/* Close */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 w-7 h-7 flex items-center justify-center rounded-full transition-colors"
          style={{ background: "rgba(255,255,255,0.06)", color: "#666" }}
        >
          <X className="w-3.5 h-3.5" />
        </button>

        <div className="p-7">
          {/* Success badge */}
          <div className="inline-flex items-center gap-1.5 text-[10px] font-bold px-2.5 py-1 rounded-full mb-4" style={{ background: "rgba(74,222,128,0.1)", color: "#4ade80", border: "1px solid rgba(74,222,128,0.2)" }}>
            <Check className="w-3 h-3" /> Premium Active
          </div>

          <h2 className="text-xl font-extrabold text-white mb-1">Complete your Tradiverse.X setup</h2>
          <p className="text-sm text-neutral-400 mb-5 leading-relaxed">
            You're now on Premium. Add Pro Tools at your exclusive member rate — one payment, lifetime access.
          </p>

          {/* Features */}
          <div className="space-y-2 mb-5">
            {FEATURES.map(f => (
              <div key={f} className="flex items-center gap-2.5">
                <Zap className="w-3.5 h-3.5 flex-shrink-0" style={{ color: GOLD }} />
                <span className="text-xs text-neutral-300">{f}</span>
              </div>
            ))}
          </div>

          {/* Price */}
          <div className="flex items-baseline gap-2 mb-5">
            <span className="text-2xl font-extrabold text-white">$39.99</span>
            <span className="text-sm text-neutral-600 line-through">$49.99</span>
            <span className="text-[11px] font-semibold" style={{ color: GOLD }}>Bundle offer</span>
          </div>

          {/* CTA */}
          <a
            href={STRIPE_LINKS.proToolsBundle}
            target="_blank"
            rel="noopener noreferrer"
            className="block w-full text-center font-bold text-sm rounded-2xl py-3.5 mb-3 transition-all hover:opacity-90"
            style={{ background: `linear-gradient(135deg, ${GOLD} 0%, ${GOLD_LIGHT} 100%)`, color: "#0a0a0a" }}
          >
            Add Pro Tools — $39.99
          </a>

          <button
            onClick={onClose}
            className="block w-full text-center text-[13px] text-neutral-500 hover:text-neutral-300 transition-colors py-1"
          >
            Not now
          </button>
        </div>
      </div>
    </div>
  );
}
