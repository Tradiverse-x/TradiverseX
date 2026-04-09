import { useState, useEffect } from "react";
import { Link, useLocation } from "wouter";
import {
  Flame, TrendingUp, BookOpen, CalendarDays, Target,
  Play, ChevronRight, Monitor, Check
} from "lucide-react";
import { useAuth } from "@/context/AuthContext";
import { useProgress } from "@/context/ProgressContext";
import { lessons } from "@/data/lessons";
import { startHerePath } from "@/data/startHerePath";
import { cn } from "@/lib/utils";

// Flat ordered lesson list matching the Beginner Path sequence
const pathLessonIds = startHerePath.flatMap(s => s.lessonIds);
const pathLessons = pathLessonIds
  .map(id => lessons.find(l => l.id === id))
  .filter(Boolean) as typeof lessons;

const GOLD   = "#C4912A";
const GOLD_BG = "rgba(196,145,42,0.10)";

// ─── Daily rotating content ───────────────────────────────────────────────────
const FOCUSES = [
  "Patience and risk management",
  "Stick to your plan, trust your setups",
  "Quality over quantity — fewer, better trades",
  "Control your risk first, profits follow",
  "Let winners run, cut losers quickly",
  "Protect your capital above all else",
  "Emotion is your biggest enemy today",
];
const RULES = [
  "Avoid overtrading",
  "Always define your stop loss before entering",
  "Trade the plan, plan the trade",
  "Never chase a trade — there's always another setup",
  "Your mindset is your edge",
  "Risk only what you can afford to lose",
  "Consistency beats luck every time",
];
const dayIdx = Math.floor(Date.now() / 86400000);
const defaultFocus = FOCUSES[dayIdx % FOCUSES.length];
const todayRule = RULES[dayIdx % RULES.length];

const FOCUS_KEY = "tradiverse_focus";

function greetEmoji() {
  const h = new Date().getHours();
  return h < 12 ? "🌤️" : h < 17 ? "☀️" : "🌙";
}
function greetWord(name?: string) {
  const h = new Date().getHours();
  const t = h < 12 ? "Good morning" : h < 17 ? "Good afternoon" : "Good evening";
  return name ? `${t}, ${name.split(" ")[0]}` : "Welcome back";
}

interface StreakData { streak: number; lastDate: string; }
function loadStreak(email: string): StreakData {
  try { return JSON.parse(localStorage.getItem(`tradiverse_streak_${email}`) ?? "{}") as StreakData; }
  catch { return { streak: 0, lastDate: "" }; }
}
function updateStreak(email: string): number {
  const today = new Date().toISOString().split("T")[0];
  const prev = loadStreak(email);
  if (prev.lastDate === today) return prev.streak;
  const yesterday = new Date(Date.now() - 86400000).toISOString().split("T")[0];
  const newStreak = prev.lastDate === yesterday ? prev.streak + 1 : 1;
  localStorage.setItem(`tradiverse_streak_${email}`, JSON.stringify({ streak: newStreak, lastDate: today }));
  return newStreak;
}
function loadJournalStats(email: string) {
  try {
    const trades = JSON.parse(localStorage.getItem(`tradiverse_journal_${email}`) ?? "[]") as Array<{ date: string; pnl: number }>;
    const now = new Date();
    const weekStart = new Date(now);
    weekStart.setDate(now.getDate() - now.getDay());
    const ws = weekStart.toISOString().split("T")[0];
    const weekly = trades.filter(t => t.date >= ws);
    const weeklyPnl = weekly.reduce((s, t) => s + t.pnl, 0);
    const wins = trades.filter(t => t.pnl > 0).length;
    const winRate = trades.length ? Math.round((wins / trades.length) * 100) : 0;
    const lastLesson = null as string | null;
    return { weeklyPnl, winRate, totalTrades: trades.length, lastLesson };
  } catch { return { weeklyPnl: 0, winRate: 0, totalTrades: 0, lastLesson: null }; }
}

// Simple sparkline
function Sparkline({ color = GOLD, up = true }: { color?: string; up?: boolean }) {
  const pts = up
    ? "0,18 8,14 16,10 24,12 32,6 40,8 48,4"
    : "0,6 8,10 16,8 24,14 32,12 40,16 48,18";
  return (
    <svg width="48" height="22" viewBox="0 0 48 22" fill="none" className="opacity-70">
      <polyline points={pts} stroke={color} strokeWidth="1.5" fill="none" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

const PATH_LEVELS = ["Beginner", "Intermediate", "Advanced"] as const;
type Level = typeof PATH_LEVELS[number];

const VISITED_KEY = "tradiverse_visited";

export default function TodayPage() {
  const { user } = useAuth();
  const { completedLessons } = useProgress();
  const [, navigate] = useLocation();
  const [streak, setStreak] = useState(0);
  const [stats, setStats] = useState({ weeklyPnl: 0, winRate: 0, totalTrades: 0, lastLesson: null as string | null });
  const [selectedFocus, setSelectedFocus] = useState<string>(
    () => localStorage.getItem(FOCUS_KEY) ?? defaultFocus
  );
  const [focusOpen, setFocusOpen] = useState(false);

  // First-time user: send to Beginner Path, then mark as visited
  useEffect(() => {
    if (!localStorage.getItem(VISITED_KEY)) {
      localStorage.setItem(VISITED_KEY, "1");
      navigate("/start-here");
      return;
    }
  }, []);

  useEffect(() => {
    if (!user) return;
    setStreak(updateStreak(user.email));
    if (user.hasProTools) setStats(loadJournalStats(user.email));
  }, [user?.email]);

  function pickFocus(f: string) {
    setSelectedFocus(f);
    localStorage.setItem(FOCUS_KEY, f);
    setFocusOpen(false);
  }

  // Follow Beginner Path order, not raw lessons array order
  const nextLesson = pathLessons.find(l => !completedLessons.includes(l.id)) ?? pathLessons[0];
  const overallPct = lessons.length ? Math.round((completedLessons.length / lessons.length) * 100) : 0;

  // Auto-detect current level
  const beginnerLessons = lessons.filter(l => l.difficulty === "Beginner");
  const intermediateLessons = lessons.filter(l => l.difficulty === "Intermediate");
  const beginnerDone = beginnerLessons.every(l => completedLessons.includes(l.id));
  const intermediateDone = intermediateLessons.every(l => completedLessons.includes(l.id));
  const currentLevel: Level = !beginnerDone ? "Beginner" : !intermediateDone ? "Intermediate" : "Advanced";
  const levelLessons = lessons.filter(l => l.difficulty === currentLevel);
  const levelCompleted = levelLessons.filter(l => completedLessons.includes(l.id)).length;
  const levelPct = levelLessons.length ? Math.round((levelCompleted / levelLessons.length) * 100) : 0;
  const nextInLevel = levelLessons.find(l => !completedLessons.includes(l.id)) ?? nextLesson;

  return (
    <div className="grid grid-cols-1 lg:grid-cols-[1fr_320px] gap-4 items-start">

      {/* ── LEFT COLUMN ─────────────────────────────────────────────── */}
      <div className="flex flex-col gap-3">

        {/* Today's Plan card */}
        <div className="rounded-2xl border border-neutral-200" style={{ background: "#faf8f4" }}>
          {/* Greeting row */}
          <div className="px-5 pt-5 pb-3">
            <p className="text-base font-semibold text-neutral-800">
              {greetEmoji()} {greetWord(user?.name)}
            </p>
          </div>

          {/* Divider */}
          <div className="h-px bg-neutral-200 mx-5" />

          {/* Plan label */}
          <div className="px-5 pt-4 pb-2">
            <p className="text-sm font-bold text-neutral-700">Today's Plan</p>
          </div>

          {/* Lesson row */}
          <div className="mx-3 mb-1 rounded-xl bg-white border border-neutral-200 px-4 py-3 flex items-start gap-3">
            <div className="w-8 h-8 rounded-lg bg-neutral-100 flex items-center justify-center flex-shrink-0 mt-0.5">
              <BookOpen className="w-4 h-4 text-neutral-600" />
            </div>
            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-1.5 mb-0.5">
                <span className="text-[10px] font-bold text-neutral-400 uppercase tracking-wide">Today's Lesson</span>
                <span className="text-[10px] text-neutral-300">·</span>
                <span className="text-[10px] text-neutral-400">{nextLesson.duration}</span>
              </div>
              <p className="text-[13px] font-bold text-neutral-900 leading-tight truncate">{nextLesson.title}</p>
            </div>
          </div>

          {/* Focus row — interactive dropdown */}
          <div className="mx-3 mb-3 relative">
            <button
              onClick={() => setFocusOpen(o => !o)}
              className="w-full flex items-center gap-3 px-4 py-2.5 rounded-xl hover:bg-white/60 transition-colors text-left"
            >
              <Target className="w-4 h-4 text-neutral-400 flex-shrink-0" />
              <div className="flex-1 min-w-0">
                <p className="text-[10px] font-bold text-neutral-400 uppercase tracking-wide mb-0.5">Today's Focus</p>
                <p className="text-[13px] font-semibold text-neutral-800 truncate">{selectedFocus}</p>
              </div>
              <ChevronRight className={cn("w-4 h-4 text-neutral-300 flex-shrink-0 transition-transform", focusOpen && "rotate-90")} />
            </button>

            {focusOpen && (
              <div className="absolute left-0 right-0 top-full mt-1 z-30 bg-white rounded-2xl border border-neutral-200 shadow-lg overflow-y-auto" style={{ maxHeight: 220 }}>
                {FOCUSES.map(f => (
                  <button
                    key={f}
                    onClick={() => pickFocus(f)}
                    className="w-full flex items-center gap-3 px-4 py-3 text-left hover:bg-neutral-50 transition-colors border-b border-neutral-100 last:border-0"
                  >
                    <span className="flex-1 text-[13px] font-medium text-neutral-800">{f}</span>
                    {selectedFocus === f && <Check className="w-3.5 h-3.5 flex-shrink-0" style={{ color: GOLD }} />}
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Start button */}
          <div className="px-5 pb-4">
            <button
              onClick={() => navigate(`/lessons/${nextLesson.id}`)}
              className="flex items-center justify-center gap-2 text-sm font-bold rounded-xl px-6 py-2.5 transition-all mx-auto"
              style={{
                background: `linear-gradient(135deg, ${GOLD} 0%, #E8B44A 100%)`,
                color: "#1a0f00",
                boxShadow: `0 2px 12px rgba(196,145,42,0.25)`,
              }}
            >
              Start Today <ChevronRight className="w-4 h-4" />
            </button>
          </div>

          {/* Continue Your Path link */}
          <div className="border-t border-neutral-200 mx-0">
            <Link href="/start-here" className="flex items-center justify-between px-5 py-3 hover:bg-white/50 transition-colors">
              <div className="flex items-center gap-2">
                <Play className="w-3.5 h-3.5 text-neutral-400" />
                <span className="text-[13px] font-semibold text-neutral-700">{currentLevel} Path</span>
                <span className="text-[11px] text-neutral-400">· {levelPct}% complete</span>
              </div>
              <ChevronRight className="w-4 h-4 text-neutral-300" />
            </Link>
          </div>
        </div>

        {/* Quick Actions card */}
        <div className="rounded-2xl border border-neutral-200 bg-white px-5 py-4">
          <div className="flex items-center justify-between mb-3">
            <p className="text-sm font-bold text-neutral-700">Quick Actions</p>
            <div className="flex gap-1">
              {[0,1,2].map(i => <div key={i} className="w-1 h-1 rounded-full bg-neutral-300" />)}
            </div>
          </div>
          <div className="flex gap-2">
            <Link href="/journal" className="flex-1 flex flex-col items-center gap-1.5 border border-neutral-200 rounded-xl py-3 hover:bg-neutral-50 transition-colors">
              <CalendarDays className="w-4 h-4 text-neutral-500" />
              <div className="flex items-center gap-1">
                <span className="text-[11px] font-semibold text-neutral-700">Log Trades</span>
                <ChevronRight className="w-3 h-3 text-neutral-400" />
              </div>
            </Link>
            <Link href="/calendar" className="flex-1 flex flex-col items-center gap-1.5 border border-neutral-200 rounded-xl py-3 hover:bg-neutral-50 transition-colors">
              <TrendingUp className="w-4 h-4 text-neutral-500" />
              <span className="text-[11px] font-semibold text-neutral-700">Review Yesterday</span>
            </Link>
            <button onClick={() => navigate(`/lessons/${nextLesson.id}`)} className="flex-1 flex flex-col items-center gap-1.5 border border-neutral-200 rounded-xl py-3 hover:bg-neutral-50 transition-colors">
              <Monitor className="w-4 h-4 text-neutral-500" />
              <span className="text-[11px] font-semibold text-neutral-700">Continue Lesson</span>
            </button>
          </div>
        </div>
      </div>

      {/* ── RIGHT COLUMN ────────────────────────────────────────────── */}
      <div className="flex flex-col gap-3">

        {/* Your Progress */}
        <div className="rounded-2xl border border-neutral-200 bg-white px-5 py-4">
          <div className="flex items-center gap-1.5 mb-3">
            <p className="text-sm font-bold text-neutral-800">Your Progress</p>
            <div className="w-4 h-4 rounded-full bg-neutral-100 flex items-center justify-center cursor-default">
              <span className="text-[9px] text-neutral-400">i</span>
            </div>
          </div>

          {/* Streak */}
          <div className="flex items-center gap-2 mb-3">
            <span className="text-lg">🔥</span>
            <span className="text-[13px] font-bold text-neutral-800">{streak} Days</span>
          </div>

          {/* P&L + Win Rate side by side */}
          <div className="flex gap-3 mb-3">
            <div className="flex-1">
              {user?.hasProTools && stats.totalTrades > 0 ? (
                <>
                  <div className="flex items-start justify-between">
                    <p className="text-xl font-extrabold text-neutral-900 leading-none">
                      {stats.weeklyPnl >= 0 ? "+" : ""}${Math.abs(stats.weeklyPnl).toLocaleString(undefined, { minimumFractionDigits: 0, maximumFractionDigits: 0 })}
                    </p>
                    <Sparkline up={stats.weeklyPnl >= 0} color={stats.weeklyPnl >= 0 ? GOLD : "#999"} />
                  </div>
                  <p className="text-[10px] text-neutral-400 flex items-center gap-1 mt-1">
                    Last week's P&L <span className="text-green-500">▲</span>
                  </p>
                </>
              ) : (
                <>
                  <div className="flex items-start justify-between">
                    <p className="text-xl font-extrabold text-neutral-900 leading-none">$1,830</p>
                    <Sparkline up color={GOLD} />
                  </div>
                  <p className="text-[10px] text-neutral-400 mt-1">Last week's P&L</p>
                </>
              )}
            </div>
            <div className="flex-1">
              {user?.hasProTools && stats.totalTrades > 0 ? (
                <>
                  <div className="flex items-start justify-between">
                    <p className="text-xl font-extrabold text-neutral-900 leading-none">{stats.winRate}%</p>
                    <Sparkline up={stats.winRate >= 50} color="#888" />
                  </div>
                  <p className="text-[10px] text-neutral-400 mt-1">Win rate</p>
                </>
              ) : (
                <>
                  <div className="flex items-start justify-between">
                    <p className="text-xl font-extrabold text-neutral-900 leading-none">67%</p>
                    <Sparkline up={false} color="#aaa" />
                  </div>
                  <p className="text-[10px] text-neutral-400 mt-1">Win rate</p>
                </>
              )}
            </div>
          </div>

          {/* Last lesson */}
          {completedLessons.length > 0 && (
            <p className="text-[11px] text-neutral-400">
              Last lesson: <span className="font-semibold text-neutral-600">{lessons.find(l => completedLessons.includes(l.id))?.title ?? "—"}</span>
            </p>
          )}
        </div>

        {/* Today's Rule */}
        <div className="rounded-2xl border px-4 py-3.5" style={{ background: "rgba(196,145,42,0.06)", borderColor: "rgba(196,145,42,0.2)" }}>
          <div className="flex items-center gap-2">
            <span className="text-base">💡</span>
            <p className="text-[13px] font-semibold text-neutral-800">
              <span className="text-neutral-500 font-medium">Today's Rule: </span>{todayRule}
            </p>
          </div>
        </div>

        {/* Quick Actions (right) */}
        <div className="rounded-2xl border border-neutral-200 bg-white px-5 py-4">
          <p className="text-sm font-bold text-neutral-800 mb-3">Quick Actions</p>
          <div className="flex gap-2">
            <Link href="/journal" className="flex-1 flex flex-col items-center gap-1.5 border border-neutral-200 rounded-xl py-3 hover:bg-neutral-50 transition-colors">
              <CalendarDays className="w-4 h-4 text-neutral-500" />
              <span className="text-[10px] font-semibold text-neutral-600 text-center">Log<br/>Trades</span>
            </Link>
            <Link href="/calendar" className="flex-1 flex flex-col items-center gap-1.5 border border-neutral-200 rounded-xl py-3 hover:bg-neutral-50 transition-colors">
              <TrendingUp className="w-4 h-4 text-neutral-500" />
              <span className="text-[10px] font-semibold text-neutral-600 text-center">Review<br/>Yesterday</span>
            </Link>
            <button onClick={() => navigate(`/lessons/${nextLesson.id}`)} className="flex-1 flex flex-col items-center gap-1.5 border border-neutral-200 rounded-xl py-3 hover:bg-neutral-50 transition-colors">
              <Monitor className="w-4 h-4 text-neutral-500" />
              <span className="text-[10px] font-semibold text-neutral-600 text-center">Continue<br/>Lesson</span>
            </button>
          </div>
        </div>

        {/* Continue Your Path */}
        <div className="rounded-2xl border border-neutral-200 bg-white px-5 py-4">
          <p className="text-sm font-bold text-neutral-800 mb-3">Continue Your Path</p>

          {/* Level badge + progress */}
          <div className="flex items-center justify-between mb-2">
            <span
              className="text-[10px] font-bold px-2 py-1 rounded-full"
              style={{ background: GOLD_BG, color: GOLD }}
            >
              {currentLevel} Level
            </span>
            <span className="text-[11px] font-semibold text-neutral-500">{levelCompleted}/{levelLessons.length} complete</span>
          </div>

          <div className="h-2 rounded-full overflow-hidden mb-3" style={{ background: "#ede8e0" }}>
            <div className="h-2 rounded-full transition-all duration-500" style={{ width: `${levelPct}%`, background: GOLD }} />
          </div>

          <p className="text-2xl font-extrabold text-neutral-900 leading-none mb-0.5">{levelPct}%</p>
          <p className="text-[11px] text-neutral-400 mb-3">Complete</p>

          {/* Next lesson */}
          <div className="rounded-xl border border-neutral-100 bg-neutral-50 px-3 py-2.5 mb-3">
            <p className="text-[10px] font-bold text-neutral-400 uppercase tracking-wide mb-0.5">Next</p>
            <p className="text-[13px] font-semibold text-neutral-800 leading-tight truncate">{nextInLevel.title}</p>
          </div>

          {/* Continue Learning button */}
          <Link
            href="/start-here"
            className="block w-full text-center text-[12px] font-bold rounded-xl py-2.5 transition-all"
            style={{ background: GOLD, color: "#fff", boxShadow: "0 2px 8px rgba(196,145,42,0.25)" }}
          >
            Continue Learning →
          </Link>

          {levelPct === 100 && (
            <p className="text-[11px] text-green-600 font-semibold text-center mt-2">{currentLevel} complete! 🎉</p>
          )}
        </div>
      </div>
    </div>
  );
}
