import { X, Zap, BookMarked, CalendarDays, BarChart2, Target, Lock, CreditCard } from "lucide-react";
import { STRIPE_LINKS } from "@/lib/stripeLinks";
import { useEffect } from "react";

const GOLD = "#D4A017";
const GOLD_LIGHT = "#F0C040";

const items = [
  { icon: BookMarked, label: "Trading Journal — log every trade" },
  { icon: CalendarDays, label: "Trading Calendar — P&L by day" },
  { icon: BarChart2, label: "Analytics Dashboard — win rate & more" },
  { icon: Target, label: "Pass Your Combine — all 12 modules" },
];

interface Props {
  isOpen: boolean;
  onClose: () => void;
}

export default function ProToolsModal({ isOpen, onClose }: Props) {
  useEffect(() => {
    if (!isOpen) return;
    const handler = (e: KeyboardEvent) => { if (e.key === "Escape") onClose(); };
    document.addEventListener("keydown", handler);
    return () => document.removeEventListener("keydown", handler);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      {/* Backdrop */}
      <div className="absolute inset-0 bg-black/60 backdrop-blur-[2px]" onClick={onClose} />

      {/* Modal */}
      <div
        className="relative w-full max-w-sm rounded-3xl overflow-hidden shadow-2xl"
        style={{ background: "linear-gradient(160deg, #111 0%, #1a1a1a 100%)", border: `1px solid rgba(212,160,23,0.3)` }}
        onClick={e => e.stopPropagation()}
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
          {/* Icon */}
          <div className="w-12 h-12 rounded-2xl flex items-center justify-center mb-4" style={{ background: "rgba(212,160,23,0.1)", border: `1px solid rgba(212,160,23,0.25)` }}>
            <Zap className="w-6 h-6" style={{ color: GOLD }} />
          </div>

          <div className="inline-flex items-center gap-1.5 text-[10px] font-bold px-2.5 py-1 rounded-full mb-3" style={{ background: "rgba(212,160,23,0.08)", color: GOLD, border: `1px solid rgba(212,160,23,0.2)` }}>
            Pro Tools Required
          </div>

          <h2 className="text-xl font-extrabold text-white mb-1">Unlock Tradiverse.X Pro Tools</h2>
          <p className="text-sm text-neutral-500 mb-5 leading-relaxed">
            Access your trading journal, analytics, calendar, and combine system.
          </p>

          {/* Feature list */}
          <div className="space-y-2 mb-6">
            {items.map(({ icon: Icon, label }) => (
              <div key={label} className="flex items-center gap-2.5">
                <Icon className="w-3.5 h-3.5 flex-shrink-0" style={{ color: GOLD }} />
                <span className="text-xs text-neutral-400">{label}</span>
              </div>
            ))}
          </div>

          {/* Microcopy above CTA */}
          <p className="text-[11px] text-center mb-1" style={{ color: "#666" }}>
            One-time payment. Yours forever. No subscription.
          </p>

          {/* CTA */}
          <a
            href={STRIPE_LINKS.proFull}
            target="_blank"
            rel="noopener noreferrer"
            onClick={onClose}
            className="block w-full text-center font-bold text-sm rounded-2xl py-3.5 mb-2.5 transition-all"
            style={{ background: `linear-gradient(135deg, ${GOLD} 0%, ${GOLD_LIGHT} 100%)`, color: "#0a0a0a" }}
          >
            Unlock for $49.99 — Lifetime Access
          </a>

          {/* Trust block */}
          <div className="flex flex-col items-center gap-1">
            <div className="flex items-center gap-2" style={{ color: "#555" }}>
              <Lock className="w-2.5 h-2.5" />
              <span className="text-[10px]">Secure checkout powered by Stripe</span>
              <span style={{ color: "#333" }}>·</span>
              <CreditCard className="w-2.5 h-2.5" />
              <span className="text-[10px]">No hidden fees</span>
            </div>
            <p className="text-[9px]" style={{ color: "#444" }}>Early access pricing · Normally $99.99</p>
          </div>
        </div>
      </div>
    </div>
  );
}
