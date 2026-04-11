import { useParams, useLocation } from "wouter";
import { ArrowLeft, Clock, Lightbulb, BookOpen, ChevronRight, Brain, Lock } from "lucide-react";
import { Link } from "wouter";
import { lessons } from "@/data/lessons";
import { isLessonFree } from "@/data/access";
import DifficultyBadge from "@/components/DifficultyBadge";
import TradingVisual from "@/components/TradingVisual";
import { useAuth } from "@/context/AuthContext";
import { STRIPE_LINKS } from "@/lib/stripeLinks";

const LESSON_VISUALS: Record<string, { type: string; caption: string }[]> = {
  "basic-chart-analysis": [
    { type: "candlestick-basics", caption: "Anatomy of a candlestick — the body shows open vs. close, wicks show the session extremes." },
    { type: "trend-structure", caption: "An uptrend creates higher highs (HH) and higher lows (HL) — the fundamental structure of any bullish market." },
  ],
  "support-and-resistance": [
    { type: "support-resistance", caption: "Price bounces off support and rejects resistance — these levels are the backbone of technical analysis." },
  ],
  "moving-averages": [
    { type: "moving-average", caption: "The moving average smooths out noisy price data, making the underlying trend far easier to see." },
    { type: "golden-cross", caption: "A Golden Cross: the 50 MA crosses above the 200 MA — one of the most watched bullish trend signals." },
  ],
  "market-structure": [
    { type: "trend-structure", caption: "Market structure in an uptrend — a series of higher highs and higher lows." },
    { type: "market-structure-break", caption: "A structure break: when an uptrend fails to make a new high and breaks the last swing low — early reversal warning." },
  ],
  "risk-management": [
    { type: "risk-reward", caption: "A 1:2 risk-to-reward trade — risking $1 to target $2. You only need to win 34% of the time to be profitable." },
  ],
  "rsi-indicator": [
    { type: "rsi-chart", caption: "RSI oscillating between 0–100. Above 70 = overbought, below 30 = oversold." },
    { type: "rsi-divergence", caption: "Bearish RSI divergence: price makes a higher high but RSI makes a lower high — momentum is fading." },
  ],
  "macd": [
    { type: "macd-chart", caption: "MACD line, signal line, and histogram. When MACD crosses above the signal line, momentum is turning bullish." },
  ],
  "bollinger-bands": [
    { type: "bollinger-bands", caption: "Bollinger Bands: upper and lower bands expand in volatile markets and contract in quiet ones." },
    { type: "bollinger-squeeze", caption: "The Bollinger Squeeze: bands narrow to their tightest — compressed volatility signals a big move is coming." },
  ],
  "fibonacci-retracement": [
    { type: "fibonacci-levels", caption: "Fibonacci retracement levels: 23.6%, 38.2%, 50%, 61.8% (golden ratio), and 78.6% plotted on a price move." },
  ],
  "volume-analysis": [
    { type: "volume-trend", caption: "Healthy uptrend: high volume on up-days (dark bars), low volume on pullbacks (light bars)." },
  ],
  "price-action-trading": [
    { type: "pin-bar", caption: "A bullish pin bar at support: price rejected lower prices with a long wick, closing near the open — buyers in control." },
    { type: "inside-bar", caption: "An inside bar: compressed volatility at support signals a coiled setup. The breakout direction continues the trend." },
  ],
};

export default function LessonDetailPage() {
  const params = useParams<{ id: string }>();
  const [, navigate] = useLocation();
  const { user } = useAuth();
  const lesson = lessons.find((l) => l.id === params.id);

  if (!lesson) {
    return (
      <div className="text-center py-16">
        <p className="text-neutral-500 text-lg">Lesson not found.</p>
        <Link href="/start-here" className="mt-4 inline-block text-neutral-900 font-medium hover:underline">
          ← Beginner Path
        </Link>
      </div>
    );
  }

  const isFree = isLessonFree(lesson.id);
  const isAccessible = isFree || user?.isPremium;

  if (!isAccessible) {
    return (
      <div className="max-w-lg mx-auto text-center py-16">
        <div className="w-16 h-16 bg-neutral-900 rounded-full flex items-center justify-center mx-auto mb-5">
          <Lock className="w-8 h-8 text-white" />
        </div>
        <div className="inline-flex items-center gap-1 text-xs font-bold px-3 py-1 bg-neutral-900 text-white rounded-full mb-4">
          Premium Lesson
        </div>
        <h1 className="text-2xl font-bold text-neutral-900 mb-2">{lesson.title}</h1>
        <p className="text-neutral-500 text-sm mb-6">{lesson.description}</p>
        <div className="flex flex-col sm:flex-row gap-3 justify-center">
          {!user ? (
            <>
              <Link href="/login" className="inline-flex items-center justify-center gap-2 border border-neutral-200 text-neutral-700 font-semibold text-sm rounded-xl px-5 py-2.5 hover:bg-neutral-50 transition-colors">
                Log In
              </Link>
              <a href={STRIPE_LINKS.premium} className="inline-flex items-center justify-center gap-2 bg-neutral-900 text-white font-semibold text-sm rounded-xl px-5 py-2.5 hover:bg-neutral-700 transition-colors">
                Unlock Premium
              </a>
            </>
          ) : (
            <a href={STRIPE_LINKS.premium} className="inline-flex items-center justify-center gap-2 bg-neutral-900 text-white font-semibold text-sm rounded-xl px-6 py-3 hover:bg-neutral-700 transition-colors">
              Unlock Premium Access
            </a>
          )}
        </div>
        <p className="mt-5">
          <Link href="/start-here" className="text-xs text-neutral-400 hover:text-neutral-700 transition-colors">← Beginner Path</Link>
        </p>
      </div>
    );
  }

  const visuals = LESSON_VISUALS[lesson.id] || [];

  return (
    <div className="max-w-2xl mx-auto">
      <div className="mb-6">
        <Link href="/lessons" className="inline-flex items-center gap-1.5 text-sm text-neutral-400 hover:text-neutral-800 transition-colors mb-4">
          <ArrowLeft className="w-4 h-4" />
          All Lessons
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

      {/* First visual */}
      {visuals[0] && <TradingVisual type={visuals[0].type} caption={visuals[0].caption} />}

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

      {/* Second visual */}
      {visuals[1] && <TradingVisual type={visuals[1].type} caption={visuals[1].caption} />}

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
