import { CheckCircle2, Sparkles, Lock, ArrowRight } from "lucide-react";
import { Link } from "wouter";
import { useAuth } from "@/context/AuthContext";

const STRIPE_PAYMENT_LINK = "https://buy.stripe.com/test_placeholder";

const benefits = [
  "All 12 in-depth lessons with visual charts",
  "RSI, MACD, Bollinger Bands, Fibonacci & more",
  "Advanced quizzes and knowledge tests",
  "Premium curated resources & guides",
  "Price action and advanced strategies",
  "Lifetime access — learn at your own pace",
];

const freeBenefits = [
  "3 beginner lessons",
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
        <h1 className="text-2xl font-bold text-neutral-900 mb-2">You're already Premium!</h1>
        <p className="text-neutral-500 text-sm mb-6">You have full access to all Tradiverse.X content.</p>
        <Link href="/" className="inline-flex items-center gap-2 bg-neutral-900 text-white font-semibold text-sm rounded-xl px-6 py-3 hover:bg-neutral-700 transition-colors">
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
          Tradiverse.X Premium
        </div>
        <h1 className="text-3xl font-extrabold text-neutral-900 mb-3 leading-tight">
          Unlock everything.<br />Trade smarter.
        </h1>
        <p className="text-neutral-500 text-sm max-w-md mx-auto">
          Get full access to all lessons, quizzes, visual charts, and resources — everything you need to build real trading skills.
        </p>
      </div>

      {/* Pricing card */}
      <div className="bg-neutral-900 rounded-3xl p-7 text-white mb-5 shadow-xl">
        <div className="flex items-baseline justify-between mb-6">
          <div>
            <p className="text-xs font-semibold text-neutral-400 uppercase tracking-widest mb-1">Premium Access</p>
            <div className="flex items-baseline gap-1">
              <span className="text-4xl font-extrabold">$29</span>
              <span className="text-neutral-400 text-sm">/ one-time</span>
            </div>
            <p className="text-xs text-neutral-400 mt-0.5">Lifetime access — no subscriptions</p>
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

        <a
          href={STRIPE_PAYMENT_LINK}
          target="_blank"
          rel="noopener noreferrer"
          className="block w-full bg-white text-neutral-900 font-bold text-sm text-center rounded-2xl py-3.5 hover:bg-neutral-100 transition-colors shadow-sm"
        >
          Unlock Premium — $29
        </a>

        <p className="text-center text-xs text-neutral-500 mt-3">Secure payment via Stripe · Instant access</p>
      </div>

      {/* Free vs Premium */}
      <div className="grid grid-cols-2 gap-3 mb-6">
        <div className="bg-white rounded-2xl border border-neutral-200 shadow-sm p-4">
          <p className="text-xs font-bold text-neutral-500 uppercase tracking-widest mb-3">Free</p>
          {freeBenefits.map((b) => (
            <div key={b} className="flex items-start gap-2 py-0.5">
              <CheckCircle2 className="w-3.5 h-3.5 text-neutral-400 flex-shrink-0 mt-0.5" />
              <span className="text-xs text-neutral-500">{b}</span>
            </div>
          ))}
        </div>
        <div className="bg-neutral-50 rounded-2xl border border-neutral-200 shadow-sm p-4">
          <p className="text-xs font-bold text-neutral-900 uppercase tracking-widest mb-3 flex items-center gap-1">
            <Sparkles className="w-3 h-3" /> Premium
          </p>
          {benefits.slice(0, 4).map((b) => (
            <div key={b} className="flex items-start gap-2 py-0.5">
              <CheckCircle2 className="w-3.5 h-3.5 text-neutral-700 flex-shrink-0 mt-0.5" />
              <span className="text-xs text-neutral-700">{b}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Already have account */}
      <div className="text-center">
        {!user ? (
          <p className="text-sm text-neutral-500">
            Need an account?{" "}
            <Link href="/signup" className="text-neutral-900 font-semibold hover:underline">
              Sign up free
            </Link>
          </p>
        ) : (
          <div className="flex items-center justify-center gap-2 text-xs text-neutral-400">
            <Lock className="w-3.5 h-3.5" />
            Payment processed securely. Premium activated after confirmation.
          </div>
        )}
      </div>
    </div>
  );
}
