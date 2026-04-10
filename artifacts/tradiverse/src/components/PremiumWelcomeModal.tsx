import { CheckCircle2, Sparkles, X, ArrowRight } from "lucide-react";
import { Link } from "wouter";

const PERKS = [
  "All 12 lessons fully unlocked",
  "All quizzes available",
  "Guided Beginner Path",
  "Full glossary & resources",
];

interface Props {
  onClose: () => void;
  showBundleNext?: boolean;
}

export default function PremiumWelcomeModal({ onClose, showBundleNext }: Props) {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4" style={{ background: "rgba(0,0,0,0.55)" }}>
      <div
        className="relative w-full max-w-sm bg-white rounded-2xl overflow-hidden shadow-2xl"
        style={{ animation: "premiumSlideUp 200ms ease-out forwards" }}
      >
        <style>{`
          @keyframes premiumSlideUp {
            from { opacity: 0; transform: scale(0.96) translateY(8px); }
            to   { opacity: 1; transform: scale(1)   translateY(0); }
          }
        `}</style>

        <button
          onClick={onClose}
          className="absolute top-4 right-4 w-8 h-8 rounded-full bg-neutral-100 hover:bg-neutral-200 flex items-center justify-center transition-colors"
        >
          <X className="w-4 h-4 text-neutral-500" />
        </button>

        {/* Top dark band */}
        <div className="bg-neutral-900 px-8 pt-8 pb-6">
          <div className="w-12 h-12 rounded-full bg-white/10 flex items-center justify-center mb-4">
            <Sparkles className="w-6 h-6 text-white" />
          </div>
          <div className="inline-flex items-center gap-1.5 text-[10px] font-bold px-2.5 py-1 bg-white/10 text-neutral-300 rounded-full mb-3">
            <CheckCircle2 className="w-3 h-3 text-green-400" /> Premium Active
          </div>
          <h2 className="text-[22px] font-black text-white leading-tight">Welcome to Tradiverse.X Premium</h2>
          <p className="text-[13px] text-neutral-400 mt-1">Full access is now unlocked. Start learning immediately.</p>
        </div>

        {/* Perks */}
        <div className="px-8 py-5 space-y-2.5 border-b border-neutral-100">
          {PERKS.map(p => (
            <div key={p} className="flex items-center gap-2.5">
              <div className="w-4 h-4 rounded-full bg-neutral-900 flex items-center justify-center flex-shrink-0">
                <CheckCircle2 className="w-2.5 h-2.5 text-white" />
              </div>
              <span className="text-[13px] text-neutral-700 font-medium">{p}</span>
            </div>
          ))}
        </div>

        <div className="px-8 py-5 flex flex-col gap-3">
          <Link
            href="/start-here"
            onClick={onClose}
            className="w-full flex items-center justify-center gap-2 bg-neutral-900 text-white text-[14px] font-bold rounded-xl py-3.5 hover:bg-neutral-700 transition-colors"
          >
            Start Learning <ArrowRight className="w-4 h-4" />
          </Link>
          {showBundleNext ? (
            <button onClick={onClose} className="text-[12px] text-neutral-400 hover:text-neutral-600 transition-colors">
              See bundle offer →
            </button>
          ) : (
            <button onClick={onClose} className="text-[12px] text-neutral-400 hover:text-neutral-600 transition-colors">
              Dismiss
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
