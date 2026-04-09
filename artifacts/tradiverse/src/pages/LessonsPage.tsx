import { Link } from "wouter";
import { Clock, ArrowRight, BookOpen } from "lucide-react";
import { lessons } from "@/data/lessons";
import DifficultyBadge from "@/components/DifficultyBadge";

export default function LessonsPage() {
  return (
    <div>
      <div className="mb-8">
        <div className="flex items-center gap-2 text-emerald-600 text-sm font-medium mb-2">
          <BookOpen className="w-4 h-4" />
          <span>Learning Library</span>
        </div>
        <h1 className="text-2xl sm:text-3xl font-bold text-slate-900 mb-2">Lessons</h1>
        <p className="text-slate-500 text-sm sm:text-base max-w-lg">
          Start with a lesson to build your understanding, then use Review & Test to reinforce what you've learned.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-4">
        {lessons.map((lesson) => (
          <div
            key={lesson.id}
            className="bg-white rounded-2xl border border-slate-100 shadow-sm hover:shadow-md hover:border-slate-200 transition-all duration-200 flex flex-col group overflow-hidden"
          >
            <div className="p-5 flex-1 flex flex-col">
              <div className="flex items-center gap-2 mb-3">
                <DifficultyBadge difficulty={lesson.difficulty} />
                <span className="text-[11px] text-slate-400 font-medium flex items-center gap-1">
                  <Clock className="w-3 h-3" />
                  {lesson.duration}
                </span>
              </div>

              <h2 className="text-base font-semibold text-slate-900 mb-2 leading-snug group-hover:text-emerald-700 transition-colors">
                {lesson.title}
              </h2>
              <p className="text-sm text-slate-500 leading-relaxed flex-1 line-clamp-3">
                {lesson.description}
              </p>
            </div>

            <div className="px-5 pb-5">
              <Link
                href={`/lessons/${lesson.id}`}
                className="flex items-center justify-center gap-2 w-full bg-emerald-600 hover:bg-emerald-700 text-white text-sm font-semibold rounded-xl px-4 py-2.5 transition-colors duration-150"
              >
                Start Lesson
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
