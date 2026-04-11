import { Crown, CheckCircle2, X, ArrowRight, Star } from "lucide-react";
import { Link } from "wouter";

const PERKS = [
  "All 18 in-depth lessons fully unlocked",
  "All quizzes & knowledge tests available",
  "Guided Beginner Path — step-by-step",
  "Full trading glossary access",
  "Trading Journal — log & review every trade",
];

interface Props {
  onClose: () => void;
  showBundleNext?: boolean;
}

export default function PremiumWelcomeModal({ onClose, showBundleNext }: Props) {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4" style={{ background: "rgba(0,0,0,0.65)" }}>
      <div
        className="relative w-full max-w-sm rounded-3xl overflow-hidden shadow-2xl"
        style={{
          background: "#ffffff",
          border: "1px solid #e0e0e0",
          animation: "premiumSlideUp 280ms cubic-bezier(0.16,1,0.3,1) forwards",
        }}
      >
        <style>{`
          @keyframes premiumSlideUp {
            from { opacity: 0; transform: scale(0.93) translateY(16px); }
            to   { opacity: 1; transform: scale(1)   translateY(0); }
          }
          @keyframes shimmer {
            0%   { background-position: -200% center; }
            100% { background-position: 200% center; }
          }
        `}</style>

        {/* Silver top line */}
        <div className="absolute top-0 left-0 right-0 h-[2px]" style={{ background: "linear-gradient(90deg, transparent, #b0b8c8, #d8dde8, #b0b8c8, transparent)" }} />

        {/* Close */}
        <button onClick={onClose} className="absolute top-4 right-4 w-8 h-8 rounded-full flex items-center justify-center transition-colors hover:bg-neutral-100" style={{ background: "#f5f5f5" }}>
          <X className="w-3.5 h-3.5 text-neutral-400" />
        </button>

        {/* Header */}
        <div className="px-8 pt-10 pb-7" style={{ background: "linear-gradient(160deg, #f8f9fb 0%, #eef0f4 60%, #f4f5f7 100%)" }}>
          {/* Icon */}
          <div className="w-16 h-16 rounded-2xl flex items-center justify-center mb-5 mx-auto shadow-sm" style={{ background: "linear-gradient(135deg, #e8eaee, #d4d8e0)", border: "1px solid #d0d4dc" }}>
            <Crown className="w-8 h-8" style={{ color: "#6b7280" }} />
          </div>

          {/* Badge */}
          <div className="flex justify-center mb-4">
            <span className="inline-flex items-center gap-1.5 text-[10px] font-black uppercase tracking-[0.15em] px-3 py-1.5 rounded-full" style={{ background: "linear-gradient(135deg, #e8eaee, #d4d8e0)", color: "#6b7280", border: "1px solid #c8cdd6", letterSpacing: "0.12em" }}>
              <Star className="w-2.5 h-2.5" fill="currentColor" />
              Premium Active
            </span>
          </div>

          <h2 className="text-center text-[24px] font-black text-neutral-900 leading-tight mb-2">
            You're now a<br />Premium Member
          </h2>
          <p className="text-center text-[13px] text-neutral-400 leading-relaxed">
            Full access is unlocked. Your learning journey starts now.
          </p>
        </div>

        {/* Divider */}
        <div className="h-px mx-6" style={{ background: "linear-gradient(90deg, transparent, #d8dde8, transparent)" }} />

        {/* Perks */}
        <div className="px-8 py-6 space-y-3">
          {PERKS.map(p => (
            <div key={p} className="flex items-center gap-3">
              <div className="w-5 h-5 rounded-full flex items-center justify-center flex-shrink-0" style={{ background: "linear-gradient(135deg, #e4e8f0, #d0d5de)", border: "1px solid #c4cad4" }}>
                <CheckCircle2 className="w-3 h-3" style={{ color: "#6b7280" }} />
              </div>
              <span className="text-[13px] font-medium text-neutral-700">{p}</span>
            </div>
          ))}
        </div>

        {/* CTA */}
        <div className="px-8 pb-8 flex flex-col gap-3">
          <Link
            href="/lessons"
            onClick={onClose}
            className="w-full flex items-center justify-center gap-2 text-[14px] font-black rounded-2xl py-4 transition-all hover:opacity-90 shadow-md"
            style={{ background: "linear-gradient(135deg, #1a1a1a 0%, #2d2d2d 100%)", color: "#ffffff" }}
          >
            Continue Your Journey <ArrowRight className="w-4 h-4" />
          </Link>
          {showBundleNext ? (
            <button onClick={onClose} className="text-[12px] text-neutral-400 hover:text-neutral-600 transition-colors">
              See Pro Tools bundle offer →
            </button>
          ) : (
            <button onClick={onClose} className="text-[12px] text-neutral-400 hover:text-neutral-600 transition-colors">
              Dismiss
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
