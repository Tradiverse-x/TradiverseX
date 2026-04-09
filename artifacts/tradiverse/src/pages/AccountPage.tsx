import { useState } from "react";
import { useLocation, Link } from "wouter";
import { User, LogOut, Sparkles, CheckCircle2, Crown, ArrowRight, Zap, Lock } from "lucide-react";
import { useAuth } from "@/context/AuthContext";

const GOLD = "#D4A017";

export default function AccountPage() {
  const { user, logout, activatePremium, activateProTools } = useAuth();
  const [, navigate] = useLocation();
  const [simMsg, setSimMsg] = useState("");

  if (!user) {
    navigate("/login");
    return null;
  }

  const handleLogout = () => {
    logout();
    navigate("/");
  };

  return (
    <div className="max-w-md mx-auto">
      <div className="mb-7">
        <h1 className="text-2xl font-bold text-neutral-900">Account</h1>
        <p className="text-neutral-500 text-sm mt-1">Manage your Tradiverse.X membership</p>
      </div>

      {/* Profile card */}
      <div className="bg-white rounded-2xl border border-neutral-200 shadow-sm p-6 mb-4">
        <div className="flex items-center gap-4 mb-5">
          <div className="w-12 h-12 bg-neutral-900 rounded-full flex items-center justify-center">
            <User className="w-6 h-6 text-white" />
          </div>
          <div>
            <p className="text-base font-bold text-neutral-900">{user.name}</p>
            <p className="text-sm text-neutral-500">{user.email}</p>
          </div>
        </div>

        {/* Subscription status */}
        <div className="bg-neutral-50 border border-neutral-200 rounded-xl p-4 mb-3">
          <p className="text-[10px] font-semibold text-neutral-400 uppercase tracking-widest mb-2">Subscription Plan</p>
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              {user.isPremium ? (
                <>
                  <Crown className="w-4 h-4 text-neutral-700" />
                  <span className="text-sm font-bold text-neutral-900">Active Subscription</span>
                  <span className="text-[10px] font-bold px-2 py-0.5 bg-neutral-900 text-white rounded-full">Active</span>
                </>
              ) : (
                <>
                  <span className="text-sm font-bold text-neutral-900">Free</span>
                  <span className="text-[10px] font-medium px-2 py-0.5 bg-neutral-200 text-neutral-600 rounded-full">Limited Access</span>
                </>
              )}
            </div>
            {!user.isPremium && (
              <Link href="/upgrade" className="text-xs font-bold text-neutral-900 border border-neutral-200 rounded-lg px-3 py-1.5 hover:bg-neutral-100 transition-colors">
                Subscribe
              </Link>
            )}
          </div>
          {user.isPremium && (
            <p className="text-[10px] text-neutral-400 mt-1.5">Full access to all lessons, quizzes, and resources.</p>
          )}
        </div>

        {/* Pro Tools status */}
        <div className="rounded-xl p-4" style={{ background: user.hasProTools ? "rgba(212,160,23,0.05)" : "#fafafa", border: user.hasProTools ? `1px solid rgba(212,160,23,0.25)` : "1px solid #e5e5e5" }}>
          <p className="text-[10px] font-semibold uppercase tracking-widest mb-2" style={{ color: user.hasProTools ? GOLD : "#aaa" }}>Pro Tools</p>
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Zap className="w-4 h-4" style={{ color: user.hasProTools ? GOLD : "#ccc" }} />
              {user.hasProTools ? (
                <>
                  <span className="text-sm font-bold text-neutral-900">Pro Tools Active</span>
                  <span className="text-[10px] font-bold px-2 py-0.5 rounded-full" style={{ background: "rgba(212,160,23,0.12)", color: GOLD }}>Lifetime</span>
                </>
              ) : (
                <>
                  <span className="text-sm font-bold text-neutral-500">Pro Tools Locked</span>
                  <Lock className="w-3.5 h-3.5 text-neutral-300" />
                </>
              )}
            </div>
            {!user.hasProTools && (
              <Link href="/pro-tools" className="text-xs font-bold rounded-lg px-3 py-1.5 transition-colors" style={{ background: "rgba(212,160,23,0.1)", color: GOLD, border: `1px solid rgba(212,160,23,0.2)` }}>
                Unlock
              </Link>
            )}
          </div>
          {user.hasProTools ? (
            <p className="text-[10px] mt-1.5" style={{ color: "#aaa" }}>Journal · Calendar · Analytics · Combine Program</p>
          ) : (
            <p className="text-[10px] text-neutral-400 mt-1.5">Journal, calendar, analytics & combine — $39.99 one-time</p>
          )}
        </div>
      </div>

      {/* What's included */}
      {user.isPremium && (
        <div className="bg-neutral-900 rounded-2xl p-5 mb-4 text-white">
          <div className="flex items-center gap-3 mb-3">
            <Sparkles className="w-5 h-5 text-neutral-300" />
            <p className="font-bold">Subscription includes</p>
          </div>
          {["All 12 lessons with visual charts", "All quizzes available", "Guided Start Here path", "Full glossary access"].map((item) => (
            <div key={item} className="flex items-center gap-2 py-0.5">
              <CheckCircle2 className="w-3.5 h-3.5 text-neutral-400 flex-shrink-0" />
              <span className="text-xs text-neutral-300">{item}</span>
            </div>
          ))}
        </div>
      )}

      {/* Upgrade CTAs */}
      {!user.isPremium && (
        <div className="bg-white rounded-2xl border border-neutral-200 shadow-sm p-5 mb-4">
          <p className="text-sm font-bold text-neutral-900 mb-1">Subscribe for full learning access</p>
          <p className="text-xs text-neutral-500 mb-4">Unlock all 12 lessons, quizzes, and resources for $29.99/month.</p>
          <Link href="/upgrade" className="flex items-center justify-center gap-2 w-full bg-neutral-900 hover:bg-neutral-700 text-white font-semibold text-sm rounded-xl py-2.5 transition-colors">
            <Sparkles className="w-4 h-4" />
            View Subscription Plans
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      )}

      {!user.hasProTools && (
        <div className="rounded-2xl p-5 mb-4" style={{ background: "linear-gradient(135deg, #0d0d0d, #1a1a1a)", border: `1px solid rgba(212,160,23,0.25)` }}>
          <p className="text-sm font-bold text-white mb-1">Unlock Pro Tools</p>
          <p className="text-xs text-neutral-400 mb-4">Journal, calendar, analytics & combine program — one-time $39.99 (normally $89.99).</p>
          <Link href="/pro-tools" className="flex items-center justify-center gap-2 w-full font-bold text-sm rounded-xl py-2.5 transition-all"
            style={{ background: `linear-gradient(135deg, ${GOLD}, #F0C040)`, color: "#0a0a0a" }}>
            <Zap className="w-4 h-4" />
            Unlock Pro Tools — $39.99
          </Link>
        </div>
      )}

      {/* Developer testing */}
      <div className="bg-neutral-50 border border-dashed border-neutral-300 rounded-2xl p-4 mb-4">
        <p className="text-[10px] font-bold text-neutral-400 uppercase tracking-widest mb-2">Developer / Testing Mode</p>
        <p className="text-xs text-neutral-500 mb-3">Simulate payments without real Stripe.</p>
        <div className="flex gap-2 flex-wrap">
          {!user.isPremium && (
            <button onClick={() => { activatePremium(); setSimMsg("Subscription activated!"); }}
              className="text-xs font-semibold px-3 py-1.5 bg-neutral-200 text-neutral-700 rounded-xl hover:bg-neutral-300 transition-colors">
              Simulate Subscription
            </button>
          )}
          {!user.hasProTools && (
            <button onClick={() => { activateProTools(); setSimMsg("Pro Tools activated!"); }}
              className="text-xs font-semibold px-3 py-1.5 rounded-xl transition-colors" style={{ background: "rgba(212,160,23,0.12)", color: GOLD }}>
              Simulate Pro Tools
            </button>
          )}
        </div>
        {simMsg && <p className="mt-2 text-xs text-neutral-600 font-medium">✓ {simMsg} Reload the page to see updated access.</p>}
      </div>

      <button onClick={handleLogout} className="flex items-center gap-2 text-sm text-neutral-500 hover:text-neutral-900 transition-colors">
        <LogOut className="w-4 h-4" />
        Sign Out
      </button>
    </div>
  );
}
