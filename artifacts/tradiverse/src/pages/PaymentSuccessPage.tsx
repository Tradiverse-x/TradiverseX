import { CheckCircle2, ArrowRight, Sparkles, Zap } from "lucide-react";
import { Link, useSearch } from "wouter";
import { useAuth } from "@/context/AuthContext";

const GOLD = "#D4A017";
const GOLD_LIGHT = "#F0C040";

export default function PaymentSuccessPage() {
  const { user, activatePremium, activateProTools } = useAuth();
  const search = useSearch();
  const params = new URLSearchParams(search);
  const type = params.get("type") ?? "subscription";
  const isProTools = type === "protools";

  return (
    <div className="max-w-md mx-auto text-center py-12">
      <div className={`rounded-3xl border shadow-sm p-8 ${isProTools ? "border-yellow-800/30" : "border-neutral-200 bg-white"}`}
        style={isProTools ? { background: "linear-gradient(135deg, #0d0d0d, #1a1a1a)", border: `1px solid rgba(212,160,23,0.25)` } : {}}>
        <div className="w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-5 shadow-lg"
          style={isProTools ? { background: "rgba(212,160,23,0.12)", border: `1px solid rgba(212,160,23,0.3)` } : { background: "#111" }}>
          {isProTools ? <Zap className="w-8 h-8" style={{ color: GOLD }} /> : <CheckCircle2 className="w-8 h-8 text-white" />}
        </div>

        <div className="inline-flex items-center gap-1.5 text-xs font-bold px-3 py-1.5 rounded-full mb-4"
          style={isProTools ? { background: "rgba(212,160,23,0.1)", color: GOLD, border: `1px solid rgba(212,160,23,0.2)` } : { background: "#f3f4f6", color: "#555" }}>
          {isProTools ? <Zap className="w-3 h-3" /> : <Sparkles className="w-3 h-3" />}
          Payment Complete
        </div>

        <h1 className={`text-2xl font-extrabold mb-2 ${isProTools ? "text-white" : "text-neutral-900"}`}>
          {isProTools ? "Pro Tools Unlocked!" : "Welcome Aboard!"}
        </h1>
        <p className={`text-sm mb-6 leading-relaxed ${isProTools ? "text-neutral-400" : "text-neutral-500"}`}>
          {isProTools
            ? "Your Pro Tools lifetime access is confirmed. The trading journal, calendar, analytics, and combine program are fully unlocked."
            : "Your subscription is active. You now have full access to every lesson, quiz, and resource in Tradiverse.X."}
        </p>

        <div className={`rounded-2xl p-4 mb-6 text-left space-y-2 ${isProTools ? "border" : "bg-neutral-50 border border-neutral-200"}`}
          style={isProTools ? { background: "rgba(212,160,23,0.04)", border: `1px solid rgba(212,160,23,0.15)` } : {}}>
          {(isProTools
            ? ["Trading Journal — log and review every trade", "Trading Calendar — P&L by day visualization", "Analytics Dashboard — win rate, profit factor & more", "Pass Your Combine — all 12 modules unlocked"]
            : ["All 12 lessons unlocked", "All quizzes available", "Guided Start Here path", "Full glossary & resources"]
          ).map((item) => (
            <div key={item} className="flex items-center gap-2">
              <CheckCircle2 className="w-3.5 h-3.5 flex-shrink-0" style={{ color: isProTools ? GOLD : "#555" }} />
              <span className={`text-xs ${isProTools ? "text-neutral-400" : "text-neutral-600"}`}>{item}</span>
            </div>
          ))}
        </div>

        {user && !user.isPremium && !isProTools && (
          <button onClick={activatePremium} className="w-full flex items-center justify-center gap-2 bg-neutral-900 hover:bg-neutral-700 text-white font-bold text-sm rounded-2xl py-3 transition-colors mb-3">
            <Sparkles className="w-4 h-4" />
            Activate My Subscription
          </button>
        )}

        {user && !user.hasProTools && isProTools && (
          <button onClick={activateProTools} className="w-full flex items-center justify-center gap-2 font-bold text-sm rounded-2xl py-3 transition-all mb-3"
            style={{ background: `linear-gradient(135deg, ${GOLD}, ${GOLD_LIGHT})`, color: "#0a0a0a" }}>
            <Zap className="w-4 h-4" />
            Activate Pro Tools
          </button>
        )}

        {((user?.isPremium && !isProTools) || (user?.hasProTools && isProTools)) && (
          <div className="mb-3 text-sm font-medium" style={{ color: isProTools ? GOLD : "#555" }}>
            ✓ {isProTools ? "Pro Tools access is active" : "Subscription is active"}
          </div>
        )}

        <Link href={isProTools ? "/journal" : "/"} className={`flex items-center justify-center gap-2 w-full border font-semibold text-sm rounded-2xl py-3 transition-colors ${isProTools ? "border-neutral-700 text-neutral-400 hover:bg-neutral-800" : "border-neutral-200 text-neutral-700 hover:bg-neutral-50"}`}>
          {isProTools ? "Open Trading Journal" : "Start Learning"}
          <ArrowRight className="w-4 h-4" />
        </Link>

        {!user && (
          <p className="text-xs text-neutral-400 mt-4">
            Make sure you're <Link href="/login" className="underline">signed in</Link> to access your content.
          </p>
        )}
      </div>
    </div>
  );
}
