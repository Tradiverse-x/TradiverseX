import { CheckCircle2, Zap, ArrowRight, Crown, Star } from "lucide-react";
import { Link, useSearch } from "wouter";
import { useAuth } from "@/context/AuthContext";

const GOLD = "#D4A017";
const GOLD_LIGHT = "#F0C040";

const PREMIUM_PERKS = [
  "All 18 in-depth lessons fully unlocked",
  "All quizzes & knowledge tests available",
  "Guided Beginner Path — step-by-step",
  "Full trading glossary access",
];

const PRO_PERKS = [
  "Trading Journal — log & review every trade",
  "Trading Calendar — visualize P&L by day",
  "Analytics Dashboard — win rate, profit factor & more",
  "Pass Your Combine — all 12 modules unlocked",
];

export default function PaymentSuccessPage() {
  const { user, activatePremium, activateProTools } = useAuth();
  const search = useSearch();
  const params = new URLSearchParams(search);
  const type = params.get("type") ?? "subscription";
  const isProTools = type === "protools";

  if (isProTools) {
    return (
      <div className="min-h-[80vh] flex items-center justify-center px-4 py-12">
        <div
          className="relative w-full max-w-sm rounded-3xl overflow-hidden shadow-2xl"
          style={{
            background: "linear-gradient(160deg, #0a0a0a 0%, #111111 60%, #0f0f0f 100%)",
            border: `1px solid rgba(212,160,23,0.35)`,
          }}
        >
          {/* Gold top line */}
          <div className="absolute top-0 left-0 right-0 h-[2px]" style={{ background: `linear-gradient(90deg, transparent, ${GOLD}, ${GOLD_LIGHT}, ${GOLD}, transparent)` }} />

          {/* Header */}
          <div className="px-8 pt-12 pb-7 text-center">
            <div className="relative w-16 h-16 rounded-2xl flex items-center justify-center mb-5 mx-auto" style={{ background: `rgba(212,160,23,0.1)`, border: `1px solid rgba(212,160,23,0.3)`, boxShadow: `0 0 32px rgba(212,160,23,0.2)` }}>
              <Zap className="w-8 h-8" style={{ color: GOLD_LIGHT }} fill={GOLD_LIGHT} />
            </div>

            <div className="flex justify-center mb-4">
              <span className="inline-flex items-center gap-1.5 text-[10px] font-black uppercase tracking-[0.12em] px-3 py-1.5 rounded-full" style={{ background: `rgba(212,160,23,0.1)`, color: GOLD_LIGHT, border: `1px solid rgba(212,160,23,0.3)` }}>
                <Zap className="w-2.5 h-2.5" fill="currentColor" />
                Pro Tools Unlocked
              </span>
            </div>

            <h1 className="text-[26px] font-black text-white leading-tight mb-2">
              Welcome to<br />Pro Tools
            </h1>
            <p className="text-[13px] leading-relaxed" style={{ color: "#8a8a8a" }}>
              Lifetime access. No limits. Everything unlocked.
            </p>
          </div>

          {/* Gold divider */}
          <div className="h-px mx-6" style={{ background: `linear-gradient(90deg, transparent, rgba(212,160,23,0.3), transparent)` }} />

          {/* Perks */}
          <div className="px-8 py-6 space-y-3.5">
            {PRO_PERKS.map(p => (
              <div key={p} className="flex items-center gap-3">
                <div className="w-5 h-5 rounded-full flex items-center justify-center flex-shrink-0" style={{ background: `rgba(212,160,23,0.1)`, border: `1px solid rgba(212,160,23,0.25)` }}>
                  <Zap className="w-2.5 h-2.5" style={{ color: GOLD }} fill={GOLD} />
                </div>
                <span className="text-[13px] font-medium text-neutral-300">{p}</span>
              </div>
            ))}
          </div>

          {/* Gold divider */}
          <div className="h-px mx-6" style={{ background: `linear-gradient(90deg, transparent, rgba(212,160,23,0.15), transparent)` }} />

          {/* CTAs */}
          <div className="px-8 py-7 flex flex-col gap-3">
            {user && !user.hasProTools && (
              <>
                <button
                  onClick={activateProTools}
                  className="w-full flex items-center justify-center gap-2 text-[14px] font-black rounded-2xl py-4 transition-all hover:opacity-90"
                  style={{ background: `linear-gradient(135deg, ${GOLD} 0%, ${GOLD_LIGHT} 50%, ${GOLD} 100%)`, color: "#0a0a0a", boxShadow: `0 4px 24px rgba(212,160,23,0.35)` }}
                >
                  <Zap className="w-4 h-4" />
                  Activate Pro Tools
                </button>
                <Link href="/" className="text-center text-[12px] transition-colors" style={{ color: "#555" }}>
                  Go to Today →
                </Link>
              </>
            )}

            {user?.hasProTools && (
              <>
                <div className="flex items-center justify-center gap-2 text-sm font-bold" style={{ color: GOLD_LIGHT }}>
                  <CheckCircle2 className="w-4 h-4" /> Pro Tools is active
                </div>
                <Link
                  href="/"
                  className="w-full flex items-center justify-center gap-2 text-[14px] font-black rounded-2xl py-4 transition-all hover:opacity-90"
                  style={{ background: `linear-gradient(135deg, ${GOLD} 0%, ${GOLD_LIGHT} 50%, ${GOLD} 100%)`, color: "#0a0a0a", boxShadow: `0 4px 24px rgba(212,160,23,0.35)` }}
                >
                  Go to Today <ArrowRight className="w-4 h-4" />
                </Link>
              </>
            )}

            {!user && (
              <>
                <Link
                  href="/"
                  className="w-full flex items-center justify-center gap-2 text-[14px] font-black rounded-2xl py-4 transition-all hover:opacity-90"
                  style={{ background: `linear-gradient(135deg, ${GOLD} 0%, ${GOLD_LIGHT} 50%, ${GOLD} 100%)`, color: "#0a0a0a", boxShadow: `0 4px 24px rgba(212,160,23,0.35)` }}
                >
                  Go to Today <ArrowRight className="w-4 h-4" />
                </Link>
                <p className="text-xs text-center" style={{ color: "#555" }}>
                  <Link href="/login" className="underline" style={{ color: GOLD }}>Sign in</Link> to activate your access.
                </p>
              </>
            )}
          </div>
        </div>
      </div>
    );
  }

  // ── Premium (white / silver) ──────────────────────────────────────────────
  return (
    <div className="min-h-[80vh] flex items-center justify-center px-4 py-12">
      <div
        className="relative w-full max-w-sm rounded-3xl overflow-hidden shadow-2xl"
        style={{
          background: "#ffffff",
          border: "1px solid #e0e0e0",
        }}
      >
        {/* Silver top line */}
        <div className="absolute top-0 left-0 right-0 h-[2px]" style={{ background: "linear-gradient(90deg, transparent, #b0b8c8, #d8dde8, #b0b8c8, transparent)" }} />

        {/* Header */}
        <div className="px-8 pt-12 pb-7 text-center" style={{ background: "linear-gradient(160deg, #f8f9fb 0%, #eef0f4 60%, #f4f5f7 100%)" }}>
          <div className="w-16 h-16 rounded-2xl flex items-center justify-center mb-5 mx-auto shadow-sm" style={{ background: "linear-gradient(135deg, #e8eaee, #d4d8e0)", border: "1px solid #d0d4dc" }}>
            <Crown className="w-8 h-8" style={{ color: "#6b7280" }} />
          </div>

          <div className="flex justify-center mb-4">
            <span className="inline-flex items-center gap-1.5 text-[10px] font-black uppercase tracking-[0.12em] px-3 py-1.5 rounded-full" style={{ background: "linear-gradient(135deg, #e8eaee, #d4d8e0)", color: "#6b7280", border: "1px solid #c8cdd6" }}>
              <Star className="w-2.5 h-2.5" fill="currentColor" />
              Premium Active
            </span>
          </div>

          <h1 className="text-[26px] font-black text-neutral-900 leading-tight mb-2">
            You're now a<br />Premium Member
          </h1>
          <p className="text-[13px] text-neutral-400 leading-relaxed">
            Full access is unlocked. Your learning journey starts now.
          </p>
        </div>

        {/* Silver divider */}
        <div className="h-px mx-6" style={{ background: "linear-gradient(90deg, transparent, #d8dde8, transparent)" }} />

        {/* Perks */}
        <div className="px-8 py-6 space-y-3">
          {PREMIUM_PERKS.map(p => (
            <div key={p} className="flex items-center gap-3">
              <div className="w-5 h-5 rounded-full flex items-center justify-center flex-shrink-0" style={{ background: "linear-gradient(135deg, #e4e8f0, #d0d5de)", border: "1px solid #c4cad4" }}>
                <CheckCircle2 className="w-3 h-3" style={{ color: "#6b7280" }} />
              </div>
              <span className="text-[13px] font-medium text-neutral-700">{p}</span>
            </div>
          ))}
        </div>

        {/* Divider */}
        <div className="h-px mx-6" style={{ background: "linear-gradient(90deg, transparent, #e8e8e8, transparent)" }} />

        {/* CTAs */}
        <div className="px-8 py-7 flex flex-col gap-3">
          {user && !user.isPremium && (
            <button
              onClick={activatePremium}
              className="w-full flex items-center justify-center gap-2 text-[14px] font-black rounded-2xl py-4 transition-all hover:opacity-90 mb-1"
              style={{ background: "linear-gradient(135deg, #1a1a1a 0%, #2d2d2d 100%)", color: "#ffffff" }}
            >
              Activate My Subscription
            </button>
          )}

          {user?.isPremium && (
            <div className="flex items-center justify-center gap-2 text-sm font-bold text-neutral-500 mb-1">
              <CheckCircle2 className="w-4 h-4" /> Subscription is active
            </div>
          )}

          <Link
            href="/lessons"
            className="w-full flex items-center justify-center gap-2 text-[14px] font-black rounded-2xl py-4 transition-all hover:opacity-90 shadow-md"
            style={{ background: "linear-gradient(135deg, #1a1a1a 0%, #2d2d2d 100%)", color: "#ffffff" }}
          >
            Continue Your Journey <ArrowRight className="w-4 h-4" />
          </Link>

          {!user && (
            <p className="text-xs text-center text-neutral-400 mt-1">
              <Link href="/login" className="underline text-neutral-600">Sign in</Link> to activate your access.
            </p>
          )}
        </div>
      </div>
    </div>
  );
}
