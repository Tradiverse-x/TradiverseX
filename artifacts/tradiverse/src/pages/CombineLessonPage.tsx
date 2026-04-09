import { useParams, useLocation } from "wouter";
import { Link } from "wouter";
import { ArrowLeft, BookOpen, Lightbulb, Brain, CheckCircle2, XCircle, ChevronRight, RotateCcw, Lock, Trophy } from "lucide-react";
import { useState } from "react";
import { combineProgram } from "@/data/combineProgram";
import { useAuth } from "@/context/AuthContext";
import { useProgress } from "@/context/ProgressContext";
import TradingVisual from "@/components/TradingVisual";
import { cn } from "@/lib/utils";
import type { QuizQuestion } from "@/data/lessons";

const GOLD = "#D4A017";
const GOLD_LIGHT = "#F0C040";

function CombineQuizEngine({ lessonId, questions, onComplete }: { lessonId: string; questions: QuizQuestion[]; onComplete: () => void }) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);
  const [answers, setAnswers] = useState<(number | null)[]>(Array(questions.length).fill(null));
  const [showResult, setShowResult] = useState(false);
  const { markCombineLessonComplete } = useProgress();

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
      markCombineLessonComplete(lessonId);
      setShowResult(true);
      onComplete();
    }
  };

  if (showResult) {
    const pct = Math.round((correctCount / questions.length) * 100);
    return (
      <div className="rounded-2xl p-6 text-center" style={{ background: "rgba(255,255,255,0.03)", border: "1px solid rgba(255,255,255,0.08)" }}>
        <Trophy className="w-10 h-10 mx-auto mb-3" style={{ color: GOLD }} />
        <h3 className="text-xl font-bold text-white mb-1">{correctCount}/{questions.length} Correct</h3>
        <p className="text-sm mb-4" style={{ color: GOLD }}>{pct >= 70 ? "Excellent work!" : "Review and try again."}</p>
        <button onClick={() => { setCurrentIndex(0); setSelectedIndex(null); setAnswers(Array(questions.length).fill(null)); setShowResult(false); }}
          className="inline-flex items-center gap-2 text-sm font-semibold px-4 py-2 rounded-xl transition-colors"
          style={{ background: "rgba(255,255,255,0.06)", color: "#ccc", border: "1px solid rgba(255,255,255,0.1)" }}>
          <RotateCcw className="w-4 h-4" /> Retry
        </button>
      </div>
    );
  }

  return (
    <div>
      <div className="flex items-center justify-between mb-3">
        <span className="text-xs font-medium" style={{ color: "#888" }}>Question {currentIndex + 1} of {questions.length}</span>
        <span className="text-xs" style={{ color: "#666" }}>{Math.round((currentIndex / questions.length) * 100)}%</span>
      </div>
      <div className="w-full h-1 rounded-full mb-5" style={{ background: "rgba(255,255,255,0.06)" }}>
        <div className="h-1 rounded-full transition-all" style={{ width: `${(currentIndex / questions.length) * 100}%`, background: `linear-gradient(90deg, ${GOLD}, ${GOLD_LIGHT})` }} />
      </div>

      <div className="rounded-2xl p-5 mb-4" style={{ background: "rgba(255,255,255,0.03)", border: "1px solid rgba(255,255,255,0.08)" }}>
        <p className="text-sm font-semibold text-white mb-5 leading-snug">{q.question}</p>
        <div className="space-y-2.5">
          {q.options.map((opt, i) => {
            let style: React.CSSProperties = { background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.08)", color: "#aaa" };
            if (isAnswered) {
              if (i === q.correctIndex) style = { background: `rgba(212,160,23,0.12)`, border: `1px solid rgba(212,160,23,0.4)`, color: GOLD };
              else if (i === selectedIndex) style = { background: "rgba(255,255,255,0.03)", border: "1px solid rgba(255,255,255,0.05)", color: "#555" };
              else style = { background: "transparent", border: "1px solid rgba(255,255,255,0.04)", color: "#444" };
            }
            return (
              <button key={i} onClick={() => handleSelect(i)} disabled={isAnswered}
                className="w-full text-left rounded-xl px-4 py-3 text-sm font-medium flex items-center gap-3 transition-all"
                style={style}>
                <span className="w-6 h-6 rounded-full border flex items-center justify-center text-xs font-bold flex-shrink-0"
                  style={{ borderColor: isAnswered && i === q.correctIndex ? GOLD : "rgba(255,255,255,0.15)", color: isAnswered && i === q.correctIndex ? GOLD : "#666" }}>
                  {String.fromCharCode(65 + i)}
                </span>
                {opt}
                {isAnswered && i === q.correctIndex && <CheckCircle2 className="w-4 h-4 ml-auto flex-shrink-0" style={{ color: GOLD }} />}
                {isAnswered && i === selectedIndex && i !== q.correctIndex && <XCircle className="w-4 h-4 ml-auto flex-shrink-0 text-neutral-600" />}
              </button>
            );
          })}
        </div>
      </div>

      {isAnswered && (
        <div className="rounded-xl p-4 mb-4" style={{ background: isCorrect ? "rgba(212,160,23,0.08)" : "rgba(255,255,255,0.03)", border: isCorrect ? `1px solid rgba(212,160,23,0.25)` : "1px solid rgba(255,255,255,0.06)" }}>
          <p className="text-sm font-semibold mb-1" style={{ color: isCorrect ? GOLD : "#888" }}>{isCorrect ? "Correct!" : "Not quite."}</p>
          <p className="text-xs leading-relaxed text-neutral-500">{q.explanation}</p>
        </div>
      )}

      {isAnswered && (
        <button onClick={handleNext} className="flex items-center justify-center gap-2 w-full font-bold text-sm rounded-2xl py-3 transition-all"
          style={{ background: `linear-gradient(135deg, ${GOLD} 0%, ${GOLD_LIGHT} 100%)`, color: "#0a0a0a" }}>
          {currentIndex < questions.length - 1 ? "Next Question" : "Finish & Mark Complete"}
          <ChevronRight className="w-4 h-4" />
        </button>
      )}
    </div>
  );
}

export default function CombineLessonPage() {
  const params = useParams<{ lessonId: string }>();
  const { user } = useAuth();
  const [, navigate] = useLocation();
  const [showQuiz, setShowQuiz] = useState(false);
  const [quizComplete, setQuizComplete] = useState(false);

  const lesson = combineProgram.find(l => l.id === params.lessonId);
  const lessonIndex = combineProgram.findIndex(l => l.id === params.lessonId);
  const nextLesson = combineProgram[lessonIndex + 1];

  if (!lesson) {
    return (
      <div className="text-center py-16" style={{ color: "#666" }}>
        <p>Lesson not found.</p>
        <Link href="/programs/combine" className="mt-4 inline-block text-sm font-medium" style={{ color: GOLD }}>← Back to Program</Link>
      </div>
    );
  }

  const isAccessible = lesson.isFreePreview || user?.hasProTools;

  if (!isAccessible) {
    return (
      <div className="min-h-full" style={{ background: "#0a0a0a", borderRadius: "1rem", margin: "-2rem", padding: "2.5rem 2rem" }}>
        <div className="max-w-md mx-auto text-center py-16">
          <div className="w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-5" style={{ background: "rgba(212,160,23,0.1)", border: `1px solid rgba(212,160,23,0.25)` }}>
            <Lock className="w-8 h-8" style={{ color: GOLD }} />
          </div>
          <h2 className="text-xl font-bold text-white mb-2">{lesson.title}</h2>
          <p className="text-sm text-neutral-500 mb-6">{lesson.description}</p>
          <p className="text-xs text-neutral-600 mb-6">The Pass Your Combine program is part of Tradiverse.X Pro Tools — one-time $49.99</p>
          {!user ? (
            <div className="flex gap-3 justify-center">
              <Link href="/login" className="px-5 py-2.5 rounded-xl text-sm font-semibold" style={{ background: "rgba(255,255,255,0.06)", color: "#ccc", border: "1px solid rgba(255,255,255,0.1)" }}>Log In</Link>
              <Link href="/pro-tools" className="px-5 py-2.5 rounded-xl text-sm font-bold" style={{ background: `linear-gradient(135deg, ${GOLD} 0%, ${GOLD_LIGHT} 100%)`, color: "#0a0a0a" }}>Unlock Pro Tools</Link>
            </div>
          ) : (
            <Link href="/pro-tools" className="inline-flex items-center gap-2 px-6 py-3 rounded-2xl text-sm font-bold" style={{ background: `linear-gradient(135deg, ${GOLD} 0%, ${GOLD_LIGHT} 100%)`, color: "#0a0a0a" }}>
              Unlock Pro Tools — $49.99
            </Link>
          )}
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-full" style={{ background: "#0a0a0a", borderRadius: "1rem", margin: "-2rem", padding: "2.5rem 2rem" }}>
      <div className="max-w-xl mx-auto">
        <div className="mb-5">
          <Link href="/programs/combine" className="inline-flex items-center gap-2 text-sm font-medium mb-4 transition-colors" style={{ color: "#666" }}>
            <ArrowLeft className="w-4 h-4" />
            <span>Pass Your Combine</span>
          </Link>
          <div className="flex items-center gap-2 mb-2">
            {lesson.isFreePreview && (
              <span className="text-[9px] font-bold px-2 py-0.5 rounded-full" style={{ background: "rgba(212,160,23,0.1)", color: GOLD, border: `1px solid rgba(212,160,23,0.2)` }}>Free Preview</span>
            )}
            <span className="text-xs font-medium" style={{ color: "#555" }}>Lesson {lessonIndex + 1} of {combineProgram.length}</span>
          </div>
          <h1 className="text-2xl font-extrabold text-white mb-2">{lesson.title}</h1>
          <p className="text-sm text-neutral-500">{lesson.description}</p>
        </div>

        {!showQuiz ? (
          <div>
            {/* Overview */}
            <div className="rounded-2xl p-5 mb-5" style={{ background: "rgba(255,255,255,0.03)", border: "1px solid rgba(255,255,255,0.06)" }}>
              <div className="flex items-center gap-2 mb-3">
                <BookOpen className="w-4 h-4" style={{ color: GOLD }} />
                <span className="text-[10px] font-bold uppercase tracking-widest" style={{ color: "#555" }}>Overview</span>
              </div>
              <p className="text-sm text-neutral-400 leading-relaxed">{lesson.explanation}</p>
            </div>

            {/* Visual */}
            {lesson.visual && (
              <div className="mb-5">
                <TradingVisual type={lesson.visual} caption="" />
              </div>
            )}

            {/* Concepts */}
            <div className="space-y-3 mb-5">
              {lesson.concepts.map((concept, i) => (
                <div key={i} className="rounded-2xl p-5" style={{ background: "rgba(255,255,255,0.03)", border: "1px solid rgba(255,255,255,0.06)" }}>
                  <div className="flex items-start gap-3">
                    <div className="w-6 h-6 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5 text-[10px] font-bold" style={{ background: `rgba(212,160,23,0.15)`, color: GOLD, border: `1px solid rgba(212,160,23,0.2)` }}>
                      {i + 1}
                    </div>
                    <div>
                      <h3 className="text-sm font-bold text-white mb-1.5">{concept.title}</h3>
                      <p className="text-sm text-neutral-500 leading-relaxed">{concept.body}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Example */}
            <div className="rounded-2xl p-5 mb-7" style={{ background: "rgba(212,160,23,0.04)", border: `1px solid rgba(212,160,23,0.15)` }}>
              <div className="flex items-center gap-2 mb-2">
                <Lightbulb className="w-4 h-4" style={{ color: GOLD }} />
                <span className="text-[10px] font-bold uppercase tracking-widest" style={{ color: GOLD }}>Real Example</span>
              </div>
              <p className="text-sm text-neutral-400 leading-relaxed">{lesson.example}</p>
            </div>

            {/* Review CTA */}
            <div className="rounded-2xl p-5" style={{ background: "linear-gradient(135deg, #111 0%, #1a1a1a 100%)", border: `1px solid rgba(212,160,23,0.25)` }}>
              <div className="flex items-start gap-3">
                <Brain className="w-5 h-5 flex-shrink-0 mt-0.5" style={{ color: GOLD }} />
                <div className="flex-1">
                  <h3 className="text-base font-bold text-white mb-1">Ready to test this?</h3>
                  <p className="text-xs text-neutral-500 mb-4">{lesson.questions.length} review questions to reinforce {lesson.title}.</p>
                  <button onClick={() => setShowQuiz(true)} className="inline-flex items-center gap-2 text-sm font-bold rounded-xl px-5 py-2.5 transition-all"
                    style={{ background: `linear-gradient(135deg, ${GOLD} 0%, ${GOLD_LIGHT} 100%)`, color: "#0a0a0a" }}>
                    Review & Test
                    <ChevronRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        ) : (
          <div>
            <div className="mb-5">
              <h2 className="text-base font-bold text-white">Review & Test</h2>
              <p className="text-xs text-neutral-600">{lesson.title}</p>
            </div>
            <CombineQuizEngine lessonId={lesson.id} questions={lesson.questions} onComplete={() => setQuizComplete(true)} />

            {quizComplete && nextLesson && (user?.hasProTools || nextLesson.isFreePreview) && (
              <div className="mt-4">
                <button onClick={() => navigate(`/programs/combine/${nextLesson.id}`)}
                  className="flex items-center justify-center gap-2 w-full text-sm font-bold rounded-2xl py-3 transition-all"
                  style={{ background: `linear-gradient(135deg, ${GOLD} 0%, ${GOLD_LIGHT} 100%)`, color: "#0a0a0a" }}>
                  Next Lesson: {nextLesson.title}
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
