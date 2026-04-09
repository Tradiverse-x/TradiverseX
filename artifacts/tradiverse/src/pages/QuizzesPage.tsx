import { Link } from "wouter";
import { Clock, ArrowRight, GraduationCap, HelpCircle } from "lucide-react";
import { quizzes } from "@/data/quizzes";
import DifficultyBadge from "@/components/DifficultyBadge";

const topicColors: Record<string, string> = {
  "Supply & Demand": "bg-blue-50 text-blue-700",
  "Trend Analysis": "bg-violet-50 text-violet-700",
  "Risk Management": "bg-rose-50 text-rose-700",
  "Chart Analysis": "bg-amber-50 text-amber-700",
};

export default function QuizzesPage() {
  return (
    <div>
      <div className="mb-8">
        <div className="flex items-center gap-2 text-emerald-600 text-sm font-medium mb-2">
          <GraduationCap className="w-4 h-4" />
          <span>Test Yourself</span>
        </div>
        <h1 className="text-2xl sm:text-3xl font-bold text-slate-900 mb-2">Quizzes</h1>
        <p className="text-slate-500 text-sm sm:text-base max-w-lg">
          Standalone quizzes to challenge your knowledge across different trading topics, from fundamentals to advanced concepts.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {quizzes.map((quiz) => (
          <div
            key={quiz.id}
            className="bg-white rounded-2xl border border-slate-100 shadow-sm hover:shadow-md hover:border-slate-200 transition-all duration-200 flex flex-col group"
          >
            <div className="p-5 flex-1 flex flex-col">
              <div className="flex items-start justify-between gap-3 mb-3">
                <div className="flex flex-wrap items-center gap-2">
                  <DifficultyBadge difficulty={quiz.difficulty} />
                  <span
                    className={`text-[10px] font-semibold px-2.5 py-1 rounded-full ${topicColors[quiz.topic] || "bg-slate-100 text-slate-600"}`}
                  >
                    {quiz.topic}
                  </span>
                </div>
              </div>

              <h2 className="text-base font-semibold text-slate-900 mb-2 leading-snug group-hover:text-emerald-700 transition-colors">
                {quiz.title}
              </h2>
              <p className="text-sm text-slate-500 leading-relaxed flex-1 mb-4">
                {quiz.description}
              </p>

              <div className="flex items-center gap-4 text-xs text-slate-400 font-medium">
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
              <Link
                href={`/quizzes/${quiz.id}`}
                className="flex items-center justify-center gap-2 w-full bg-slate-900 hover:bg-slate-800 text-white text-sm font-semibold rounded-xl px-4 py-2.5 transition-colors duration-150"
              >
                Start Quiz
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
