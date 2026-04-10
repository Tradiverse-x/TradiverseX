import { Link, useLocation } from "wouter";
import { combineProgram } from "@/data/combineProgram";
import { useAuth } from "@/context/AuthContext";
import { useProgress } from "@/context/ProgressContext";
import { ArrowLeft, CheckCircle2, Lock, Clock, ChevronRight, Sparkles, Target, ArrowRight } from "lucide-react";
import { cn } from "@/lib/utils";

const GOLD = "#D4A017";
const GOLD_LIGHT = "#F0C040";

const GROUPS = [
  {
    label: "General Lessons",
    ids: [
      "what-is-a-combine",
      "daily-loss-limit",
      "max-loss-limit",
      "trailing-drawdown",
      "contract-sizing",
      "futures-basics",
      "combine-strategies",
    ],
  },
  {
    label: "Why Traders Fail",
    ids: ["how-traders-fail", "common-mistakes"],
  },
  {
    label: "Risk & Reward",
    ids: ["risk-reward-combine", "smart-risk-combine"],
  },
  {
    label: "How to Succeed",
    ids: ["how-to-pass"],
  },
];

export default function CombineProgramPage() {
  const { user } = useAuth();
  const { isCombineLessonComplete } = useProgress();
  const [, navigate] = useLocation();

  const handleLessonClick = (lessonId: string, isFreePreview: boolean) => {
    if (isFreePreview || user?.hasProTools) {
      navigate(`/programs/combine/${lessonId}`);
    } else if (!user) {
      navigate("/signup");
    } else {
      navigate("/pro-tools");
    }
  };

  const completedCount = combineProgram.filter(l => isCombineLessonComplete(l.id)).length;
  const allComplete = completedCount === combineProgram.length;

  // Build a lookup index → lesson for ordering within groups
  const lessonMap = Object.fromEntries(combineProgram.map(l => [l.id, l]));
  let globalIndex = 0;
  const indexMap: Record<string, number> = {};
  combineProgram.forEach((l, i) => { indexMap[l.id] = i; });

  return (
    <div className="min-h-full" style={{ background: "#0a0a0a", borderRadius: "1rem", margin: "-2rem", padding: "2.5rem 2rem" }}>
      {/* Back */}
      <div className="mb-6">
        <Link href="/programs" className="inline-flex items-center gap-2 text-sm font-medium transition-colors" style={{ color: "#888" }}>
          <ArrowLeft className="w-4 h-4" />
          <span style={{ color: "#888" }}>Programs</span>
        </Link>
      </div>

      {/* Header */}
      <div className="mb-8 max-w-xl">
        <div className="flex items-center gap-3 mb-4">
          <div className="w-12 h-12 rounded-2xl flex items-center justify-center" style={{ background: "rgba(212, 160, 23, 0.1)", border: `1px solid rgba(212, 160, 23, 0.25)` }}>
            <Target className="w-6 h-6" style={{ color: GOLD }} />
          </div>
          <div>
            <p className="text-xs font-bold uppercase tracking-widest" style={{ color: GOLD }}>Pro Tools Program</p>
            <h1 className="text-2xl font-extrabold text-white leading-tight">Pass Your Combine</h1>
          </div>
        </div>
        <p className="text-neutral-400 text-sm leading-relaxed mb-4">
          The complete system for passing prop firm futures evaluations. Learn the exact rules, risk framework, and strategies that consistently produce funded traders.
        </p>

        {/* Progress */}
        <div className="rounded-xl p-3 mb-4" style={{ background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.08)" }}>
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs text-neutral-500">{completedCount} of {combineProgram.length} completed</span>
            <span className="text-xs font-bold" style={{ color: GOLD }}>{Math.round((completedCount / combineProgram.length) * 100)}%</span>
          </div>
          <div className="w-full h-1.5 rounded-full" style={{ background: "rgba(255,255,255,0.08)" }}>
            <div className="h-1.5 rounded-full transition-all duration-500" style={{ width: `${(completedCount / combineProgram.length) * 100}%`, background: `linear-gradient(90deg, ${GOLD}, ${GOLD_LIGHT})` }} />
          </div>
        </div>

        {/* Tags */}
        <div className="flex flex-wrap gap-2">
          {["12 Lessons", "Futures", "Prop Firm", "Advanced"].map(tag => (
            <span key={tag} className="text-[10px] font-semibold px-2.5 py-1 rounded-full" style={{ background: "rgba(212, 160, 23, 0.1)", color: GOLD, border: `1px solid rgba(212,160,23,0.2)` }}>
              {tag}
            </span>
          ))}
        </div>
      </div>

      {/* Grouped lesson list */}
      <div className="max-w-xl space-y-8">
        {GROUPS.map(group => {
          const groupLessons = group.ids.map(id => lessonMap[id]).filter(Boolean);
          if (!groupLessons.length) return null;

          return (
            <div key={group.label}>
              {/* Section heading */}
              <div className="flex items-center gap-3 mb-3">
                <p className="text-[11px] font-bold uppercase tracking-widest" style={{ color: GOLD }}>{group.label}</p>
                <div className="flex-1 h-px" style={{ background: "rgba(212,160,23,0.15)" }} />
              </div>

              <div className="space-y-2">
                {groupLessons.map(lesson => {
                  const index = indexMap[lesson.id];
                  const isComplete = isCombineLessonComplete(lesson.id);
                  const isAccessible = lesson.isFreePreview || user?.hasProTools;

                  return (
                    <div
                      key={lesson.id}
                      onClick={() => handleLessonClick(lesson.id, !!lesson.isFreePreview)}
                      className={cn("rounded-2xl overflow-hidden cursor-pointer transition-all duration-200")}
                      style={{
                        background: isComplete ? "rgba(212, 160, 23, 0.05)" : "rgba(255,255,255,0.03)",
                        border: isComplete ? `1px solid rgba(212,160,23,0.2)` : "1px solid rgba(255,255,255,0.06)",
                      }}
                    >
                      <div className="flex items-center gap-4 p-4">
                        {/* Number / status */}
                        <div className="w-9 h-9 rounded-full flex items-center justify-center flex-shrink-0 text-sm font-bold"
                          style={{
                            background: isComplete ? `rgba(212,160,23,0.15)` : isAccessible ? "rgba(255,255,255,0.06)" : "rgba(255,255,255,0.03)",
                            border: isComplete ? `1px solid rgba(212,160,23,0.3)` : "1px solid rgba(255,255,255,0.08)",
                            color: isComplete ? GOLD : "#666",
                          }}>
                          {isComplete ? <CheckCircle2 className="w-4 h-4" style={{ color: GOLD }} /> : isAccessible ? <span>{index + 1}</span> : <Lock className="w-3.5 h-3.5" />}
                        </div>

                        {/* Info */}
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center gap-2 mb-0.5">
                            <p className={cn("text-sm font-semibold", isAccessible ? "text-white" : "text-neutral-600")}>
                              {lesson.title}
                            </p>
                            {lesson.isFreePreview && (
                              <span className="text-[9px] font-bold px-1.5 py-0.5 rounded-full" style={{ background: "rgba(212,160,23,0.1)", color: GOLD, border: `1px solid rgba(212,160,23,0.2)` }}>
                                Free Preview
                              </span>
                            )}
                          </div>
                          <div className="flex items-center gap-2">
                            <span className="text-[10px] text-neutral-600 flex items-center gap-1">
                              <Clock className="w-2.5 h-2.5" />{lesson.duration}
                            </span>
                            <span className="text-[10px] text-neutral-700">{lesson.questions.length} questions</span>
                          </div>
                        </div>

                        {isAccessible && !isComplete && <ChevronRight className="w-4 h-4 text-neutral-700 flex-shrink-0" />}
                        {isComplete && <span className="text-[10px] font-bold flex-shrink-0" style={{ color: GOLD }}>Done</span>}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          );
        })}
      </div>

      {/* Ready for the Combine button — appears when all lessons complete (or in demo) */}
      {user?.hasProTools && (allComplete || user?.email === "demo@tradiverse.x") && (
        <div className="max-w-xl mt-8">
          <div className="h-px mb-6" style={{ background: `linear-gradient(90deg, transparent, ${GOLD}, transparent)` }} />
          <Link
            href="/programs/combine/firms"
            className="flex items-center justify-center gap-2.5 w-full font-extrabold text-[15px] rounded-2xl py-4 transition-all hover:opacity-90"
            style={{ background: `linear-gradient(135deg, ${GOLD} 0%, ${GOLD_LIGHT} 100%)`, color: "#0a0a0a" }}
          >
            <Target className="w-5 h-5" />
            Ready for the Combine
            <ArrowRight className="w-5 h-5" />
          </Link>
          <p className="text-center text-[11px] text-neutral-600 mt-2">Choose a prop firm and start your evaluation</p>
        </div>
      )}

      {/* Pro Tools upgrade CTA */}
      {!user?.hasProTools && (
        <div className="max-w-xl mt-7 rounded-3xl p-6 relative overflow-hidden"
          style={{
            background: "linear-gradient(135deg, #111 0%, #1a1a1a 100%)",
            border: `1px solid rgba(212,160,23,0.3)`,
            boxShadow: `0 0 30px rgba(212,160,23,0.06)`,
          }}>
          <div className="absolute top-0 left-0 right-0 h-px" style={{ background: `linear-gradient(90deg, transparent, ${GOLD}, transparent)` }} />
          <Sparkles className="w-6 h-6 mb-3" style={{ color: GOLD }} />
          <h3 className="text-lg font-bold text-white mb-1">Unlock the Full Program</h3>
          <p className="text-sm text-neutral-400 mb-4">Get full access to all 12 lessons, quizzes, and the complete Pass Your Combine system with Pro Tools.</p>
          <p className="text-xs text-neutral-600 mb-4">
            {user?.isPremium ? "Bundle offer for Premium members — $39.99 one-time" : "Early access — $49.99 one-time (normally $99.99)"}
          </p>
          <Link
            href="/pro-tools"
            className="flex items-center justify-center gap-2 w-full font-bold text-sm rounded-2xl py-3.5 transition-all"
            style={{ background: `linear-gradient(135deg, ${GOLD} 0%, ${GOLD_LIGHT} 100%)`, color: "#0a0a0a" }}
          >
            <Sparkles className="w-4 h-4" />
            {user?.isPremium ? "Add Pro Tools — $39.99" : "Unlock Pro Tools — $49.99"}
          </Link>
        </div>
      )}
    </div>
  );
}
