import { CheckCircle2, Sparkles, Lock, CreditCard, ArrowRight } from "lucide-react";
import { Link } from "wouter";
import { useAuth } from "@/context/AuthContext";

const STRIPE_SUBSCRIPTION_LINK = "https://buy.stripe.com/subscription_placeholder";

const benefits = [
  "All 12 in-depth lessons with visual charts",
  "RSI, MACD, Bollinger Bands, Fibonacci & more",
  "Advanced quizzes and knowledge tests",
  "Guided Start Here learning path",
  "Full glossary — including futures terms",
  "Premium curated resources & guides",
];

const freeBenefits = [
  "3 beginner lessons (preview)",
  "Core glossary terms",
  "2 starter quizzes",
  "Selected resources",
];

export default function UpgradePage() {
  const { user } = useAuth();

  if (user?.isPremium) {
    return (
      <div className="max-w-md mx-auto text-center py-16">
        <div className="w-16 h-16 bg-neutral-900 rounded-full flex items-center justify-center mx-auto mb-4">
          <Sparkles className="w-8 h-8 text-white" />
        </div>
        <h1 className="text-2xl font-bold text-neutral-900 mb-2">Subscription Active</h1>
        <p className="text-neutral-500 text-sm mb-6">You have full access to all Tradiverse.X learning content.</p>
        <Link href="/lessons" className="inline-flex items-center gap-2 bg-neutral-900 text-white font-semibold text-sm rounded-xl px-6 py-3 hover:bg-neutral-700 transition-colors">
          Go to Lessons <ArrowRight className="w-4 h-4" />
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-xl mx-auto">
      <div className="text-center mb-8">
        <div className="inline-flex items-center gap-1.5 text-xs font-bold px-3 py-1.5 bg-neutral-900 text-white rounded-full mb-4">
          <Sparkles className="w-3 h-3" />
          Tradiverse.X Subscription
        </div>
        <h1 className="text-3xl font-extrabold text-neutral-900 mb-3 leading-tight">
          Start your trading journey.<br />Learn the right way.
        </h1>
        <p className="text-neutral-500 text-sm max-w-md mx-auto">
          Full access to every lesson, quiz, visual chart, and learning resource — structured to take you from beginner to advanced.
        </p>
      </div>

      {/* Pricing card */}
      <div className="bg-neutral-900 rounded-3xl p-7 text-white mb-5 shadow-xl">
        <div className="flex items-baseline justify-between mb-6">
          <div>
            <p className="text-xs font-semibold text-neutral-400 uppercase tracking-widest mb-1">Monthly Subscription</p>
            <div className="flex items-baseline gap-1.5">
              <span className="text-4xl font-extrabold">$29.99</span>
              <span className="text-[10px] font-bold tracking-widest uppercase text-neutral-300">USD</span>
              <span className="text-neutral-400 text-sm">/ month</span>
            </div>
            <p className="text-xs text-neutral-400 mt-0.5">Cancel anytime · Full access from day one</p>
          </div>
          <div className="w-12 h-12 bg-white/10 rounded-2xl flex items-center justify-center">
            <Sparkles className="w-6 h-6 text-white" />
          </div>
        </div>

        <div className="space-y-2.5 mb-7">
          {benefits.map((b) => (
            <div key={b} className="flex items-start gap-2.5">
              <CheckCircle2 className="w-4 h-4 text-neutral-300 flex-shrink-0 mt-0.5" />
              <span className="text-sm text-neutral-200">{b}</span>
            </div>
          ))}
        </div>

        {!user ? (
          <div className="space-y-2.5">
            <p className="text-center text-xs text-neutral-400">Start your structured trading journey today.</p>
            <Link href="/signup" className="block w-full bg-white text-neutral-900 font-bold text-sm text-center rounded-2xl py-3.5 hover:bg-neutral-100 transition-colors shadow-sm">
              Create Account to Subscribe
            </Link>
            <p className="text-center text-xs text-neutral-500">Already have an account? <Link href="/login" className="underline text-neutral-300">Log in</Link></p>
            <div className="flex items-center justify-center gap-2 pt-1 text-neutral-500 text-[11px]">
              <Lock className="w-3 h-3" />
              <span>Secure checkout powered by Stripe · Cancel anytime. No hidden fees.</span>
            </div>
          </div>
        ) : (
          <div className="space-y-2.5">
            <p className="text-center text-xs text-neutral-400">Start your structured trading journey today.</p>
            <a href={STRIPE_SUBSCRIPTION_LINK} target="_blank" rel="noopener noreferrer"
              className="block w-full bg-white text-neutral-900 font-bold text-sm text-center rounded-2xl py-3.5 hover:bg-neutral-100 transition-colors shadow-sm">
              Subscribe for $29.99/month
            </a>
            <div className="flex items-center justify-center gap-2 text-neutral-500 text-[11px]">
              <Lock className="w-3 h-3" />
              <span>Secure checkout powered by Stripe</span>
              <span>·</span>
              <CreditCard className="w-3 h-3" />
              <span>Cancel anytime. No hidden fees.</span>
            </div>
          </div>
        )}
      </div>

      {/* Free vs Subscription */}
      <div className="grid grid-cols-2 gap-3 mb-6">
        <div className="bg-white rounded-2xl border border-neutral-200 shadow-sm p-4">
          <p className="text-xs font-bold text-neutral-500 uppercase tracking-widest mb-3">Free Preview</p>
          {freeBenefits.map((b) => (
            <div key={b} className="flex items-start gap-2 py-0.5">
              <CheckCircle2 className="w-3.5 h-3.5 text-neutral-400 flex-shrink-0 mt-0.5" />
              <span className="text-xs text-neutral-500">{b}</span>
            </div>
          ))}
        </div>
        <div className="bg-neutral-50 rounded-2xl border border-neutral-200 shadow-sm p-4">
          <p className="text-xs font-bold text-neutral-900 uppercase tracking-widest mb-3 flex items-center gap-1">
            <Sparkles className="w-3 h-3" /> Subscriber
          </p>
          {benefits.slice(0, 4).map((b) => (
            <div key={b} className="flex items-start gap-2 py-0.5">
              <CheckCircle2 className="w-3.5 h-3.5 text-neutral-700 flex-shrink-0 mt-0.5" />
              <span className="text-xs text-neutral-700">{b}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Bundle offer */}
      <div className="rounded-2xl border overflow-hidden" style={{ borderColor: "rgba(196,145,42,0.35)", background: "linear-gradient(135deg, #fdfaf4 0%, #fff9ed 100%)" }}>
        {/* Top accent */}
        <div className="h-0.5" style={{ background: "linear-gradient(90deg, #C4912A, #e8b84b, #C4912A)" }} />
        <div className="p-5">
          <div className="flex items-start justify-between mb-3">
            <div>
              <div className="inline-flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-widest px-2 py-0.5 rounded-full mb-2" style={{ background: "rgba(196,145,42,0.12)", color: "#C4912A", border: "1px solid rgba(196,145,42,0.25)" }}>
                <Sparkles className="w-2.5 h-2.5" /> Subscriber Exclusive
              </div>
              <h3 className="text-sm font-extrabold text-neutral-900 mb-0.5">Complete your trading system — save $10</h3>
              <p className="text-[12px] text-neutral-500 leading-relaxed">
                As a Premium subscriber, add Pro Tools at your exclusive member rate. Journal, Calendar, Analytics, and the full Combine program — one payment, lifetime access.
              </p>
            </div>
          </div>

          <div className="flex items-baseline gap-2 mb-4">
            <span className="text-2xl font-extrabold text-neutral-900">$39.99</span>
            <span className="text-sm text-neutral-400 line-through">$49.99</span>
            <span className="text-[11px] font-semibold text-neutral-400">one-time</span>
            <span className="ml-auto text-[11px] font-bold px-2 py-0.5 rounded-full" style={{ background: "rgba(196,145,42,0.12)", color: "#C4912A" }}>$10 off</span>
          </div>

          <Link
            href="/pro-tools"
            className="flex items-center justify-center gap-1.5 w-full text-center text-[13px] font-bold py-3 rounded-xl transition-all hover:opacity-90"
            style={{ background: "linear-gradient(135deg, #C4912A 0%, #e8b84b 100%)", color: "#0a0a0a" }}
          >
            Claim Subscriber Rate — $39.99 <ArrowRight className="w-3.5 h-3.5" />
          </Link>
          <p className="text-center text-[10px] text-neutral-400 mt-2">Discount applied automatically at checkout · Normally $49.99</p>
        </div>
      </div>

      {!user && (
        <div className="flex items-center justify-center gap-2 text-xs text-neutral-400 mt-5">
          <Lock className="w-3.5 h-3.5" />
          Payment processed securely via Stripe.
        </div>
      )}
    </div>
  );
}
