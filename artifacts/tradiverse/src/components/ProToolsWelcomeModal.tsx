import { Zap, X, ArrowRight } from "lucide-react";
import { Link } from "wouter";

const GOLD = "#D4A017";
const GOLD_LIGHT = "#F0C040";

const PERKS = [
  "Trading Journal — log & review every trade",
  "Trading Calendar — visualize P&L by day",
  "Analytics Dashboard — win rate, profit factor & more",
  "Pass Your Combine — all 12 modules unlocked",
];

interface Props {
  onClose: () => void;
}

export default function ProToolsWelcomeModal({ onClose }: Props) {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4" style={{ background: "rgba(0,0,0,0.75)" }}>
      <div
        className="relative w-full max-w-sm rounded-3xl overflow-hidden shadow-2xl"
        style={{
          background: "linear-gradient(160deg, #0a0a0a 0%, #111111 60%, #0f0f0f 100%)",
          border: `1px solid rgba(212,160,23,0.35)`,
          animation: "proSlideUp 280ms cubic-bezier(0.16,1,0.3,1) forwards",
        }}
      >
        <style>{`
          @keyframes proSlideUp {
            from { opacity: 0; transform: scale(0.93) translateY(16px); }
            to   { opacity: 1; transform: scale(1)   translateY(0); }
          }
          @keyframes goldPulse {
            0%, 100% { opacity: 0.6; }
            50%       { opacity: 1; }
          }
        `}</style>

        {/* Gold top line */}
        <div className="absolute top-0 left-0 right-0 h-[2px]" style={{ background: `linear-gradient(90deg, transparent, ${GOLD}, ${GOLD_LIGHT}, ${GOLD}, transparent)` }} />

        {/* Close */}
        <button onClick={onClose} className="absolute top-4 right-4 w-8 h-8 rounded-full flex items-center justify-center transition-colors" style={{ background: "rgba(255,255,255,0.06)" }}>
          <X className="w-3.5 h-3.5 text-neutral-500" />
        </button>

        {/* Header */}
        <div className="px-8 pt-10 pb-7">
          {/* Icon with glow */}
          <div className="relative w-16 h-16 rounded-2xl flex items-center justify-center mb-5 mx-auto" style={{ background: `rgba(212,160,23,0.1)`, border: `1px solid rgba(212,160,23,0.3)`, boxShadow: `0 0 32px rgba(212,160,23,0.2)` }}>
            <Zap className="w-8 h-8" style={{ color: GOLD_LIGHT }} fill={GOLD_LIGHT} />
            {/* glow dot */}
            <div className="absolute inset-0 rounded-2xl" style={{ boxShadow: `inset 0 0 12px rgba(212,160,23,0.15)` }} />
          </div>

          {/* Badge */}
          <div className="flex justify-center mb-4">
            <span className="inline-flex items-center gap-1.5 text-[10px] font-black uppercase tracking-[0.15em] px-3 py-1.5 rounded-full" style={{ background: `rgba(212,160,23,0.1)`, color: GOLD_LIGHT, border: `1px solid rgba(212,160,23,0.3)` }}>
              <Zap className="w-2.5 h-2.5" fill="currentColor" />
              Pro Tools Unlocked
            </span>
          </div>

          <h2 className="text-center text-[24px] font-black text-white leading-tight mb-2">
            Welcome to<br />Pro Tools
          </h2>
          <p className="text-center text-[13px] leading-relaxed" style={{ color: "#8a8a8a" }}>
            Lifetime access. No limits. Everything unlocked.
          </p>
        </div>

        {/* Gold divider */}
        <div className="h-px mx-6" style={{ background: `linear-gradient(90deg, transparent, rgba(212,160,23,0.3), transparent)` }} />

        {/* Perks */}
        <div className="px-8 py-6 space-y-3.5">
          {PERKS.map(p => (
            <div key={p} className="flex items-center gap-3">
              <div className="w-5 h-5 rounded-full flex items-center justify-center flex-shrink-0" style={{ background: `rgba(212,160,23,0.1)`, border: `1px solid rgba(212,160,23,0.25)` }}>
                <Zap className="w-2.5 h-2.5" style={{ color: GOLD }} fill={GOLD} />
              </div>
              <span className="text-[13px] font-medium text-neutral-300">{p}</span>
            </div>
          ))}
        </div>

        {/* CTA */}
        <div className="px-8 pb-8 flex flex-col gap-3">
          <Link
            href="/"
            onClick={onClose}
            className="w-full flex items-center justify-center gap-2 text-[14px] font-black rounded-2xl py-4 transition-all hover:opacity-90"
            style={{ background: `linear-gradient(135deg, ${GOLD} 0%, ${GOLD_LIGHT} 50%, ${GOLD} 100%)`, color: "#0a0a0a", boxShadow: `0 4px 24px rgba(212,160,23,0.35)` }}
          >
            Go to Today <ArrowRight className="w-4 h-4" />
          </Link>
          <button onClick={onClose} className="text-[12px] transition-colors" style={{ color: "#555" }}>
            Dismiss
          </button>
        </div>
      </div>
    </div>
  );
}
