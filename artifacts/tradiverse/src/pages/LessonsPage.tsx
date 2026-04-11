import { useState } from "react";
import { Link, useLocation } from "wouter";
import { Clock, ArrowRight, BookOpen, Search, X, Lock, Sparkles } from "lucide-react";
import { lessons } from "@/data/lessons";
import { isLessonFree } from "@/data/access";
import DifficultyBadge from "@/components/DifficultyBadge";
import type { Difficulty } from "@/data/lessons";
import { cn } from "@/lib/utils";
import { useAuth } from "@/context/AuthContext";
import PremiumUpgradeModal from "@/components/PremiumUpgradeModal";

const DIFFICULTIES: Difficulty[] = ["Beginner", "Intermediate", "Advanced"];

export default function LessonsPage() {
  const [query, setQuery] = useState("");
  const [activeDifficulty, setActiveDifficulty] = useState<Difficulty | null>(null);
  const [showPremiumModal, setShowPremiumModal] = useState(false);
  const { user } = useAuth();
  const [, navigate] = useLocation();

  const filtered = lessons.filter((lesson) => {
    const matchesDifficulty = !activeDifficulty || lesson.difficulty === activeDifficulty;
    const matchesQuery =
      !query ||
      lesson.title.toLowerCase().includes(query.toLowerCase()) ||
      lesson.description.toLowerCase().includes(query.toLowerCase());
    return matchesDifficulty && matchesQuery;
  });

  const clearFilters = () => {
    setQuery("");
    setActiveDifficulty(null);
  };

  const hasFilters = !!query || !!activeDifficulty;

  const handleLessonClick = (lessonId: string) => {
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
        <div className="flex items-center gap-2 text-neutral-500 text-sm font-medium mb-2">
          <BookOpen className="w-4 h-4" />
          <span>Learning Library</span>
        </div>
        <h1 className="text-2xl sm:text-3xl font-bold text-neutral-900 mb-2">Lessons</h1>
        <p className="text-neutral-500 text-sm sm:text-base max-w-lg">
          Start with a lesson to build your understanding, then use Review & Test to reinforce what you've learned.
        </p>
      </div>

      {/* Search */}
      <div className="relative mb-3">
        <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-neutral-400" />
        <input
          type="search"
          placeholder="Search lessons..."
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          className="w-full pl-11 pr-4 py-2.5 bg-white border border-neutral-200 rounded-xl text-sm text-neutral-800 placeholder-neutral-400 focus:outline-none focus:ring-2 focus:ring-neutral-400 focus:border-neutral-400 transition-shadow shadow-sm"
        />
      </div>

      {/* Difficulty Filters */}
      <div className="flex flex-wrap items-center gap-2 mb-6">
        <span className="text-xs text-neutral-400 font-medium">Filter:</span>
        {DIFFICULTIES.map((diff) => (
          <button
            key={diff}
            onClick={() => setActiveDifficulty(activeDifficulty === diff ? null : diff)}
            className={cn(
              "text-xs font-semibold px-3.5 py-1.5 rounded-full border transition-all duration-150",
              activeDifficulty === diff
                ? "bg-neutral-900 text-white border-neutral-900"
                : "bg-white text-neutral-600 border-neutral-200 hover:border-neutral-400 hover:text-neutral-900"
            )}
          >
            {diff}
          </button>
        ))}
        {hasFilters && (
          <button
            onClick={clearFilters}
            className="flex items-center gap-1 text-xs text-neutral-400 hover:text-neutral-700 transition-colors ml-1"
          >
            <X className="w-3.5 h-3.5" />
            Clear
          </button>
        )}
        <span className="text-xs text-neutral-400 ml-auto">
          {filtered.length} of {lessons.length} lessons
        </span>
      </div>

      {filtered.length === 0 ? (
        <div className="text-center py-16 bg-white rounded-2xl border border-neutral-200">
          <Search className="w-8 h-8 text-neutral-300 mx-auto mb-3" />
          <p className="text-neutral-500 font-medium">No lessons match your search</p>
          <button onClick={clearFilters} className="mt-2 text-sm text-neutral-900 font-semibold hover:underline">
            Clear filters
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-4">
          {filtered.map((lesson) => {
            const isFree = isLessonFree(lesson.id);
            const isAccessible = isFree || user?.isPremium;
            return (
              <div
                key={lesson.id}
                className={cn(
                  "bg-white rounded-2xl border transition-all duration-200 flex flex-col group overflow-hidden relative",
                  isAccessible
                    ? "border-neutral-200 shadow-sm hover:shadow-lg hover:-translate-y-0.5 hover:border-neutral-300"
                    : "border-neutral-200 shadow-sm hover:shadow-lg hover:-translate-y-0.5 hover:border-yellow-200"
                )}
              >
                {/* Premium badge — only shown when user can't access it */}
                {!isFree && !user?.isPremium && (
                  <div className="absolute top-3 right-3 flex items-center gap-1 bg-neutral-900 text-white text-[9px] font-bold px-2 py-1 rounded-full z-10">
                    <Lock className="w-2.5 h-2.5" />
                    Premium
                  </div>
                )}

                <div className="p-5 flex-1 flex flex-col">
                  <div className={cn("flex items-center gap-2 mb-3", !isFree && !user?.isPremium ? "pr-16" : "")}>
                    <DifficultyBadge difficulty={lesson.difficulty} />
                    <span className="text-[11px] text-neutral-400 font-medium flex items-center gap-1">
                      <Clock className="w-3 h-3" />
                      {lesson.duration}
                    </span>
                  </div>

                  <h2 className={cn("text-base font-semibold mb-2 leading-snug transition-colors", isAccessible ? "text-neutral-900 group-hover:text-neutral-600" : "text-neutral-700")}>
                    {lesson.title}
                  </h2>
                  <p className="text-sm text-neutral-500 leading-relaxed flex-1 line-clamp-3">
                    {lesson.description}
                  </p>
                </div>

                <div className="px-5 pb-5">
                  {isAccessible ? (
                    <button
                      onClick={() => handleLessonClick(lesson.id)}
                      className="flex items-center justify-center gap-2 w-full bg-neutral-900 hover:bg-neutral-700 text-white text-sm font-semibold rounded-xl px-4 py-2.5 transition-colors duration-150"
                    >
                      Start Lesson
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  ) : (
                    <button
                      onClick={() => handleLessonClick(lesson.id)}
                      className="flex items-center justify-center gap-2 w-full bg-neutral-100 hover:bg-neutral-200 text-neutral-700 text-sm font-semibold rounded-xl px-4 py-2.5 transition-colors duration-150 border border-neutral-200"
                    >
                      <Sparkles className="w-4 h-4" />
                      Unlock Full Access
                    </button>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* Premium upsell banner */}
      {!user?.isPremium && (
        <div className="mt-8 bg-neutral-900 rounded-2xl p-6 text-white flex flex-col sm:flex-row items-start sm:items-center gap-4 justify-between">
          <div>
            <div className="flex items-center gap-2 mb-1">
              <Sparkles className="w-4 h-4 text-neutral-300" />
              <p className="font-bold text-sm">Unlock all 18 lessons with Premium</p>
            </div>
            <p className="text-neutral-400 text-xs">Get full access to every lesson, quiz, and resource — $29.99/month.</p>
          </div>
          <button
            onClick={() => setShowPremiumModal(true)}
            className="flex-shrink-0 flex items-center gap-2 bg-white text-neutral-900 font-bold text-sm rounded-xl px-5 py-2.5 hover:bg-neutral-100 transition-colors"
          >
            View Plans
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      )}

      {showPremiumModal && (
        <PremiumUpgradeModal onClose={() => setShowPremiumModal(false)} />
      )}
    </div>
  );
}
