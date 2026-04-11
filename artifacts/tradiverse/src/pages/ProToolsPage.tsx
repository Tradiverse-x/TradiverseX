import { CheckCircle2, Sparkles, Zap, BookOpen, BarChart2, CalendarDays, Target, ArrowRight, Lock, CreditCard } from "lucide-react";
import { Link } from "wouter";
import { useAuth } from "@/context/AuthContext";

import { STRIPE_LINKS } from "@/lib/stripeLinks";

const GOLD = "#D4A017";
const GOLD_LIGHT = "#F0C040";

const features = [
  { icon: BookOpen, title: "Trading Journal", desc: "Log every trade with price, direction, contracts, and notes. Build accountability and review your edge." },
  { icon: CalendarDays, title: "Trading Calendar", desc: "Visualize P&L by day with a color-coded monthly view. Spot your best and worst days instantly." },
  { icon: BarChart2, title: "Analytics Dashboard", desc: "Win rate, profit factor, avg win/loss, instrument breakdown — everything you need to improve." },
  { icon: Target, title: "Pass Your Combine", desc: "Full access to all 12 combine program lessons with quizzes, visuals, and certification-style progression." },
];

export default function ProToolsPage() {
  const { user } = useAuth();

  if (user?.hasProTools) {
    return (
      <div className="max-w-md mx-auto text-center py-16">
        <div className="w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4" style={{ background: "rgba(212,160,23,0.12)", border: `1px solid rgba(212,160,23,0.3)` }}>
          <Sparkles className="w-8 h-8" style={{ color: GOLD }} />
        </div>
        <h1 className="text-2xl font-bold text-neutral-900 mb-2">Pro Tools Active</h1>
        <p className="text-neutral-500 text-sm mb-6">You have full access to the journal, calendar, analytics, and combine program.</p>
        <div className="flex flex-col gap-3">
          <Link href="/journal" className="flex items-center justify-center gap-2 bg-neutral-900 text-white font-semibold text-sm rounded-xl px-6 py-3 hover:bg-neutral-700 transition-colors">
            Open Trading Journal <ArrowRight className="w-4 h-4" />
          </Link>
          <Link href="/programs/combine" className="flex items-center justify-center gap-2 border border-neutral-200 text-neutral-700 font-semibold text-sm rounded-xl px-6 py-3 hover:bg-neutral-50 transition-colors">
            Pass Your Combine <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-xl mx-auto pb-24">
      <div className="text-center mb-8">
        <div className="inline-flex items-center gap-1.5 text-xs font-bold px-3 py-1.5 rounded-full mb-4" style={{ background: "rgba(212,160,23,0.12)", color: GOLD, border: `1px solid rgba(212,160,23,0.25)` }}>
          <Zap className="w-3 h-3" />
          Tradiverse.X Pro Tools
        </div>
        <h1 className="text-3xl font-extrabold text-neutral-900 mb-3 leading-tight">
          The trader's toolkit.<br />Built for serious execution.
        </h1>
        <p className="text-neutral-500 text-sm max-w-md mx-auto">
          Most traders pay $30–$100/month for tools like this. Pro Tools gives you everything in a single lifetime purchase.
        </p>
      </div>

      {/* Pricing card */}
      <div className="rounded-3xl p-7 mb-5 relative overflow-hidden"
        style={{
          background: "linear-gradient(135deg, #0d0d0d 0%, #1a1a1a 100%)",
          border: `1px solid rgba(212,160,23,0.35)`,
          boxShadow: `0 0 50px rgba(212,160,23,0.08), 0 20px 60px rgba(0,0,0,0.3)`,
        }}>
        <div className="absolute top-0 left-0 right-0 h-px" style={{ background: `linear-gradient(90deg, transparent, ${GOLD}, transparent)` }} />

        <div className="flex items-start justify-between mb-6">
          <div>
            {user?.isPremium ? (
              <>
                <div className="inline-flex items-center gap-1 text-[9px] font-bold uppercase tracking-widest px-2 py-0.5 rounded-full mb-2" style={{ background: "rgba(212,160,23,0.15)", color: GOLD, border: `1px solid rgba(212,160,23,0.3)` }}>
                  <Sparkles className="w-2.5 h-2.5" /> Premium Subscriber Rate
                </div>
                <div className="flex items-baseline gap-2">
                  <span className="text-4xl font-extrabold text-white">$39.99</span>
                  <span className="text-[10px] font-bold tracking-widest uppercase" style={{ color: GOLD }}>USD</span>
                  <span className="text-neutral-600 text-sm line-through">$49.99</span>
                  <span className="text-[10px] font-bold px-1.5 py-0.5 rounded-full" style={{ background: "rgba(212,160,23,0.15)", color: GOLD }}>$10 off</span>
                </div>
                <p className="text-xs text-neutral-500 mt-0.5">Your exclusive member discount · One-time · Lifetime access</p>
              </>
            ) : (
              <>
                <p className="text-xs font-bold uppercase tracking-widest mb-1" style={{ color: GOLD }}>Pro Tools — Early Access</p>
                <div className="flex items-baseline gap-2">
                  <span className="text-4xl font-extrabold text-white">$49.99</span>
                  <span className="text-[10px] font-bold tracking-widest uppercase" style={{ color: "#D4A017" }}>USD</span>
                  <span className="text-neutral-600 text-sm line-through">$99.99</span>
                </div>
                <p className="text-xs text-neutral-600 mt-0.5">One-time payment · Lifetime access · No subscription</p>
              </>
            )}
          </div>
          <div className="w-12 h-12 rounded-2xl flex items-center justify-center flex-shrink-0" style={{ background: "rgba(212,160,23,0.1)", border: `1px solid rgba(212,160,23,0.25)` }}>
            <Zap className="w-6 h-6" style={{ color: GOLD }} />
          </div>
        </div>

        <div className="space-y-2.5 mb-7">
          {["Trading Journal — log every trade", "Trading Calendar — visualize P&L by day", "Analytics Dashboard — win rate, profit factor & more", "Pass Your Combine — all 12 modules unlocked", "All future Pro Tools features included"].map(b => (
            <div key={b} className="flex items-start gap-2.5">
              <CheckCircle2 className="w-4 h-4 flex-shrink-0 mt-0.5" style={{ color: GOLD }} />
              <span className="text-sm text-neutral-300">{b}</span>
            </div>
          ))}
        </div>

        {!user ? (
          <div className="space-y-2.5">
            <p className="text-center text-xs text-neutral-500">One-time payment. Yours forever. No subscription.</p>
            <Link href="/signup" className="block w-full text-center font-bold text-sm rounded-2xl py-3.5 transition-all"
              style={{ background: `linear-gradient(135deg, ${GOLD} 0%, ${GOLD_LIGHT} 100%)`, color: "#0a0a0a" }}>
              Create Account First
            </Link>
            <p className="text-center text-xs text-neutral-600">Already have an account? <Link href="/login" className="underline" style={{ color: GOLD }}>Log in</Link></p>
            <div className="flex items-center justify-center gap-2 pt-0.5 text-neutral-600 text-[11px]">
              <Lock className="w-3 h-3" />
              <span>Secure checkout powered by Stripe · No hidden fees.</span>
            </div>
          </div>
        ) : (
          <div className="space-y-2.5">
            {user?.isPremium ? (
              <p className="text-center text-xs text-neutral-400">Your $10 subscriber discount has been applied.</p>
            ) : (
              <p className="text-center text-xs text-neutral-500">One-time payment. Yours forever. No subscription.</p>
            )}
            <a href={user?.isPremium ? STRIPE_LINKS.proBundle : STRIPE_LINKS.proFull} target="_blank" rel="noopener noreferrer"
              className="block w-full text-center font-bold text-sm rounded-2xl py-3.5 transition-all"
              style={{ background: `linear-gradient(135deg, ${GOLD} 0%, ${GOLD_LIGHT} 100%)`, color: "#0a0a0a" }}>
              {user?.isPremium ? "Add Pro Tools — $39.99" : "Unlock Pro Tools — $49.99"}
            </a>
            <div className="flex items-center justify-center gap-2 text-neutral-600 text-[11px]">
              <Lock className="w-3 h-3" />
              <span>Secure checkout powered by Stripe</span>
              <span>·</span>
              <CreditCard className="w-3 h-3" />
              <span>No hidden fees.</span>
            </div>
          </div>
        )}
      </div>

      {/* Feature cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-6">
        {features.map(({ icon: Icon, title, desc }) => (
          <div key={title} className="bg-white rounded-2xl border border-neutral-200 shadow-sm p-4">
            <div className="w-8 h-8 rounded-lg flex items-center justify-center mb-3" style={{ background: "rgba(212,160,23,0.08)", border: `1px solid rgba(212,160,23,0.15)` }}>
              <Icon className="w-4 h-4" style={{ color: GOLD }} />
            </div>
            <h3 className="text-sm font-bold text-neutral-900 mb-1">{title}</h3>
            <p className="text-xs text-neutral-500 leading-relaxed">{desc}</p>
          </div>
        ))}
      </div>

      {/* Social proof */}
      <div className="bg-neutral-50 rounded-2xl border border-neutral-200 p-5 text-center">
        <p className="text-xs text-neutral-500 mb-1">Most traders pay <strong className="text-neutral-700">$30–$100/month</strong> for tools like this.</p>
        <p className="text-sm font-bold text-neutral-900">Pro Tools — one payment, yours forever.</p>
        <p className="text-xs text-neutral-400 mt-1">Early access pricing: <strong>$49.99</strong> (normally $99.99)</p>
      </div>

      {/* Floating sticky CTA */}
      <div className="fixed bottom-0 left-0 right-0 z-50 flex justify-center pointer-events-none">
        <div className="w-full max-w-xl px-4 pb-5 pointer-events-auto">
          <div className="rounded-2xl overflow-hidden shadow-2xl" style={{ border: `1px solid rgba(212,160,23,0.4)`, background: "rgba(10,10,10,0.95)", backdropFilter: "blur(12px)" }}>
            <div className="flex items-center justify-between gap-3 px-4 py-3">
              <div className="min-w-0">
                <p className="text-white font-bold text-sm leading-tight">
                  {user?.isPremium ? "Unlock Pro Tools — $39.99" : "Unlock Pro Tools — $49.99"}
                </p>
                <p className="text-neutral-500 text-[11px] mt-0.5">One-time · Lifetime access · No subscription</p>
              </div>
              {!user ? (
                <a href="/signup" className="flex-shrink-0 font-bold text-sm rounded-xl px-4 py-2.5 transition-all"
                  style={{ background: `linear-gradient(135deg, ${GOLD} 0%, ${GOLD_LIGHT} 100%)`, color: "#0a0a0a" }}>
                  Get Access
                </a>
              ) : (
                <a href={user?.isPremium ? STRIPE_LINKS.proBundle : STRIPE_LINKS.proFull}
                  target="_blank" rel="noopener noreferrer"
                  className="flex-shrink-0 font-bold text-sm rounded-xl px-4 py-2.5 transition-all"
                  style={{ background: `linear-gradient(135deg, ${GOLD} 0%, ${GOLD_LIGHT} 100%)`, color: "#0a0a0a" }}>
                  Unlock Now
                </a>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
