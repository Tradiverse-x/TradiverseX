import { useState } from "react";
import { useParams, useLocation } from "wouter";
import { Link } from "wouter";
import { ArrowLeft, CheckCircle2, XCircle, ChevronRight, Trophy, RotateCcw, ArrowRight } from "lucide-react";
import { lessons } from "@/data/lessons";
import { quizzes } from "@/data/quizzes";
import type { QuizQuestion } from "@/data/lessons";
import { cn } from "@/lib/utils";

interface QuizEngineProps {
  title: string;
  questions: QuizQuestion[];
  onFinish: () => void;
  backHref: string;
  nextLessonId?: string;
}

function QuizEngine({ title, questions, onFinish, backHref, nextLessonId }: QuizEngineProps) {
  const [, navigate] = useLocation();
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);
  const [answers, setAnswers] = useState<(number | null)[]>(Array(questions.length).fill(null));
  const [showResult, setShowResult] = useState(false);

  const q = questions[currentIndex];
  const isAnswered = selectedIndex !== null;
  const isCorrect = selectedIndex === q.correctIndex;
  const correctCount = answers.filter((a, i) => a === questions[i].correctIndex).length;

  const handleSelect = (i: number) => {
    if (isAnswered) return;
    setSelectedIndex(i);
    const newAnswers = [...answers];
    newAnswers[currentIndex] = i;
    setAnswers(newAnswers);
  };

  const handleNext = () => {
    if (currentIndex < questions.length - 1) {
      setCurrentIndex(currentIndex + 1);
      setSelectedIndex(null);
    } else {
      setShowResult(true);
    }
  };

  const handleRetry = () => {
    setCurrentIndex(0);
    setSelectedIndex(null);
    setAnswers(Array(questions.length).fill(null));
    setShowResult(false);
  };

  if (showResult) {
    const pct = Math.round((correctCount / questions.length) * 100);
    const isPerfect = correctCount === questions.length;
    const isGood = pct >= 60;

    return (
      <div className="max-w-lg mx-auto">
        <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-8 text-center">
          <div className={cn("w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-4", isPerfect ? "bg-emerald-100" : isGood ? "bg-amber-100" : "bg-rose-50")}>
            <Trophy className={cn("w-9 h-9", isPerfect ? "text-emerald-600" : isGood ? "text-amber-600" : "text-rose-400")} />
          </div>
          <h2 className="text-2xl font-bold text-slate-900 mb-1">Quiz Complete!</h2>
          <p className="text-slate-500 text-sm mb-5">{title}</p>

          <div className="flex items-baseline justify-center gap-1 mb-2">
            <span className="text-5xl font-extrabold text-slate-900">{correctCount}</span>
            <span className="text-2xl font-semibold text-slate-400">/{questions.length}</span>
          </div>
          <p className="text-sm text-slate-500 mb-1">{pct}% correct</p>
          <p className={cn("text-sm font-semibold mb-7", isPerfect ? "text-emerald-600" : isGood ? "text-amber-600" : "text-rose-500")}>
            {isPerfect ? "Perfect score! Outstanding work." : isGood ? "Good work — keep practicing!" : "Keep studying and give it another try."}
          </p>

          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <button
              onClick={handleRetry}
              className="inline-flex items-center justify-center gap-2 border border-slate-200 text-slate-700 font-semibold text-sm rounded-xl px-5 py-2.5 hover:bg-slate-50 transition-colors"
            >
              <RotateCcw className="w-4 h-4" />
              Retry
            </button>
            <Link
              href={backHref}
              className="inline-flex items-center justify-center gap-2 border border-slate-200 text-slate-700 font-semibold text-sm rounded-xl px-5 py-2.5 hover:bg-slate-50 transition-colors"
            >
              <ArrowLeft className="w-4 h-4" />
              Back to Lessons
            </Link>
            {nextLessonId && (
              <button
                onClick={() => navigate(`/lessons/${nextLessonId}`)}
                className="inline-flex items-center justify-center gap-2 bg-emerald-600 hover:bg-emerald-700 text-white font-semibold text-sm rounded-xl px-5 py-2.5 transition-colors"
              >
                Next Lesson
                <ArrowRight className="w-4 h-4" />
              </button>
            )}
          </div>
        </div>

        {/* Per-question review */}
        <div className="mt-6 space-y-3">
          <h3 className="text-sm font-semibold text-slate-500 uppercase tracking-wide px-1">Review Answers</h3>
          {questions.map((question, i) => {
            const correct = answers[i] === question.correctIndex;
            return (
              <div key={i} className={cn("bg-white rounded-xl border p-4 shadow-sm", correct ? "border-emerald-100" : "border-rose-100")}>
                <div className="flex items-start gap-3">
                  {correct ? (
                    <CheckCircle2 className="w-5 h-5 text-emerald-500 flex-shrink-0 mt-0.5" />
                  ) : (
                    <XCircle className="w-5 h-5 text-rose-400 flex-shrink-0 mt-0.5" />
                  )}
                  <div className="min-w-0">
                    <p className="text-sm font-medium text-slate-800 mb-1">{question.question}</p>
                    {!correct && answers[i] !== null && (
                      <p className="text-xs text-rose-500 mb-1">Your answer: {question.options[answers[i]!]}</p>
                    )}
                    <p className="text-xs text-emerald-700 mb-1.5">Correct: {question.options[question.correctIndex]}</p>
                    <p className="text-xs text-slate-400 leading-relaxed">{question.explanation}</p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-lg mx-auto">
      {/* Progress */}
      <div className="mb-6">
        <div className="flex items-center justify-between mb-2">
          <span className="text-sm font-medium text-slate-600">
            Question {currentIndex + 1} of {questions.length}
          </span>
          <span className="text-xs font-medium text-slate-400">{Math.round(((currentIndex) / questions.length) * 100)}% complete</span>
        </div>
        <div className="w-full bg-slate-100 rounded-full h-2 overflow-hidden">
          <div
            className="bg-emerald-500 h-2 rounded-full transition-all duration-300"
            style={{ width: `${(currentIndex / questions.length) * 100}%` }}
          />
        </div>
      </div>

      {/* Question */}
      <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-6 mb-4">
        <p className="text-[15px] sm:text-base font-semibold text-slate-900 leading-snug mb-5">{q.question}</p>

        <div className="space-y-2.5">
          {q.options.map((option, i) => {
            let optionClass = "border-slate-200 bg-white text-slate-700 hover:border-emerald-300 hover:bg-emerald-50/50";
            if (isAnswered) {
              if (i === q.correctIndex) optionClass = "border-emerald-400 bg-emerald-50 text-emerald-800";
              else if (i === selectedIndex) optionClass = "border-rose-400 bg-rose-50 text-rose-700";
              else optionClass = "border-slate-100 bg-slate-50 text-slate-400 opacity-60";
            }

            return (
              <button
                key={i}
                onClick={() => handleSelect(i)}
                disabled={isAnswered}
                className={cn(
                  "w-full text-left border rounded-xl px-4 py-3 text-sm font-medium transition-all duration-150 flex items-center gap-3",
                  optionClass,
                  !isAnswered && "cursor-pointer",
                  isAnswered && "cursor-default"
                )}
              >
                <span className={cn("w-6 h-6 rounded-full border-2 flex items-center justify-center text-xs font-bold flex-shrink-0", 
                  isAnswered && i === q.correctIndex ? "border-emerald-500 text-emerald-600" :
                  isAnswered && i === selectedIndex ? "border-rose-400 text-rose-500" :
                  "border-slate-300 text-slate-400"
                )}>
                  {String.fromCharCode(65 + i)}
                </span>
                {option}
                {isAnswered && i === q.correctIndex && <CheckCircle2 className="w-4.5 h-4.5 text-emerald-500 ml-auto flex-shrink-0" />}
                {isAnswered && i === selectedIndex && i !== q.correctIndex && <XCircle className="w-4.5 h-4.5 text-rose-400 ml-auto flex-shrink-0" />}
              </button>
            );
          })}
        </div>
      </div>

      {/* Feedback */}
      {isAnswered && (
        <div className={cn("rounded-xl p-4 mb-4 flex items-start gap-3 border", isCorrect ? "bg-emerald-50 border-emerald-100" : "bg-rose-50 border-rose-100")}>
          {isCorrect ? (
            <CheckCircle2 className="w-5 h-5 text-emerald-600 flex-shrink-0 mt-0.5" />
          ) : (
            <XCircle className="w-5 h-5 text-rose-500 flex-shrink-0 mt-0.5" />
          )}
          <div>
            <p className={cn("text-sm font-semibold mb-0.5", isCorrect ? "text-emerald-800" : "text-rose-700")}>
              {isCorrect ? "Correct!" : "Not quite."}
            </p>
            <p className={cn("text-xs leading-relaxed", isCorrect ? "text-emerald-700" : "text-rose-600")}>
              {q.explanation}
            </p>
          </div>
        </div>
      )}

      <div className="flex gap-3">
        <Link
          href={backHref}
          className="flex items-center gap-1.5 text-sm text-slate-500 hover:text-slate-800 transition-colors px-3 py-2.5 rounded-xl border border-slate-200 hover:bg-slate-50"
        >
          <ArrowLeft className="w-4 h-4" />
          Exit
        </Link>
        {isAnswered && (
          <button
            onClick={handleNext}
            className="flex-1 flex items-center justify-center gap-2 bg-emerald-600 hover:bg-emerald-700 text-white font-semibold text-sm rounded-xl px-5 py-2.5 transition-colors"
          >
            {currentIndex < questions.length - 1 ? "Next Question" : "See Results"}
            <ChevronRight className="w-4 h-4" />
          </button>
        )}
      </div>
    </div>
  );
}

export function LessonQuizPage() {
  const params = useParams<{ id: string }>();
  const lesson = lessons.find((l) => l.id === params.id);
  const lessonIndex = lessons.findIndex((l) => l.id === params.id);
  const nextLesson = lessons[lessonIndex + 1];

  if (!lesson) {
    return (
      <div className="text-center py-16">
        <p className="text-slate-500">Lesson not found.</p>
        <Link href="/" className="mt-4 inline-block text-emerald-600 font-medium hover:underline">
          Back to Lessons
        </Link>
      </div>
    );
  }

  return (
    <div>
      <div className="mb-6 max-w-lg mx-auto">
        <Link href={`/lessons/${lesson.id}`} className="inline-flex items-center gap-1.5 text-sm text-slate-500 hover:text-slate-800 transition-colors mb-4">
          <ArrowLeft className="w-4 h-4" />
          Back to Lesson
        </Link>
        <h1 className="text-xl font-bold text-slate-900">{lesson.title}</h1>
        <p className="text-sm text-slate-400 mt-0.5">Review & Test — {lesson.questions.length} questions</p>
      </div>
      <QuizEngine
        title={lesson.title}
        questions={lesson.questions}
        onFinish={() => {}}
        backHref="/"
        nextLessonId={nextLesson?.id}
      />
    </div>
  );
}

export function StandaloneQuizPage() {
  const params = useParams<{ id: string }>();
  const quiz = quizzes.find((q) => q.id === params.id);

  if (!quiz) {
    return (
      <div className="text-center py-16">
        <p className="text-slate-500">Quiz not found.</p>
        <Link href="/quizzes" className="mt-4 inline-block text-emerald-600 font-medium hover:underline">
          Back to Quizzes
        </Link>
      </div>
    );
  }

  return (
    <div>
      <div className="mb-6 max-w-lg mx-auto">
        <Link href="/quizzes" className="inline-flex items-center gap-1.5 text-sm text-slate-500 hover:text-slate-800 transition-colors mb-4">
          <ArrowLeft className="w-4 h-4" />
          Back to Quizzes
        </Link>
        <h1 className="text-xl font-bold text-slate-900">{quiz.title}</h1>
        <p className="text-sm text-slate-400 mt-0.5">{quiz.topic} — {quiz.questionCount} questions</p>
      </div>
      <QuizEngine
        title={quiz.title}
        questions={quiz.questions}
        onFinish={() => {}}
        backHref="/quizzes"
      />
    </div>
  );
}
