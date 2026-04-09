import { useParams, useLocation } from "wouter";
import { ArrowLeft, Clock, Lightbulb, BookOpen, ChevronRight, Brain } from "lucide-react";
import { Link } from "wouter";
import { lessons } from "@/data/lessons";
import DifficultyBadge from "@/components/DifficultyBadge";

export default function LessonDetailPage() {
  const params = useParams<{ id: string }>();
  const [, navigate] = useLocation();
  const lesson = lessons.find((l) => l.id === params.id);

  if (!lesson) {
    return (
      <div className="text-center py-16">
        <p className="text-slate-500 text-lg">Lesson not found.</p>
        <Link href="/" className="mt-4 inline-block text-emerald-600 font-medium hover:underline">
          Back to Lessons
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-2xl mx-auto">
      <div className="mb-6">
        <Link href="/" className="inline-flex items-center gap-1.5 text-sm text-slate-500 hover:text-slate-800 transition-colors mb-4">
          <ArrowLeft className="w-4 h-4" />
          Back to Lessons
        </Link>

        <div className="flex flex-wrap items-center gap-2 mb-3">
          <DifficultyBadge difficulty={lesson.difficulty} size="md" />
          <span className="text-xs text-slate-400 font-medium flex items-center gap-1.5 bg-slate-100 rounded-full px-3 py-1">
            <Clock className="w-3.5 h-3.5" />
            {lesson.duration}
          </span>
        </div>

        <h1 className="text-2xl sm:text-3xl font-bold text-slate-900 leading-tight mb-3">{lesson.title}</h1>
        <p className="text-slate-500 text-sm sm:text-base leading-relaxed">{lesson.description}</p>
      </div>

      {/* Explanation */}
      <section className="bg-white rounded-2xl border border-slate-100 shadow-sm p-6 mb-5">
        <div className="flex items-center gap-2 mb-3">
          <div className="w-7 h-7 bg-emerald-50 rounded-lg flex items-center justify-center">
            <BookOpen className="w-4 h-4 text-emerald-600" />
          </div>
          <h2 className="text-sm font-semibold text-slate-700 uppercase tracking-wide">Overview</h2>
        </div>
        <p className="text-slate-600 text-sm sm:text-[15px] leading-relaxed">{lesson.explanation}</p>
      </section>

      {/* Concepts */}
      <section className="mb-5">
        <h2 className="text-sm font-semibold text-slate-700 uppercase tracking-wide mb-3 flex items-center gap-2">
          <span className="w-5 h-0.5 bg-emerald-400 rounded-full inline-block" />
          Key Concepts
        </h2>
        <div className="space-y-3">
          {lesson.concepts.map((concept, i) => (
            <div key={i} className="bg-white rounded-2xl border border-slate-100 shadow-sm p-5">
              <div className="flex items-start gap-3">
                <div className="w-6 h-6 bg-emerald-600 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                  <span className="text-[10px] font-bold text-white">{i + 1}</span>
                </div>
                <div>
                  <h3 className="text-[15px] font-semibold text-slate-800 mb-1.5">{concept.title}</h3>
                  <p className="text-sm text-slate-500 leading-relaxed">{concept.body}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Example */}
      <section className="mb-8">
        <div className="bg-gradient-to-br from-amber-50 to-yellow-50 border border-amber-100 rounded-2xl p-5">
          <div className="flex items-center gap-2 mb-3">
            <div className="w-7 h-7 bg-amber-100 rounded-lg flex items-center justify-center">
              <Lightbulb className="w-4 h-4 text-amber-600" />
            </div>
            <h2 className="text-sm font-semibold text-amber-800">Real-World Example</h2>
          </div>
          <p className="text-sm text-amber-900 leading-relaxed">{lesson.example}</p>
        </div>
      </section>

      {/* CTA */}
      <div className="bg-gradient-to-r from-emerald-600 to-teal-600 rounded-2xl p-6 text-white shadow-lg">
        <div className="flex items-start gap-4">
          <div className="w-10 h-10 bg-white/20 rounded-xl flex items-center justify-center flex-shrink-0">
            <Brain className="w-5 h-5 text-white" />
          </div>
          <div className="flex-1">
            <h3 className="text-lg font-bold mb-1">Ready to test your knowledge?</h3>
            <p className="text-emerald-100 text-sm mb-4 leading-relaxed">
              You've studied {lesson.title}. Now reinforce it with {lesson.questions.length} review questions.
            </p>
            <button
              onClick={() => navigate(`/lessons/${lesson.id}/quiz`)}
              className="inline-flex items-center gap-2 bg-white text-emerald-700 text-sm font-bold rounded-xl px-5 py-2.5 hover:bg-emerald-50 transition-colors shadow-sm"
            >
              Review & Test
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
