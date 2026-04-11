import { useState } from "react";
import { useParams, useLocation } from "wouter";
import { Link } from "wouter";
import { ArrowLeft, CheckCircle2, XCircle, ChevronRight, Trophy, RotateCcw, ArrowRight } from "lucide-react";
import { lessons } from "@/data/lessons";
import { quizzes } from "@/data/quizzes";
import { startHerePath } from "@/data/startHerePath";
import type { QuizQuestion } from "@/data/lessons";
import { cn } from "@/lib/utils";
import { useProgress } from "@/context/ProgressContext";

interface QuizEngineProps {
  title: string;
  questions: QuizQuestion[];
  onFinish: () => void;
  backHref: string;
  nextLessonId?: string;
  lessonId?: string;
  quizId?: string;
}

function QuizEngine({ title, questions, backHref, nextLessonId, lessonId, quizId }: QuizEngineProps) {
  const [, navigate] = useLocation();
  const { markLessonComplete, markQuizComplete } = useProgress();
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
      if (lessonId) markLessonComplete(lessonId);
      if (quizId) markQuizComplete(quizId);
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

    return (
      <div className="max-w-lg mx-auto">
        <div className="bg-white rounded-2xl border border-neutral-200 shadow-sm p-8 text-center">
          <div className={cn("w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-4", isPerfect ? "bg-neutral-900" : "bg-neutral-100")}>
            <Trophy className={cn("w-9 h-9", isPerfect ? "text-white" : "text-neutral-500")} />
          </div>
          <h2 className="text-2xl font-bold text-neutral-900 mb-1">Quiz Complete!</h2>
          <p className="text-neutral-400 text-sm mb-5">{title}</p>

          <div className="flex items-baseline justify-center gap-1 mb-2">
            <span className="text-5xl font-extrabold text-neutral-900">{correctCount}</span>
            <span className="text-2xl font-semibold text-neutral-300">/{questions.length}</span>
          </div>
          <p className="text-sm text-neutral-400 mb-1">{pct}% correct</p>
          <p className={cn("text-sm font-semibold mb-7", isPerfect ? "text-neutral-900" : pct >= 60 ? "text-neutral-600" : "text-neutral-500")}>
            {isPerfect ? "Perfect score! Outstanding work." : pct >= 60 ? "Good work — keep practicing!" : "Keep studying and give it another try."}
          </p>

          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <button
              onClick={handleRetry}
              className="inline-flex items-center justify-center gap-2 border border-neutral-200 text-neutral-700 font-semibold text-sm rounded-xl px-5 py-2.5 hover:bg-neutral-50 transition-colors"
            >
              <RotateCcw className="w-4 h-4" />
              Retry
            </button>
            <Link
              href={backHref}
              className="inline-flex items-center justify-center gap-2 border border-neutral-200 text-neutral-700 font-semibold text-sm rounded-xl px-5 py-2.5 hover:bg-neutral-50 transition-colors"
            >
              <ArrowLeft className="w-4 h-4" />
              Back to Lessons
            </Link>
            {nextLessonId && (
              <button
                onClick={() => navigate(`/lessons/${nextLessonId}`)}
                className="inline-flex items-center justify-center gap-2 bg-neutral-900 hover:bg-neutral-700 text-white font-semibold text-sm rounded-xl px-5 py-2.5 transition-colors"
              >
                Next Lesson
                <ArrowRight className="w-4 h-4" />
              </button>
            )}
          </div>
        </div>

        {/* Per-question review */}
        <div className="mt-6 space-y-3">
          <h3 className="text-xs font-semibold text-neutral-400 uppercase tracking-widest px-1">Review Answers</h3>
          {questions.map((question, i) => {
            const correct = answers[i] === question.correctIndex;
            return (
              <div key={i} className={cn("bg-white rounded-xl border p-4 shadow-sm", correct ? "border-neutral-200" : "border-neutral-300")}>
                <div className="flex items-start gap-3">
                  {correct ? (
                    <CheckCircle2 className="w-5 h-5 text-neutral-700 flex-shrink-0 mt-0.5" />
                  ) : (
                    <XCircle className="w-5 h-5 text-neutral-400 flex-shrink-0 mt-0.5" />
                  )}
                  <div className="min-w-0">
                    <p className="text-sm font-medium text-neutral-800 mb-1">{question.question}</p>
                    {!correct && answers[i] !== null && (
                      <p className="text-xs text-neutral-400 mb-1">Your answer: {question.options[answers[i]!]}</p>
                    )}
                    <p className="text-xs text-neutral-700 font-medium mb-1.5">Correct: {question.options[question.correctIndex]}</p>
                    <p className="text-xs text-neutral-400 leading-relaxed">{question.explanation}</p>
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
          <span className="text-sm font-medium text-neutral-600">
            Question {currentIndex + 1} of {questions.length}
          </span>
          <span className="text-xs font-medium text-neutral-400">{Math.round((currentIndex / questions.length) * 100)}% complete</span>
        </div>
        <div className="w-full bg-neutral-200 rounded-full h-1.5 overflow-hidden">
          <div
            className="bg-neutral-900 h-1.5 rounded-full transition-all duration-300"
            style={{ width: `${(currentIndex / questions.length) * 100}%` }}
          />
        </div>
      </div>

      {/* Question */}
      <div className="bg-white rounded-2xl border border-neutral-200 shadow-sm p-6 mb-4">
        <p className="text-[15px] sm:text-base font-semibold text-neutral-900 leading-snug mb-5">{q.question}</p>

        <div className="space-y-2.5">
          {q.options.map((option, i) => {
            let optionClass = "border-neutral-200 bg-white text-neutral-700 hover:border-neutral-400 hover:bg-neutral-50";
            if (isAnswered) {
              if (i === q.correctIndex) optionClass = "border-neutral-900 bg-neutral-900 text-white";
              else if (i === selectedIndex) optionClass = "border-neutral-300 bg-neutral-100 text-neutral-400 line-through";
              else optionClass = "border-neutral-100 bg-neutral-50 text-neutral-300";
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
                <span className={cn(
                  "w-6 h-6 rounded-full border-2 flex items-center justify-center text-xs font-bold flex-shrink-0",
                  isAnswered && i === q.correctIndex ? "border-white text-white" :
                  isAnswered && i === selectedIndex ? "border-neutral-300 text-neutral-300" :
                  isAnswered ? "border-neutral-200 text-neutral-200" :
                  "border-neutral-300 text-neutral-400"
                )}>
                  {String.fromCharCode(65 + i)}
                </span>
                {option}
                {isAnswered && i === q.correctIndex && <CheckCircle2 className="w-4 h-4 text-white ml-auto flex-shrink-0" />}
                {isAnswered && i === selectedIndex && i !== q.correctIndex && <XCircle className="w-4 h-4 text-neutral-400 ml-auto flex-shrink-0" />}
              </button>
            );
          })}
        </div>
      </div>

      {/* Feedback */}
      {isAnswered && (
        <div className={cn(
          "rounded-xl p-4 mb-4 flex items-start gap-3 border",
          isCorrect ? "bg-neutral-900 border-neutral-900 text-white" : "bg-neutral-100 border-neutral-200"
        )}>
          {isCorrect ? (
            <CheckCircle2 className="w-5 h-5 text-white flex-shrink-0 mt-0.5" />
          ) : (
            <XCircle className="w-5 h-5 text-neutral-500 flex-shrink-0 mt-0.5" />
          )}
          <div>
            <p className={cn("text-sm font-semibold mb-0.5", isCorrect ? "text-white" : "text-neutral-800")}>
              {isCorrect ? "Correct!" : "Not quite."}
            </p>
            <p className={cn("text-xs leading-relaxed", isCorrect ? "text-neutral-300" : "text-neutral-500")}>
              {q.explanation}
            </p>
          </div>
        </div>
      )}

      <div className="flex gap-3">
        <Link
          href={backHref}
          className="flex items-center gap-1.5 text-sm text-neutral-400 hover:text-neutral-800 transition-colors px-3 py-2.5 rounded-xl border border-neutral-200 hover:bg-neutral-50"
        >
          <ArrowLeft className="w-4 h-4" />
          Exit
        </Link>
        {isAnswered && (
          <button
            onClick={handleNext}
            className="flex-1 flex items-center justify-center gap-2 bg-neutral-900 hover:bg-neutral-700 text-white font-semibold text-sm rounded-xl px-5 py-2.5 transition-colors"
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

  // Build flat ordered lesson list from the beginner path
  const pathLessonIds = startHerePath.flatMap(s => s.lessonIds);
  const pathIndex = pathLessonIds.indexOf(params.id ?? "");
  const nextLessonInPath = pathIndex !== -1
    ? lessons.find(l => l.id === pathLessonIds[pathIndex + 1])
    : undefined;

  if (!lesson) {
    return (
      <div className="text-center py-16">
        <p className="text-neutral-500">Lesson not found.</p>
        <Link href="/" className="mt-4 inline-block text-neutral-900 font-medium hover:underline">
          Back to Lessons
        </Link>
      </div>
    );
  }

  return (
    <div>
      <div className="mb-6 max-w-lg mx-auto">
        <Link href={`/lessons/${lesson.id}`} className="inline-flex items-center gap-1.5 text-sm text-neutral-400 hover:text-neutral-800 transition-colors mb-4">
          <ArrowLeft className="w-4 h-4" />
          Back to Lesson
        </Link>
        <h1 className="text-xl font-bold text-neutral-900">{lesson.title}</h1>
        <p className="text-sm text-neutral-400 mt-0.5">Review & Test — {lesson.questions.length} questions</p>
      </div>
      <QuizEngine
        title={lesson.title}
        questions={lesson.questions}
        onFinish={() => {}}
        backHref="/"
        nextLessonId={nextLessonInPath?.id}
        lessonId={lesson.id}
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
        <p className="text-neutral-500">Quiz not found.</p>
        <Link href="/quizzes" className="mt-4 inline-block text-neutral-900 font-medium hover:underline">
          Back to Quizzes
        </Link>
      </div>
    );
  }

  return (
    <div>
      <div className="mb-6 max-w-lg mx-auto">
        <Link href="/quizzes" className="inline-flex items-center gap-1.5 text-sm text-neutral-400 hover:text-neutral-800 transition-colors mb-4">
          <ArrowLeft className="w-4 h-4" />
          Back to Quizzes
        </Link>
        <h1 className="text-xl font-bold text-neutral-900">{quiz.title}</h1>
        <p className="text-sm text-neutral-400 mt-0.5">{quiz.topic} — {quiz.questionCount} questions</p>
      </div>
      <QuizEngine
        title={quiz.title}
        questions={quiz.questions}
        onFinish={() => {}}
        backHref="/quizzes"
        quizId={quiz.id}
      />
    </div>
  );
}
