import { useState } from "react";
import { Link, useLocation } from "wouter";
import { Clock, ArrowRight, GraduationCap, HelpCircle, Lock, Sparkles } from "lucide-react";
import { quizzes } from "@/data/quizzes";
import { isQuizFree } from "@/data/access";
import DifficultyBadge from "@/components/DifficultyBadge";
import { useAuth } from "@/context/AuthContext";
import { cn } from "@/lib/utils";
import PremiumUpgradeModal from "@/components/PremiumUpgradeModal";

export default function QuizzesPage() {
  const { user } = useAuth();
  const [, navigate] = useLocation();
  const [showPremiumModal, setShowPremiumModal] = useState(false);

  const handleQuizClick = (quizId: string) => {
    const isFree = isQuizFree(quizId);
    if (isFree || user?.isPremium) {
      navigate(`/quizzes/${quizId}`);
    } else if (!user) {
      navigate("/signup");
    } else {
      setShowPremiumModal(true);
    }
  };

  return (
    <div>
      <div className="mb-8">
        <div className="flex items-center gap-2 text-neutral-500 text-sm font-medium mb-2">
          <GraduationCap className="w-4 h-4" />
          <span>Test Yourself</span>
        </div>
        <h1 className="text-2xl sm:text-3xl font-bold text-neutral-900 mb-2">Quizzes</h1>
        <p className="text-neutral-500 text-sm sm:text-base max-w-lg">
          One quiz for every lesson — test and reinforce exactly what you've learned, then retake anytime.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {quizzes.map((quiz) => {
          const isFree = isQuizFree(quiz.id);
          const isAccessible = isFree || user?.isPremium;

          return (
            <div
              key={quiz.id}
              className={cn(
                "bg-white rounded-2xl border shadow-sm hover:shadow-md transition-all duration-200 flex flex-col group relative overflow-hidden",
                isAccessible ? "border-neutral-200 hover:border-neutral-300" : "border-neutral-200"
              )}
            >
              {!isFree && (
                <div className="absolute top-3 right-3 flex items-center gap-1 bg-neutral-900 text-white text-[9px] font-bold px-2 py-1 rounded-full z-10">
                  <Lock className="w-2.5 h-2.5" />
                  Premium
                </div>
              )}

              <div className="p-5 flex-1 flex flex-col">
                <div className="flex flex-wrap items-center gap-2 mb-3 pr-16">
                  <DifficultyBadge difficulty={quiz.difficulty} />
                  <span className="text-[10px] font-semibold px-2.5 py-1 rounded-full bg-neutral-100 text-neutral-500">
                    {quiz.topic}
                  </span>
                </div>

                <h2 className={cn("text-base font-semibold mb-2 leading-snug transition-colors", isAccessible ? "text-neutral-900 group-hover:text-neutral-600" : "text-neutral-700")}>
                  {quiz.title}
                </h2>
                <p className="text-sm text-neutral-500 leading-relaxed flex-1 mb-4">
                  {quiz.description}
                </p>

                <div className="flex items-center gap-4 text-xs text-neutral-400 font-medium">
                  <span className="flex items-center gap-1.5">
                    <HelpCircle className="w-3.5 h-3.5" />
                    {quiz.questionCount} questions
                  </span>
                  <span className="flex items-center gap-1.5">
                    <Clock className="w-3.5 h-3.5" />
                    {quiz.duration}
                  </span>
                </div>
              </div>

              <div className="px-5 pb-5">
                {isAccessible ? (
                  <button
                    onClick={() => handleQuizClick(quiz.id)}
                    className="flex items-center justify-center gap-2 w-full bg-neutral-900 hover:bg-neutral-700 text-white text-sm font-semibold rounded-xl px-4 py-2.5 transition-colors duration-150"
                  >
                    Start Quiz
                    <ArrowRight className="w-4 h-4" />
                  </button>
                ) : (
                  <button
                    onClick={() => handleQuizClick(quiz.id)}
                    className="flex items-center justify-center gap-2 w-full bg-neutral-100 hover:bg-neutral-200 text-neutral-700 text-sm font-semibold rounded-xl px-4 py-2.5 transition-colors duration-150 border border-neutral-200"
                  >
                    <Sparkles className="w-4 h-4" />
                    Unlock Premium
                  </button>
                )}
              </div>
            </div>
          );
        })}
      </div>

      {!user?.isPremium && (
        <div className="mt-8 bg-neutral-900 rounded-2xl p-6 text-white flex flex-col sm:flex-row items-start sm:items-center gap-4 justify-between">
          <div>
            <div className="flex items-center gap-2 mb-1">
              <Sparkles className="w-4 h-4 text-neutral-300" />
              <p className="font-bold text-sm">Unlock all 18 quizzes with Premium</p>
            </div>
            <p className="text-neutral-400 text-xs">Test your knowledge across every topic — from beginner to advanced.</p>
          </div>
          <button
            onClick={() => setShowPremiumModal(true)}
            className="flex-shrink-0 flex items-center gap-2 bg-white text-neutral-900 font-bold text-sm rounded-xl px-5 py-2.5 hover:bg-neutral-100 transition-colors"
          >
            View Plans <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      )}

      {showPremiumModal && (
        <PremiumUpgradeModal onClose={() => setShowPremiumModal(false)} />
      )}
    </div>
  );
}
