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
        <p className="text-neutral-500 text-lg">Lesson not found.</p>
        <Link href="/" className="mt-4 inline-block text-neutral-900 font-medium hover:underline">
          Back to Lessons
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-2xl mx-auto">
      <div className="mb-6">
        <Link href="/" className="inline-flex items-center gap-1.5 text-sm text-neutral-400 hover:text-neutral-800 transition-colors mb-4">
          <ArrowLeft className="w-4 h-4" />
          Back to Lessons
        </Link>

        <div className="flex flex-wrap items-center gap-2 mb-3">
          <DifficultyBadge difficulty={lesson.difficulty} size="md" />
          <span className="text-xs text-neutral-400 font-medium flex items-center gap-1.5 bg-neutral-100 rounded-full px-3 py-1">
            <Clock className="w-3.5 h-3.5" />
            {lesson.duration}
          </span>
        </div>

        <h1 className="text-2xl sm:text-3xl font-bold text-neutral-900 leading-tight mb-3">{lesson.title}</h1>
        <p className="text-neutral-500 text-sm sm:text-base leading-relaxed">{lesson.description}</p>
      </div>

      {/* Explanation */}
      <section className="bg-white rounded-2xl border border-neutral-200 shadow-sm p-6 mb-5">
        <div className="flex items-center gap-2 mb-3">
          <div className="w-7 h-7 bg-neutral-100 rounded-lg flex items-center justify-center">
            <BookOpen className="w-4 h-4 text-neutral-700" />
          </div>
          <h2 className="text-xs font-semibold text-neutral-500 uppercase tracking-widest">Overview</h2>
        </div>
        <p className="text-neutral-600 text-sm sm:text-[15px] leading-relaxed">{lesson.explanation}</p>
      </section>

      {/* Concepts */}
      <section className="mb-5">
        <h2 className="text-xs font-semibold text-neutral-500 uppercase tracking-widest mb-3 flex items-center gap-2">
          <span className="w-5 h-0.5 bg-neutral-400 rounded-full inline-block" />
          Key Concepts
        </h2>
        <div className="space-y-3">
          {lesson.concepts.map((concept, i) => (
            <div key={i} className="bg-white rounded-2xl border border-neutral-200 shadow-sm p-5">
              <div className="flex items-start gap-3">
                <div className="w-6 h-6 bg-neutral-900 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                  <span className="text-[10px] font-bold text-white">{i + 1}</span>
                </div>
                <div>
                  <h3 className="text-[15px] font-semibold text-neutral-900 mb-1.5">{concept.title}</h3>
                  <p className="text-sm text-neutral-500 leading-relaxed">{concept.body}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Example */}
      <section className="mb-8">
        <div className="bg-neutral-50 border border-neutral-200 rounded-2xl p-5">
          <div className="flex items-center gap-2 mb-3">
            <div className="w-7 h-7 bg-neutral-200 rounded-lg flex items-center justify-center">
              <Lightbulb className="w-4 h-4 text-neutral-700" />
            </div>
            <h2 className="text-xs font-semibold text-neutral-600 uppercase tracking-widest">Real-World Example</h2>
          </div>
          <p className="text-sm text-neutral-700 leading-relaxed">{lesson.example}</p>
        </div>
      </section>

      {/* CTA */}
      <div className="bg-neutral-900 rounded-2xl p-6 text-white shadow-lg">
        <div className="flex items-start gap-4">
          <div className="w-10 h-10 bg-white/10 rounded-xl flex items-center justify-center flex-shrink-0">
            <Brain className="w-5 h-5 text-white" />
          </div>
          <div className="flex-1">
            <h3 className="text-lg font-bold mb-1">Ready to test your knowledge?</h3>
            <p className="text-neutral-400 text-sm mb-4 leading-relaxed">
              You've studied {lesson.title}. Now reinforce it with {lesson.questions.length} review questions.
            </p>
            <button
              onClick={() => navigate(`/lessons/${lesson.id}/quiz`)}
              className="inline-flex items-center gap-2 bg-white text-neutral-900 text-sm font-bold rounded-xl px-5 py-2.5 hover:bg-neutral-100 transition-colors shadow-sm"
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
