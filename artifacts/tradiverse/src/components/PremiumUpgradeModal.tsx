import { useEffect, useRef } from "react";
import { X, Check, Lock, CreditCard } from "lucide-react";
import { STRIPE_LINKS } from "@/lib/stripeLinks";

const FEATURES = [
  "Full lesson library — all 18 lessons",
  "All quizzes unlocked",
  "Structured beginner → advanced path",
  "Trading Journal — log every trade",
];

interface PremiumUpgradeModalProps {
  onClose: () => void;
}

export default function PremiumUpgradeModal({ onClose }: PremiumUpgradeModalProps) {
  const overlayRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handler = (e: KeyboardEvent) => { if (e.key === "Escape") onClose(); };
    document.addEventListener("keydown", handler);
    return () => document.removeEventListener("keydown", handler);
  }, [onClose]);

  function handleOverlayClick(e: React.MouseEvent) {
    if (e.target === overlayRef.current) onClose();
  }

  function handleUpgrade() {
    window.location.href = STRIPE_LINKS.premium;
  }

  return (
    <div
      ref={overlayRef}
      onClick={handleOverlayClick}
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
      style={{
        background: "rgba(0,0,0,0.65)",
        animation: "premiumFadeIn 180ms ease-out forwards",
      }}
    >
      <style>{`
        @keyframes premiumFadeIn {
          from { opacity: 0; }
          to { opacity: 1; }
        }
        @keyframes premiumSlideUp {
          from { opacity: 0; transform: scale(0.96) translateY(8px); }
          to { opacity: 1; transform: scale(1) translateY(0); }
        }
      `}</style>

      <div
        className="relative w-full max-w-sm bg-neutral-950 rounded-2xl overflow-hidden"
        style={{
          boxShadow: "0 24px 64px rgba(0,0,0,0.5), 0 4px 16px rgba(0,0,0,0.3)",
          animation: "premiumSlideUp 200ms ease-out forwards",
        }}
      >
        {/* Close button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 w-8 h-8 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center transition-colors z-10"
        >
          <X className="w-4 h-4 text-white/70" />
        </button>

        {/* Top section */}
        <div className="px-8 pt-8 pb-6">
          <div className="inline-flex items-center gap-1.5 bg-white/10 rounded-full px-3 py-1 mb-5">
            <div className="w-1.5 h-1.5 rounded-full bg-white/50" />
            <span className="text-[11px] font-semibold text-white/60 uppercase tracking-wider">Premium</span>
          </div>

          <h2 className="text-[24px] font-black text-white leading-tight mb-2">
            Unlock Full Access
          </h2>
          <p className="text-[14px] text-white/50 leading-relaxed">
            Access the complete Tradiverse.X learning system.
          </p>
        </div>

        {/* Divider */}
        <div className="h-px bg-white/10 mx-8" />

        {/* Features */}
        <div className="px-8 py-5 flex flex-col gap-3">
          {FEATURES.map((f) => (
            <div key={f} className="flex items-start gap-3">
              <div className="w-5 h-5 rounded-full bg-white/15 flex items-center justify-center flex-shrink-0 mt-0.5">
                <Check className="w-3 h-3 text-white" strokeWidth={2.5} />
              </div>
              <span className="text-[13px] text-white/80 leading-snug font-medium">{f}</span>
            </div>
          ))}
        </div>

        {/* Divider */}
        <div className="h-px bg-white/10 mx-8" />

        {/* Pricing + CTA */}
        <div className="px-8 py-6 flex flex-col items-center gap-4">
          <div className="text-center">
            <span className="text-[32px] font-black text-white leading-none">$29.99</span>
            <span className="text-[10px] font-bold tracking-widest uppercase text-white/40 ml-1.5">USD</span>
            <span className="text-[14px] text-white/40 font-medium ml-1">/ month</span>
          </div>

          <p className="text-[12px] text-white/40 text-center -mb-1">
            Start your structured trading journey today.
          </p>

          <button
            onClick={handleUpgrade}
            className="w-full py-3.5 rounded-xl bg-white text-neutral-950 text-[14px] font-bold tracking-wide hover:bg-neutral-100 active:bg-neutral-200 transition-colors duration-150"
          >
            Upgrade Now
          </button>

          <div className="flex flex-col items-center gap-1.5 -mt-1">
            <div className="flex items-center gap-3 text-white/30">
              <span className="flex items-center gap-1">
                <Lock className="w-3 h-3" />
                <span className="text-[11px]">Secure checkout powered by Stripe</span>
              </span>
              <span>·</span>
              <span className="flex items-center gap-1">
                <CreditCard className="w-3 h-3" />
                <span className="text-[11px]">Cancel anytime</span>
              </span>
            </div>
            <p className="text-[10px] text-white/20">No hidden fees.</p>
          </div>

          <button
            onClick={onClose}
            className="text-[13px] text-white/30 hover:text-white/60 transition-colors font-medium"
          >
            Continue with Free Version
          </button>
        </div>
      </div>
    </div>
  );
}
