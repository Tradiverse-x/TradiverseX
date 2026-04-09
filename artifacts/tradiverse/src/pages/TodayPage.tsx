import { useState, useEffect } from "react";
import { Link, useLocation } from "wouter";
import { Flame, TrendingUp, BookOpen, CalendarDays, ArrowRight, Zap, Target, CheckCircle2, Play, Sparkles } from "lucide-react";
import { useAuth } from "@/context/AuthContext";
import { useProgress } from "@/context/ProgressContext";
import { lessons } from "@/data/lessons";
import { cn } from "@/lib/utils";

const GOLD = "#D4A017";
const GOLD_LIGHT = "#F0C040";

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
  "Avoid overtrading — one good trade beats ten bad ones",
  "Always define your stop loss before entering",
  "Trade the plan, plan the trade",
  "Never chase a trade — there's always another setup",
  "Your mindset is your edge",
  "Risk only what you can afford to lose",
  "Consistency beats luck every time",
];

const TASKS = [
  "Log your trades from today's session",
  "Review yesterday's trades and note what worked",
  "Complete your next lesson and take the quiz",
  "Set your daily risk limit before the session opens",
  "Read a resource from the library",
  "Identify your top 3 setups for today",
  "Write down one thing you'll do differently today",
];

const dayIdx = Math.floor(Date.now() / 86400000);
const todayFocus = FOCUSES[dayIdx % FOCUSES.length];
const todayRule  = RULES[dayIdx % RULES.length];
const todayTask  = TASKS[dayIdx % TASKS.length];

// ─── Greeting ─────────────────────────────────────────────────────────────────
function greeting(name: string) {
  const h = new Date().getHours();
  const time = h < 12 ? "Good morning" : h < 17 ? "Good afternoon" : "Good evening";
  return `${time}, ${name.split(" ")[0]}`;
}

// ─── Streak helpers ───────────────────────────────────────────────────────────
interface StreakData { streak: number; lastDate: string; }

function getStreakKey(email: string) { return `tradiverse_streak_${email}`; }

function loadStreak(email: string): StreakData {
  try { return JSON.parse(localStorage.getItem(getStreakKey(email)) ?? "{}") as StreakData; }
  catch { return { streak: 0, lastDate: "" }; }
}

function updateStreak(email: string): number {
  const today = new Date().toISOString().split("T")[0];
  const prev = loadStreak(email);
  if (prev.lastDate === today) return prev.streak;
  const yesterday = new Date(Date.now() - 86400000).toISOString().split("T")[0];
  const newStreak = prev.lastDate === yesterday ? prev.streak + 1 : 1;
  localStorage.setItem(getStreakKey(email), JSON.stringify({ streak: newStreak, lastDate: today }));
  return newStreak;
}

// ─── Journal helpers ──────────────────────────────────────────────────────────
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
    return { weeklyPnl, winRate, totalTrades: trades.length };
  } catch { return { weeklyPnl: 0, winRate: 0, totalTrades: 0 }; }
}

// ─── Lesson path tabs ─────────────────────────────────────────────────────────
const PATH_LEVELS: Array<{ label: "Beginner" | "Intermediate" | "Advanced" }> = [
  { label: "Beginner" },
  { label: "Intermediate" },
  { label: "Advanced" },
];

// ─── Page ─────────────────────────────────────────────────────────────────────
export default function TodayPage() {
  const { user } = useAuth();
  const { completedLessons } = useProgress();
  const [, navigate] = useLocation();
  const [streak, setStreak] = useState(0);
  const [stats, setStats] = useState({ weeklyPnl: 0, winRate: 0, totalTrades: 0 });
  const [pathTab, setPathTab] = useState<"Beginner" | "Intermediate" | "Advanced">("Beginner");

  useEffect(() => {
    if (!user) return;
    setStreak(updateStreak(user.email));
    if (user.hasProTools) setStats(loadJournalStats(user.email));
  }, [user?.email]);

  // Next lesson to study
  const nextLesson = lessons.find(l => !completedLessons.includes(l.id)) ?? lessons[0];

  // Path tab lessons
  const levelLessons = lessons.filter(l => l.difficulty === pathTab);
  const levelCompleted = levelLessons.filter(l => completedLessons.includes(l.id)).length;
  const levelPct = levelLessons.length ? Math.round((levelCompleted / levelLessons.length) * 100) : 0;
  const nextInLevel = levelLessons.find(l => !completedLessons.includes(l.id));

  // Overall progress
  const overallPct = lessons.length ? Math.round((completedLessons.length / lessons.length) * 100) : 0;

  const handleStartToday = () => navigate(`/lessons/${nextLesson.id}`);

  return (
    <div>
      {/* Greeting */}
      <div className="mb-7">
        <p className="text-neutral-400 text-sm font-medium mb-1">
          {new Date().toLocaleDateString("en-US", { weekday: "long", month: "long", day: "numeric" })}
        </p>
        <h1 className="text-2xl sm:text-3xl font-extrabold text-neutral-900">
          {user ? greeting(user.name) : "Welcome to Tradiverse.X"}
        </h1>
        {user && completedLessons.length > 0 && (
          <p className="text-neutral-500 text-sm mt-1">{overallPct}% of your trading path complete. Keep going.</p>
        )}
      </div>

      {/* Main 2-col grid */}
      <div className="grid grid-cols-1 lg:grid-cols-5 gap-4 mb-4">

        {/* LEFT — Today's Plan */}
        <div className="lg:col-span-3 bg-white rounded-2xl border border-neutral-200 shadow-sm p-6">
          <div className="flex items-center gap-2 mb-5">
            <div className="w-6 h-6 rounded-lg flex items-center justify-center" style={{ background: "rgba(212,160,23,0.08)", border: `1px solid rgba(212,160,23,0.2)` }}>
              <Target className="w-3.5 h-3.5" style={{ color: GOLD }} />
            </div>
            <h2 className="text-sm font-bold text-neutral-800">Today's Plan</h2>
          </div>

          <div className="space-y-3 mb-6">
            {/* Today's Lesson */}
            <div className="flex items-start gap-3 p-3.5 rounded-xl bg-neutral-50 border border-neutral-100">
              <div className="w-8 h-8 rounded-lg bg-neutral-900 flex items-center justify-center flex-shrink-0 mt-0.5">
                <BookOpen className="w-4 h-4 text-white" />
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-[10px] font-bold text-neutral-400 uppercase tracking-widest mb-0.5">Today's Lesson</p>
                <p className="text-sm font-bold text-neutral-900 leading-tight">{nextLesson.title}</p>
                <p className="text-[11px] text-neutral-400 mt-0.5">{nextLesson.duration} · {nextLesson.difficulty}</p>
              </div>
              <span className={cn("text-[9px] font-bold px-2 py-0.5 rounded-full flex-shrink-0 mt-1",
                completedLessons.includes(nextLesson.id) ? "bg-neutral-100 text-neutral-500" : "bg-neutral-900 text-white"
              )}>
                {completedLessons.includes(nextLesson.id) ? "Done" : "Up next"}
              </span>
            </div>

            {/* Today's Focus */}
            <div className="flex items-start gap-3 p-3.5 rounded-xl bg-neutral-50 border border-neutral-100">
              <div className="w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0 mt-0.5" style={{ background: "rgba(212,160,23,0.08)" }}>
                <Zap className="w-4 h-4" style={{ color: GOLD }} />
              </div>
              <div className="flex-1">
                <p className="text-[10px] font-bold text-neutral-400 uppercase tracking-widest mb-0.5">Today's Focus</p>
                <p className="text-sm font-semibold text-neutral-800">{todayFocus}</p>
              </div>
            </div>

            {/* Today's Task */}
            <div className="flex items-start gap-3 p-3.5 rounded-xl bg-neutral-50 border border-neutral-100">
              <div className="w-8 h-8 rounded-lg bg-neutral-100 flex items-center justify-center flex-shrink-0 mt-0.5">
                <CheckCircle2 className="w-4 h-4 text-neutral-500" />
              </div>
              <div className="flex-1">
                <p className="text-[10px] font-bold text-neutral-400 uppercase tracking-widest mb-0.5">Today's Task</p>
                <p className="text-sm font-semibold text-neutral-800">{todayTask}</p>
              </div>
            </div>
          </div>

          <button
            onClick={handleStartToday}
            className="w-full flex items-center justify-center gap-2 font-bold text-sm rounded-xl py-3.5 transition-all"
            style={{ background: `linear-gradient(135deg, #111 0%, #333 100%)`, color: "white" }}
          >
            <Play className="w-4 h-4" />
            Start Today
          </button>
        </div>

        {/* RIGHT column */}
        <div className="lg:col-span-2 flex flex-col gap-4">
          {/* Progress card */}
          <div className="bg-white rounded-2xl border border-neutral-200 shadow-sm p-5">
            <div className="flex items-center gap-2 mb-4">
              <TrendingUp className="w-4 h-4 text-neutral-400" />
              <h2 className="text-sm font-bold text-neutral-800">Your Progress</h2>
            </div>
            <div className="space-y-3">
              {/* Streak */}
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Flame className="w-4 h-4" style={{ color: streak > 0 ? "#F97316" : "#aaa" }} />
                  <span className="text-xs font-semibold text-neutral-600">Day Streak</span>
                </div>
                <span className="text-lg font-extrabold text-neutral-900">{streak}</span>
              </div>
              {/* Weekly P&L */}
              {user?.hasProTools ? (
                <div className="flex items-center justify-between">
                  <span className="text-xs font-semibold text-neutral-600">Weekly P&L</span>
                  <span className={cn("text-lg font-extrabold", stats.weeklyPnl >= 0 ? "text-neutral-900" : "text-neutral-400")}>
                    {stats.weeklyPnl >= 0 ? "+" : ""}${stats.weeklyPnl.toFixed(2)}
                  </span>
                </div>
              ) : (
                <div className="flex items-center justify-between">
                  <span className="text-xs font-semibold text-neutral-500">Weekly P&L</span>
                  <Link href="/pro-tools" className="text-[10px] font-bold px-2 py-0.5 rounded-full" style={{ background: "rgba(212,160,23,0.08)", color: GOLD }}>
                    Pro Tools
                  </Link>
                </div>
              )}
              {/* Win rate */}
              {user?.hasProTools && stats.totalTrades > 0 ? (
                <div className="flex items-center justify-between">
                  <span className="text-xs font-semibold text-neutral-600">Win Rate</span>
                  <span className="text-lg font-extrabold text-neutral-900">{stats.winRate}%</span>
                </div>
              ) : null}
              {/* Lessons done */}
              <div className="pt-2 border-t border-neutral-100">
                <div className="flex items-center justify-between mb-1.5">
                  <span className="text-[10px] font-semibold text-neutral-400 uppercase tracking-wider">Lessons</span>
                  <span className="text-[10px] font-bold text-neutral-600">{completedLessons.length}/{lessons.length}</span>
                </div>
                <div className="h-1.5 bg-neutral-100 rounded-full overflow-hidden">
                  <div className="h-1.5 bg-neutral-900 rounded-full transition-all duration-500" style={{ width: `${overallPct}%` }} />
                </div>
              </div>
            </div>
          </div>

          {/* Today's Rule */}
          <div className="rounded-2xl p-4" style={{ background: "rgba(212,160,23,0.04)", border: `1px solid rgba(212,160,23,0.18)` }}>
            <p className="text-[10px] font-bold uppercase tracking-widest mb-1" style={{ color: GOLD }}>Today's Rule</p>
            <p className="text-sm font-semibold text-neutral-800 leading-snug">{todayRule}</p>
          </div>

          {/* Quick Actions */}
          <div className="bg-white rounded-2xl border border-neutral-200 shadow-sm p-4">
            <p className="text-[10px] font-bold uppercase tracking-widest text-neutral-400 mb-3">Quick Actions</p>
            <div className="space-y-1.5">
              <Link href="/journal" className="flex items-center justify-between px-3 py-2.5 rounded-xl bg-neutral-50 hover:bg-neutral-100 transition-colors group">
                <div className="flex items-center gap-2">
                  <CalendarDays className="w-3.5 h-3.5 text-neutral-400 group-hover:text-neutral-700" />
                  <span className="text-xs font-semibold text-neutral-700">Log Trades</span>
                </div>
                <ArrowRight className="w-3 h-3 text-neutral-300 group-hover:text-neutral-600" />
              </Link>
              <Link href="/calendar" className="flex items-center justify-between px-3 py-2.5 rounded-xl bg-neutral-50 hover:bg-neutral-100 transition-colors group">
                <div className="flex items-center gap-2">
                  <TrendingUp className="w-3.5 h-3.5 text-neutral-400 group-hover:text-neutral-700" />
                  <span className="text-xs font-semibold text-neutral-700">Review Yesterday</span>
                </div>
                <ArrowRight className="w-3 h-3 text-neutral-300 group-hover:text-neutral-600" />
              </Link>
              <button onClick={handleStartToday} className="flex items-center justify-between w-full px-3 py-2.5 rounded-xl bg-neutral-900 hover:bg-neutral-700 transition-colors group">
                <div className="flex items-center gap-2">
                  <Play className="w-3.5 h-3.5 text-neutral-300" />
                  <span className="text-xs font-semibold text-white">Continue Lesson</span>
                </div>
                <ArrowRight className="w-3 h-3 text-neutral-500" />
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Learning Path */}
      <div className="bg-white rounded-2xl border border-neutral-200 shadow-sm p-6">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h2 className="text-sm font-bold text-neutral-800">Your Trading Path</h2>
            <p className="text-[11px] text-neutral-400 mt-0.5">{overallPct}% complete overall</p>
          </div>
          {!user?.isPremium && (
            <Link href="/upgrade" className="inline-flex items-center gap-1.5 text-[10px] font-bold px-2.5 py-1.5 rounded-xl" style={{ background: "rgba(212,160,23,0.08)", color: GOLD }}>
              <Sparkles className="w-3 h-3" /> Unlock All
            </Link>
          )}
        </div>

        {/* Tabs */}
        <div className="flex gap-1 bg-neutral-100 rounded-xl p-1 mb-4 w-fit">
          {PATH_LEVELS.map(({ label }) => (
            <button key={label} onClick={() => setPathTab(label)} className={cn("text-xs font-semibold px-3 py-1.5 rounded-lg transition-all", pathTab === label ? "bg-white text-neutral-900 shadow-sm" : "text-neutral-500 hover:text-neutral-700")}>
              {label}
            </button>
          ))}
        </div>

        {/* Progress bar */}
        <div className="mb-4">
          <div className="flex items-center justify-between mb-1.5">
            <span className="text-xs font-semibold text-neutral-600">{pathTab}</span>
            <span className="text-xs font-bold text-neutral-500">{levelCompleted}/{levelLessons.length} complete · {levelPct}%</span>
          </div>
          <div className="h-2 bg-neutral-100 rounded-full overflow-hidden">
            <div className="h-2 bg-neutral-900 rounded-full transition-all duration-500" style={{ width: `${levelPct}%` }} />
          </div>
        </div>

        {/* Next step */}
        {nextInLevel && (
          <div className="flex items-center justify-between p-3.5 rounded-xl bg-neutral-50 border border-neutral-100">
            <div className="flex items-center gap-3 min-w-0">
              <div className="w-7 h-7 rounded-lg bg-neutral-900 flex items-center justify-center flex-shrink-0">
                <ArrowRight className="w-3.5 h-3.5 text-white" />
              </div>
              <div className="min-w-0">
                <p className="text-[10px] font-bold text-neutral-400 uppercase tracking-widest">Up Next</p>
                <p className="text-sm font-bold text-neutral-900 truncate">{nextInLevel.title}</p>
              </div>
            </div>
            <Link href={`/lessons/${nextInLevel.id}`} className="flex-shrink-0 ml-3 text-xs font-bold px-3 py-1.5 rounded-xl bg-neutral-900 text-white hover:bg-neutral-700 transition-colors">
              Start
            </Link>
          </div>
        )}

        {levelPct === 100 && (
          <div className="flex items-center gap-2 p-3.5 rounded-xl bg-neutral-900 text-white">
            <CheckCircle2 className="w-4 h-4 text-neutral-300" />
            <p className="text-sm font-semibold">{pathTab} complete! Move to the next level.</p>
          </div>
        )}

        {/* Lesson list */}
        <div className="mt-4 space-y-1">
          {levelLessons.map(lesson => {
            const done = completedLessons.includes(lesson.id);
            return (
              <Link key={lesson.id} href={`/lessons/${lesson.id}`} className="flex items-center gap-3 px-3 py-2.5 rounded-xl hover:bg-neutral-50 transition-colors group">
                <div className={cn("w-5 h-5 rounded-full border-2 flex items-center justify-center flex-shrink-0", done ? "bg-neutral-900 border-neutral-900" : "border-neutral-200")}>
                  {done && <CheckCircle2 className="w-3 h-3 text-white" />}
                </div>
                <span className={cn("text-sm flex-1 font-medium", done ? "text-neutral-400 line-through" : "text-neutral-700 group-hover:text-neutral-900")}>{lesson.title}</span>
                <span className="text-[10px] text-neutral-300 flex-shrink-0">{lesson.duration}</span>
              </Link>
            );
          })}
        </div>
      </div>
    </div>
  );
}
