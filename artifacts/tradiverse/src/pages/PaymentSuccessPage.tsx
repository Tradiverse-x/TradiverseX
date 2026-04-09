import { CheckCircle2, ArrowRight, Sparkles } from "lucide-react";
import { Link } from "wouter";
import { useAuth } from "@/context/AuthContext";

export default function PaymentSuccessPage() {
  const { user, activatePremium } = useAuth();

  return (
    <div className="max-w-md mx-auto text-center py-12">
      <div className="bg-white rounded-3xl border border-neutral-200 shadow-sm p-8">
        <div className="w-16 h-16 bg-neutral-900 rounded-full flex items-center justify-center mx-auto mb-5 shadow-lg">
          <CheckCircle2 className="w-8 h-8 text-white" />
        </div>

        <div className="inline-flex items-center gap-1.5 text-xs font-bold px-3 py-1.5 bg-neutral-100 text-neutral-600 rounded-full mb-4">
          <Sparkles className="w-3 h-3" />
          Payment Complete
        </div>

        <h1 className="text-2xl font-extrabold text-neutral-900 mb-2">You're in!</h1>
        <p className="text-neutral-500 text-sm mb-6 leading-relaxed">
          Your payment was completed successfully. Welcome to Tradiverse Premium — you now have full access to every lesson, quiz, and resource.
        </p>

        <div className="bg-neutral-50 rounded-2xl border border-neutral-200 p-4 mb-6 text-left space-y-2">
          {[
            "All 12 lessons unlocked",
            "All quizzes available",
            "Premium resources & guides",
            "Visual chart lessons",
          ].map((item) => (
            <div key={item} className="flex items-center gap-2">
              <CheckCircle2 className="w-3.5 h-3.5 text-neutral-600 flex-shrink-0" />
              <span className="text-xs text-neutral-600">{item}</span>
            </div>
          ))}
        </div>

        {user && !user.isPremium && (
          <button
            onClick={activatePremium}
            className="w-full flex items-center justify-center gap-2 bg-neutral-900 hover:bg-neutral-700 text-white font-bold text-sm rounded-2xl py-3 transition-colors mb-3"
          >
            <Sparkles className="w-4 h-4" />
            Activate My Premium Access
          </button>
        )}

        {user?.isPremium && (
          <div className="mb-3 text-sm text-neutral-600 font-medium">✓ Premium access is active</div>
        )}

        <Link
          href="/"
          className="flex items-center justify-center gap-2 w-full border border-neutral-200 text-neutral-700 font-semibold text-sm rounded-2xl py-3 hover:bg-neutral-50 transition-colors"
        >
          Start Learning
          <ArrowRight className="w-4 h-4" />
        </Link>

        {!user && (
          <p className="text-xs text-neutral-400 mt-4">
            Make sure you're{" "}
            <Link href="/login" className="underline">
              signed in
            </Link>{" "}
            to access your premium content.
          </p>
        )}
      </div>
    </div>
  );
}
