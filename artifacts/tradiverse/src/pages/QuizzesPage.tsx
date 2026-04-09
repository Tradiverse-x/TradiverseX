import { Link } from "wouter";
import { Clock, ArrowRight, GraduationCap, HelpCircle } from "lucide-react";
import { quizzes } from "@/data/quizzes";
import DifficultyBadge from "@/components/DifficultyBadge";

export default function QuizzesPage() {
  return (
    <div>
      <div className="mb-8">
        <div className="flex items-center gap-2 text-neutral-500 text-sm font-medium mb-2">
          <GraduationCap className="w-4 h-4" />
          <span>Test Yourself</span>
        </div>
        <h1 className="text-2xl sm:text-3xl font-bold text-neutral-900 mb-2">Quizzes</h1>
        <p className="text-neutral-500 text-sm sm:text-base max-w-lg">
          Standalone quizzes to challenge your knowledge across different trading topics, from fundamentals to advanced concepts.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {quizzes.map((quiz) => (
          <div
            key={quiz.id}
            className="bg-white rounded-2xl border border-neutral-200 shadow-sm hover:shadow-md hover:border-neutral-300 transition-all duration-200 flex flex-col group"
          >
            <div className="p-5 flex-1 flex flex-col">
              <div className="flex flex-wrap items-center gap-2 mb-3">
                <DifficultyBadge difficulty={quiz.difficulty} />
                <span className="text-[10px] font-semibold px-2.5 py-1 rounded-full bg-neutral-100 text-neutral-500">
                  {quiz.topic}
                </span>
              </div>

              <h2 className="text-base font-semibold text-neutral-900 mb-2 leading-snug group-hover:text-neutral-600 transition-colors">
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
              <Link
                href={`/quizzes/${quiz.id}`}
                className="flex items-center justify-center gap-2 w-full bg-neutral-900 hover:bg-neutral-700 text-white text-sm font-semibold rounded-xl px-4 py-2.5 transition-colors duration-150"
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
