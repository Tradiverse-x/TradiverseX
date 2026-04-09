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

      {/* Pro Tools upsell */}
      <div className="bg-white rounded-2xl border border-neutral-200 shadow-sm p-5 text-center">
        <p className="text-xs font-semibold text-neutral-500 mb-1">Want the full trading toolkit too?</p>
        <p className="text-sm font-bold text-neutral-900 mb-1">Tradiverse.X Pro Tools</p>
        <p className="text-xs text-neutral-500 mb-3">Journal · Calendar · Analytics · Combine Program — one-time $49.99</p>
        <Link href="/pro-tools" className="inline-flex items-center gap-1.5 text-xs font-bold text-neutral-900 border border-neutral-200 rounded-xl px-4 py-2 hover:bg-neutral-50 transition-colors">
          Learn About Pro Tools <ArrowRight className="w-3.5 h-3.5" />
        </Link>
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
