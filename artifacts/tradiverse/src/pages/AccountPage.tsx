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
          {user.picture ? (
            <img src={user.picture} alt={user.name} className="w-12 h-12 rounded-full object-cover ring-2 ring-neutral-100" />
          ) : (
            <div className="w-12 h-12 bg-neutral-900 rounded-full flex items-center justify-center">
              <User className="w-6 h-6 text-white" />
            </div>
          )}
          <div>
            <div className="flex items-center gap-2">
              <p className="text-base font-bold text-neutral-900">{user.name}</p>
              {user.googleId && (
                <span className="flex items-center gap-1 text-[10px] text-neutral-500 bg-neutral-100 px-1.5 py-0.5 rounded-full font-medium">
                  <svg className="w-2.5 h-2.5" viewBox="0 0 24 24"><path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/><path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/><path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/><path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/></svg>
                  Google
                </span>
              )}
            </div>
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
            <p className="text-[10px] text-neutral-400 mt-1.5">Journal, calendar, analytics & combine — $49.99 one-time</p>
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
          <p className="text-xs text-neutral-400 mb-4">Journal, calendar, analytics & combine program — one-time $49.99 (normally $99.99).</p>
          <Link href="/pro-tools" className="flex items-center justify-center gap-2 w-full font-bold text-sm rounded-xl py-2.5 transition-all"
            style={{ background: `linear-gradient(135deg, ${GOLD}, #F0C040)`, color: "#0a0a0a" }}>
            <Zap className="w-4 h-4" />
            Unlock Pro Tools — $49.99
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
