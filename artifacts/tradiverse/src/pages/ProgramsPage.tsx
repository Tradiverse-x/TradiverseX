import { Link } from "wouter";
import { Lock, Sparkles, ArrowRight, Target, TrendingUp, Shield, Zap } from "lucide-react";
import { useAuth } from "@/context/AuthContext";
import { goToCheckout } from "@/lib/stripeLinks";

interface Program {
  id: string;
  title: string;
  tagline: string;
  description: string;
  lessonCount: number;
  difficulty: string;
  isFreePreview: boolean;
  icon: React.ElementType;
  tags: string[];
}

const programs: Program[] = [
  {
    id: "combine",
    title: "Pass Your Combine",
    tagline: "Get Funded. Trade Their Capital.",
    description: "The complete system for passing prop firm evaluations. Learn DLL, MLL, trailing drawdown, contract sizing, and the mental game that separates those who pass from those who fail.",
    lessonCount: 12,
    difficulty: "Advanced",
    isFreePreview: false,
    icon: Target,
    tags: ["Futures", "Prop Firms", "Risk Management", "Combine Rules"],
  },
];

const GOLD = "#D4A017";
const GOLD_LIGHT = "#F0C040";

export default function ProgramsPage() {
  const { user } = useAuth();

  return (
    <div className="min-h-full" style={{ background: "#0a0a0a", borderRadius: "1rem", margin: "-2rem", padding: "2.5rem 2rem" }}>
      {/* Header */}
      <div className="mb-7 text-center">
        <div className="inline-flex items-center gap-2 text-xs font-bold px-4 py-2 rounded-full mb-4" style={{ background: "rgba(212, 160, 23, 0.12)", color: GOLD, border: `1px solid rgba(212, 160, 23, 0.25)` }}>
          <Sparkles className="w-3 h-3" />
          Premium Programs
        </div>
        <h1 className="text-3xl sm:text-4xl font-extrabold text-white mb-3 leading-tight">
          Structured Training.<br />
          <span style={{ color: GOLD }}>Serious Results.</span>
        </h1>
        <p className="text-neutral-400 text-sm sm:text-base max-w-md mx-auto">
          Tradiverse.X programs are deep-dive courses built for traders who want to move beyond lessons into real execution.
        </p>
      </div>

      {/* Features row */}
      <div className="grid grid-cols-3 gap-3 mb-10 max-w-lg mx-auto">
        {[
          { icon: Target, label: "Goal-Oriented" },
          { icon: Shield, label: "Rule-Based" },
          { icon: TrendingUp, label: "Pro Execution" },
        ].map(({ icon: Icon, label }) => (
          <div key={label} className="text-center py-3 px-2 rounded-xl" style={{ background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.08)" }}>
            <Icon className="w-5 h-5 mx-auto mb-1.5" style={{ color: GOLD }} />
            <p className="text-[11px] text-neutral-400 font-medium">{label}</p>
          </div>
        ))}
      </div>

      {/* Programs */}
      <div className="max-w-2xl mx-auto space-y-5">
        {programs.map((program) => {
          const Icon = program.icon;
          const isAccessible = user?.hasProTools;

          return (
            <div
              key={program.id}
              className="relative overflow-hidden rounded-3xl"
              style={{
                background: "linear-gradient(135deg, #111111 0%, #1a1a1a 100%)",
                border: `1px solid rgba(212, 160, 23, 0.3)`,
                boxShadow: `0 0 40px rgba(212, 160, 23, 0.08), 0 20px 60px rgba(0,0,0,0.5)`,
              }}
            >
              {/* Glow accent */}
              <div className="absolute top-0 left-0 right-0 h-px" style={{ background: `linear-gradient(90deg, transparent, ${GOLD}, transparent)` }} />
              <div className="absolute top-0 left-1/2 -translate-x-1/2 w-32 h-32 rounded-full pointer-events-none" style={{ background: `radial-gradient(circle, rgba(212,160,23,0.08) 0%, transparent 70%)` }} />

              <div className="p-7 relative">
                {/* Premium badge */}
                <div className="flex items-center justify-between mb-5">
                  <div className="flex items-center gap-2 text-xs font-bold px-3 py-1.5 rounded-full" style={{ background: "rgba(212, 160, 23, 0.15)", color: GOLD, border: `1px solid rgba(212, 160, 23, 0.3)` }}>
                    <Zap className="w-3 h-3" />
                    Pro Tools Program
                  </div>
                  <div className="flex items-center gap-1.5 text-xs text-neutral-500 font-medium">
                    <Lock className="w-3.5 h-3.5" />
                    {!isAccessible ? "Locked" : "Full Access"}
                  </div>
                </div>

                {/* Icon */}
                <div className="w-14 h-14 rounded-2xl flex items-center justify-center mb-5" style={{ background: "rgba(212, 160, 23, 0.1)", border: `1px solid rgba(212, 160, 23, 0.25)` }}>
                  <Icon className="w-7 h-7" style={{ color: GOLD }} />
                </div>

                {/* Content */}
                <h2 className="text-2xl font-extrabold text-white mb-1 leading-tight">{program.title}</h2>
                <p className="text-sm font-semibold mb-2" style={{ color: GOLD }}>{program.tagline}</p>
                <p className="text-[11px] font-medium mb-3 flex items-center gap-1.5" style={{ color: "rgba(212,160,23,0.65)" }}>
                  <span>⚠</span> Most traders fail this stage — here's how to pass
                </p>
                <p className="text-sm text-neutral-400 leading-relaxed mb-5">{program.description}</p>

                {/* Tags */}
                <div className="flex flex-wrap gap-2 mb-6">
                  {program.tags.map(tag => (
                    <span key={tag} className="text-[10px] font-semibold px-2.5 py-1 rounded-full" style={{ background: "rgba(255,255,255,0.06)", color: "#888", border: "1px solid rgba(255,255,255,0.08)" }}>
                      {tag}
                    </span>
                  ))}
                  <span className="text-[10px] font-semibold px-2.5 py-1 rounded-full" style={{ background: "rgba(212, 160, 23, 0.1)", color: GOLD, border: `1px solid rgba(212,160,23,0.2)` }}>
                    {program.lessonCount} Lessons
                  </span>
                </div>

                {/* CTA */}
                {isAccessible ? (
                  <Link
                    href={`/programs/${program.id}`}
                    className="flex items-center justify-center gap-2 w-full font-bold text-sm rounded-2xl py-3.5 transition-all duration-200"
                    style={{ background: `linear-gradient(135deg, ${GOLD} 0%, ${GOLD_LIGHT} 100%)`, color: "#0a0a0a" }}
                  >
                    Enter Program
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                ) : (
                  <div className="space-y-2.5">
                    {!user ? (
                      <div className="flex gap-2">
                        <Link href="/login" className="flex-1 flex items-center justify-center text-sm font-semibold rounded-2xl py-3 transition-colors" style={{ background: "rgba(255,255,255,0.06)", color: "#ccc", border: "1px solid rgba(255,255,255,0.1)" }}>
                          Log In
                        </Link>
                        <button
                          onClick={() => goToCheckout("pro", false)}
                          className="flex-1 flex items-center justify-center gap-2 text-sm font-bold rounded-2xl py-3 transition-all"
                          style={{ background: `linear-gradient(135deg, ${GOLD} 0%, ${GOLD_LIGHT} 100%)`, color: "#0a0a0a" }}
                        >
                          <Zap className="w-4 h-4" /> Unlock
                        </button>
                      </div>
                    ) : (
                      <button
                        onClick={() => goToCheckout("pro", user?.isPremium ?? false)}
                        className="flex items-center justify-center gap-2 w-full font-bold text-sm rounded-2xl py-3.5 transition-all"
                        style={{ background: `linear-gradient(135deg, ${GOLD} 0%, ${GOLD_LIGHT} 100%)`, color: "#0a0a0a" }}
                      >
                        <Zap className="w-4 h-4" />
                        {user?.isPremium ? "Add Pro Tools — $39.99" : "Unlock Pro Tools — $49.99"}
                      </button>
                    )}
                    <Link
                      href="/programs/combine"
                      className="flex items-center justify-center gap-2 w-full font-medium text-sm rounded-2xl py-2.5 transition-colors"
                      style={{ color: GOLD, background: "transparent" }}
                    >
                      Preview First Lesson →
                    </Link>
                  </div>
                )}
              </div>
            </div>
          );
        })}
      </div>

      {/* More programs coming */}
      <div className="mt-8 text-center max-w-2xl mx-auto">
        <div className="py-8 rounded-2xl" style={{ border: "1px dashed rgba(255,255,255,0.08)" }}>
          <p className="text-neutral-600 text-sm font-medium">More programs coming soon</p>
          <p className="text-neutral-700 text-xs mt-1">Pre Market Edge</p>
        </div>
      </div>
    </div>
  );
}
