import { useState } from "react";
import { Link, useLocation } from "wouter";
import { CheckCircle2, Circle, Lock, ArrowRight, ChevronRight, BookOpen, Clock, Map } from "lucide-react";
import PremiumUpgradeModal from "@/components/PremiumUpgradeModal";
import { startHerePath, getLessonsForStep, isStepUnlocked, isLessonUnlockedInPath } from "@/data/startHerePath";
import { useProgress } from "@/context/ProgressContext";
import { useAuth } from "@/context/AuthContext";
import { isLessonFree } from "@/data/access";
import { cn } from "@/lib/utils";
import DifficultyBadge from "@/components/DifficultyBadge";
import { lessons } from "@/data/lessons";

export default function StartHerePage() {
  const { completedLessons, isLessonComplete } = useProgress();
  const { user } = useAuth();
  const [, navigate] = useLocation();

  const beginnerLessons = lessons.filter(l => l.difficulty === "Beginner");
  const intermediateLessons = lessons.filter(l => l.difficulty === "Intermediate");
  const beginnerDone = beginnerLessons.length > 0 && beginnerLessons.every(l => completedLessons.includes(l.id));
  const intermediateDone = intermediateLessons.length > 0 && intermediateLessons.every(l => completedLessons.includes(l.id));
  const currentLevel = !beginnerDone ? "Beginner" : !intermediateDone ? "Intermediate" : "Advanced";

  const totalLessons = startHerePath.reduce((sum, s) => sum + s.lessonIds.length, 0);
  const totalCompleted = completedLessons.filter(id =>
    startHerePath.some(s => s.lessonIds.includes(id))
  ).length;
  const overallPct = Math.round((totalCompleted / totalLessons) * 100);

  const [showPremiumModal, setShowPremiumModal] = useState(false);

  const handleLessonClick = (lessonId: string, isUnlocked: boolean) => {
    if (!isUnlocked) return;
    const isFree = isLessonFree(lessonId);
    if (isFree || user?.isPremium) {
      navigate(`/lessons/${lessonId}`);
    } else if (!user) {
      navigate("/signup");
    } else {
      setShowPremiumModal(true);
    }
  };

  return (
    <div>
      <div className="mb-7">
        <Link href="/today" className="inline-flex items-center gap-1.5 text-sm text-neutral-500 hover:text-neutral-800 transition-colors mb-4">
          <ChevronRight className="w-4 h-4 rotate-180" />
          Back to Today
        </Link>
        <div className="flex items-center gap-2 text-neutral-500 text-sm font-medium mb-2">
          <Map className="w-4 h-4" />
          <span>Learning Path</span>
        </div>
        <h1 className="text-2xl sm:text-3xl font-bold text-neutral-900 mb-2">{currentLevel} Path</h1>
        <p className="text-neutral-500 text-sm sm:text-base max-w-lg">
          Your guided trading education journey — structured in the exact order designed to build mastery progressively.
        </p>
      </div>

      {/* Progress bar */}
      <div className="bg-white rounded-2xl border border-neutral-200 shadow-sm p-5 mb-7">
        <div className="flex items-center justify-between mb-3">
          <div>
            <p className="text-sm font-bold text-neutral-900">Your Progress</p>
            <p className="text-xs text-neutral-400">{totalCompleted} of {totalLessons} lessons completed</p>
          </div>
          <span className="text-2xl font-extrabold text-neutral-900">{overallPct}%</span>
        </div>
        <div className="w-full bg-neutral-100 rounded-full h-2 overflow-hidden">
          <div
            className="bg-neutral-900 h-2 rounded-full transition-all duration-500"
            style={{ width: `${overallPct}%` }}
          />
        </div>
        {!user && (
          <p className="text-xs text-neutral-400 mt-3">
            <Link href="/signup" className="text-neutral-900 font-semibold hover:underline">Sign up free</Link> to save your progress across sessions.
          </p>
        )}
      </div>

      {/* Steps */}
      <div className="space-y-5">
        {startHerePath.map((step, stepIndex) => {
          const stepLessons = getLessonsForStep(step);
          const isUnlocked = isStepUnlocked(stepIndex, completedLessons);
          const completedInStep = step.lessonIds.filter(id => isLessonComplete(id)).length;
          const isStepDone = completedInStep === step.lessonIds.length;

          return (
            <div
              key={step.step}
              className={cn(
                "rounded-2xl border shadow-sm overflow-hidden",
                isUnlocked ? "bg-white border-neutral-200" : "bg-neutral-50 border-neutral-200"
              )}
            >
              {/* Step header */}
              <div className={cn(
                "px-5 py-4 flex items-center gap-4 border-b",
                isStepDone ? "border-neutral-100 bg-neutral-900" : "border-neutral-100"
              )}>
                <div className={cn(
                  "w-9 h-9 rounded-full flex items-center justify-center text-sm font-extrabold flex-shrink-0",
                  isStepDone ? "bg-white text-neutral-900" :
                  isUnlocked ? "bg-neutral-900 text-white" :
                  "bg-neutral-200 text-neutral-400"
                )}>
                  {isStepDone ? <CheckCircle2 className="w-5 h-5" /> : step.step}
                </div>
                <div className="flex-1 min-w-0">
                  <p className={cn("text-[10px] font-bold uppercase tracking-widest mb-0.5", isStepDone ? "text-neutral-400" : "text-neutral-400")}>
                    Step {step.step}
                  </p>
                  <h3 className={cn("text-base font-bold leading-tight", isStepDone ? "text-white" : isUnlocked ? "text-neutral-900" : "text-neutral-400")}>
                    {step.title}
                  </h3>
                  <p className={cn("text-xs mt-0.5", isStepDone ? "text-neutral-400" : isUnlocked ? "text-neutral-500" : "text-neutral-400")}>
                    {step.description}
                  </p>
                </div>
                <div className="flex-shrink-0 text-right">
                  {isUnlocked ? (
                    <span className={cn("text-xs font-semibold", isStepDone ? "text-neutral-400" : "text-neutral-500")}>
                      {completedInStep}/{step.lessonIds.length}
                    </span>
                  ) : (
                    <Lock className="w-4 h-4 text-neutral-300" />
                  )}
                </div>
              </div>

              {/* Lessons in step */}
              <div className="divide-y divide-neutral-100">
                {stepLessons.map((lesson, lessonIndex) => {
                  const isComplete = isLessonComplete(lesson.id);
                  const isLessonUnlocked = isUnlocked && isLessonUnlockedInPath(lesson.id, completedLessons);
                  const isFree = isLessonFree(lesson.id);
                  const isAccessible = isFree || (isLessonUnlocked && !!user?.isPremium);

                  return (
                    <div
                      key={lesson.id}
                      onClick={() => isAccessible && handleLessonClick(lesson.id, isAccessible)}
                      className={cn(
                        "px-5 py-3.5 flex items-center gap-3 transition-all duration-150",
                        isAccessible && "hover:bg-neutral-50 cursor-pointer",
                        !isAccessible && "opacity-50 cursor-not-allowed"
                      )}
                    >
                      {/* Status icon */}
                      <div className="flex-shrink-0">
                        {isComplete ? (
                          <CheckCircle2 className="w-5 h-5 text-neutral-700" />
                        ) : isAccessible ? (
                          <Circle className="w-5 h-5 text-neutral-300" />
                        ) : (
                          <Lock className="w-4 h-4 text-neutral-300" />
                        )}
                      </div>

                      {/* Lesson info */}
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-2 flex-wrap">
                          <p className={cn("text-sm font-semibold", isComplete ? "text-neutral-500" : isAccessible ? "text-neutral-900" : "text-neutral-400")}>
                            {lesson.title}
                          </p>
                          {!isFree && !isAccessible && (
                            <span className="text-[9px] font-bold px-1.5 py-0.5 bg-neutral-200 text-neutral-500 rounded-full">Premium</span>
                          )}
                        </div>
                        <div className="flex items-center gap-2 mt-0.5">
                          <DifficultyBadge difficulty={lesson.difficulty} size="sm" />
                          <span className="text-[10px] text-neutral-400 flex items-center gap-1">
                            <Clock className="w-2.5 h-2.5" />{lesson.duration}
                          </span>
                        </div>
                      </div>

                      {isAccessible && !isComplete && (
                        <ChevronRight className="w-4 h-4 text-neutral-300 flex-shrink-0" />
                      )}
                      {isComplete && (
                        <span className="text-[10px] font-bold text-neutral-400 flex-shrink-0">Done</span>
                      )}
                    </div>
                  );
                })}
              </div>

              {/* Unlock next step message */}
              {!isUnlocked && (
                <div className="px-5 py-3 bg-neutral-50 border-t border-neutral-100">
                  <p className="text-xs text-neutral-400">
                    Complete <strong>Step {step.step - 1}</strong> to unlock this section.
                  </p>
                </div>
              )}
            </div>
          );
        })}
      </div>

      {showPremiumModal && (
        <PremiumUpgradeModal onClose={() => setShowPremiumModal(false)} />
      )}

      {/* Completion message */}
      {totalCompleted === totalLessons && (
        <div className="mt-7 bg-neutral-900 rounded-2xl p-6 text-white text-center">
          <CheckCircle2 className="w-10 h-10 mx-auto mb-3 text-neutral-300" />
          <h2 className="text-xl font-bold mb-2">Path Complete!</h2>
          <p className="text-neutral-400 text-sm mb-4">You've completed every lesson in the guided path. You're ready for the next level.</p>
          <Link href="/programs" className="inline-flex items-center gap-2 bg-white text-neutral-900 font-bold text-sm rounded-xl px-5 py-2.5 hover:bg-neutral-100 transition-colors">
            Explore Programs <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      )}
    </div>
  );
}
