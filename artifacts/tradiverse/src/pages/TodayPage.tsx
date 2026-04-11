import { useState, useEffect, useRef, useCallback } from "react";
import { Link, useLocation } from "wouter";
import {
  Flame, TrendingUp, BookOpen, CalendarDays, Target,
  Play, ChevronRight, Monitor, Check, Lock, Zap, Search, X, RefreshCw
} from "lucide-react";
import { useAuth } from "@/context/AuthContext";
import { useProgress } from "@/context/ProgressContext";
import { useProToolsModal } from "@/context/ProToolsContext";
import { lessons } from "@/data/lessons";
import { startHerePath } from "@/data/startHerePath";
import { cn } from "@/lib/utils";
import TourModal, { shouldShowTour, markTourDone } from "@/components/TourModal";


// ─── Mini calendar data ────────────────────────────────────────────────────────
type CalDay = { pnl: number; trades: number };
type CalData = Record<string, CalDay>;


const CAL_MONTHS = ["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"];

// Sample calendar data shown when no journal entries exist yet
const _calNow = new Date();
const _calY = _calNow.getFullYear();
const _calM = String(_calNow.getMonth() + 1).padStart(2, "0");
const CAL_SAMPLE: CalData = {
  [`${_calY}-${_calM}-02`]: { pnl:  320, trades: 3 },
  [`${_calY}-${_calM}-03`]: { pnl: -150, trades: 2 },
  [`${_calY}-${_calM}-05`]: { pnl:  480, trades: 4 },
  [`${_calY}-${_calM}-07`]: { pnl:  210, trades: 2 },
  [`${_calY}-${_calM}-08`]: { pnl: -90,  trades: 1 },
  [`${_calY}-${_calM}-09`]: { pnl:  560, trades: 5 },
  [`${_calY}-${_calM}-10`]: { pnl:  130, trades: 2 },
};


// Flat ordered lesson list matching the Beginner Path sequence
const pathLessonIds = startHerePath.flatMap(s => s.lessonIds);
const pathLessons = pathLessonIds
  .map(id => lessons.find(l => l.id === id))
  .filter(Boolean) as typeof lessons;

const SILVER = "#7a7a85";

// ─── Market status helper (US Eastern time) ───────────────────────────────────
function getMarketStatus(): "open" | "closed" | "premarket" | "afterhours" {
  const etStr = new Date().toLocaleString("en-US", { timeZone: "America/New_York" });
  const et = new Date(etStr);
  const day = et.getDay(); // 0=Sun, 6=Sat
  const mins = et.getHours() * 60 + et.getMinutes();
  if (day === 0 || day === 6) return "closed";
  if (mins >= 570 && mins < 960) return "open";   // 9:30–16:00
  if (mins >= 960) return "afterhours";             // 16:00+
  return "premarket";
}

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
const today = new Date().toISOString().split("T")[0];
const MISSIONS_KEY = `tradiverse_missions_${today}`;

const DAILY_TASKS = [
  "Review your risk rules before trading",
  "Write down 3 trading goals for today",
  "Review yesterday's trades for patterns",
  "Set your max loss limit for today",
  "Check your trade plan against your rules",
  "Visualize a perfect trade execution",
  "Read one market insight before trading",
];
const dailyTask = DAILY_TASKS[dayIdx % DAILY_TASKS.length];

function getMotivationalMsg(streak: number, weekTrades: number, lessonsCompleted: number): string {
  if (lessonsCompleted === 0 && streak <= 1)
    return "You're on Day 1 of your trading journey. Let's build consistency.";
  if (weekTrades === 0)
    return "You haven't logged trades yet this week. Start tracking to improve.";
  if (streak >= 7)
    return `Day ${streak} — consistency is your biggest edge. Keep showing up.`;
  if (lessonsCompleted > 0)
    return `You've completed ${lessonsCompleted} lesson${lessonsCompleted > 1 ? "s" : ""}. Keep the momentum going.`;
  return "Today is another chance to sharpen your edge. Let's get to work.";
}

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

// Simple sparkline
function Sparkline({ color = SILVER, up = true }: { color?: string; up?: boolean }) {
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
  const { user, isLoading } = useAuth();
  const { completedLessons } = useProgress();
  const { openModal } = useProToolsModal();
  const [, navigate] = useLocation();
  const [streak, setStreak] = useState(0);
  const [showTour, setShowTour] = useState(false);
  const [calData, setCalData] = useState<CalData>({});
  const [stats, setStats] = useState({ weeklyPnl: 0, winRate: 0, totalTrades: 0, lastLesson: null as string | null });
  const [news, setNews] = useState<{ title: string; link: string }[]>([]);

  useEffect(() => {
    fetch("/api/market-news")
      .then(r => r.json())
      .then(d => { if (d.items?.length) setNews(d.items); })
      .catch(() => {});
  }, []);

  // ── Live Prices ──────────────────────────────────────────────────────────────
  interface PriceQuote {
    symbol: string;
    name: string;
    price: number;
    change: number;
    changePercent: number;
    marketState: string;
    asOf: number;
  }
  const DEFAULT_TICKERS = ["SPY", "^DJI", "QQQ", "^IXIC"];
  const [watchlist, setWatchlist] = useState<string[]>(DEFAULT_TICKERS);
  const [quotes, setQuotes] = useState<PriceQuote[]>([]);
  const [pricesLoading, setPricesLoading] = useState(true);
  const [lastFetchedAt, setLastFetchedAt] = useState<Date | null>(null);
  const [searchQuery, setSearchQuery] = useState("");
  const searchInputRef = useRef<HTMLInputElement>(null);

  const fetchPrices = useCallback((tickers: string[]) => {
    setPricesLoading(true);
    const bust = Date.now();
    fetch(`/api/prices?symbols=${tickers.join(",")}&_t=${bust}`, { cache: "no-store" })
      .then(r => r.json())
      .then(d => {
        if (d.quotes) setQuotes(d.quotes);
        setLastFetchedAt(new Date());
      })
      .catch(() => {})
      .finally(() => setPricesLoading(false));
  }, []);

  useEffect(() => {
    fetchPrices(watchlist);
    const status = getMarketStatus();
    if (status !== "open") return; // no auto-refresh outside market hours
    const interval = setInterval(() => {
      if (getMarketStatus() === "open") fetchPrices(watchlist);
    }, 30000);
    return () => clearInterval(interval);
  }, [watchlist, fetchPrices]);

  function handleTickerSearch(e: React.FormEvent) {
    e.preventDefault();
    const sym = searchQuery.trim().toUpperCase();
    if (!sym) return;
    if (!watchlist.includes(sym)) {
      const next = [...watchlist, sym];
      setWatchlist(next);
    }
    setSearchQuery("");
  }

  function removeTicker(sym: string) {
    setWatchlist(w => w.filter(s => s !== sym));
    setQuotes(q => q.filter(quote => quote.symbol !== sym));
  }
  const [selectedFocus, setSelectedFocus] = useState<string>(
    () => localStorage.getItem(FOCUS_KEY) ?? defaultFocus
  );
  const [focusOpen, setFocusOpen] = useState(false);
  const EOD_KEY = `tradiverse_eod_${today}`;
  const [missions, setMissionsState] = useState<{ learn: boolean; focus: boolean; task: boolean; journal: boolean }>(() => {
    try { return JSON.parse(localStorage.getItem(MISSIONS_KEY) ?? "{}") as { learn: boolean; focus: boolean; task: boolean; journal: boolean }; }
    catch { return { learn: false, focus: false, task: false, journal: false }; }
  });
  const [eodOpen, setEodOpen] = useState(false);
  const [eodText, setEodText] = useState(() => localStorage.getItem(EOD_KEY) ?? "");

  function setMission(key: "learn" | "focus" | "task" | "journal") {
    const next = { ...missions, [key]: true };
    setMissionsState(next);
    localStorage.setItem(MISSIONS_KEY, JSON.stringify(next));
  }

  function saveEod() {
    if (!eodText.trim()) return;
    localStorage.setItem(EOD_KEY, eodText.trim());
    setMission("journal");
    setEodOpen(false);
  }

  // Show the app tour once on desktop only — wait for auth to load first
  useEffect(() => {
    if (isLoading) return; // wait until we know who the user is
    localStorage.setItem(VISITED_KEY, "1");
    // Real user who already completed the tour on any device — sync locally and skip
    if (user?.tourDone && user.email !== "demo@tradiverse.x") {
      markTourDone();
      return;
    }
    const t = setTimeout(() => {
      if (shouldShowTour() && window.innerWidth >= 768) setShowTour(true);
    }, 400);
    return () => clearTimeout(t);
  }, [isLoading]); // eslint-disable-line react-hooks/exhaustive-deps

  useEffect(() => {
    if (!user) return;
    setStreak(updateStreak(user.email));
    if (user.isPremium && user.email !== "demo@tradiverse.x") {
      fetch(`/api/trades/${encodeURIComponent(user.email)}`)
        .then(r => r.ok ? r.json() : [])
        .then((trades: Array<{ date: string; pnl: number }>) => {
          const d: CalData = {};
          trades.forEach(t => {
            if (!d[t.date]) d[t.date] = { pnl: 0, trades: 0 };
            d[t.date].pnl += t.pnl;
            d[t.date].trades++;
          });
          setCalData(d);
          const now = new Date();
          const weekStart = new Date(now);
          weekStart.setDate(now.getDate() - now.getDay());
          const ws = weekStart.toISOString().split("T")[0];
          const weekly = trades.filter(t => t.date >= ws);
          const weeklyPnl = weekly.reduce((s, t) => s + t.pnl, 0);
          const wins = trades.filter(t => t.pnl > 0).length;
          const winRate = trades.length ? Math.round((wins / trades.length) * 100) : 0;
          setStats({ weeklyPnl, winRate, totalTrades: trades.length, lastLesson: null });
        })
        .catch(() => {});
    } else if (user.isPremium && user.email === "demo@tradiverse.x") {
      setCalData({});
      setStats({ weeklyPnl: 0, winRate: 0, totalTrades: 0, lastLesson: null });
    }
  }, [user?.email]);

  function pickFocus(f: string) {
    setSelectedFocus(f);
    localStorage.setItem(FOCUS_KEY, f);
    setFocusOpen(false);
    setMission("focus");
  }

  // Follow Beginner Path order, not raw lessons array order
  const nextLesson = pathLessons.find(l => !completedLessons.includes(l.id)) ?? pathLessons[0];
  const learnDone = completedLessons.includes(nextLesson?.id ?? "");
  const missionsDone = [learnDone, missions.focus, missions.journal].filter(Boolean).length;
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
    <>
    {/* ── Market News Ticker ───────────────────────────────────────── */}
    {news.length > 0 && (
      <div className="w-full overflow-hidden rounded-xl mb-3 border border-neutral-200" style={{ background: "#111", position: "relative" }}>
        <style>{`
          @keyframes tradiverseTicker {
            from { transform: translateX(0); }
            to { transform: translateX(-50%); }
          }
          .tv-ticker { animation: tradiverseTicker 80s linear infinite; }
          .tv-ticker:hover { animation-play-state: paused; }
        `}</style>
        <div className="flex items-center">
          <div className="flex-shrink-0 px-3 py-2 text-[10px] font-bold tracking-widest uppercase border-r border-neutral-700" style={{ color: "#C4912A", background: "#0a0a0a", whiteSpace: "nowrap" }}>
            MARKET NEWS
          </div>
          <div className="overflow-hidden flex-1">
            <div className="flex whitespace-nowrap tv-ticker">
              {[...news, ...news].map((item, i) => (
                <a
                  key={i}
                  href={item.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-2 text-[11px] text-neutral-300 hover:text-white transition-colors"
                >
                  <span style={{ color: "#C4912A", fontSize: "7px" }}>◆</span>
                  {item.title}
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>
    )}

    {/* ── Recent Prices Panel ────────────────────────────────────────── */}
    <div className="w-full rounded-2xl border border-neutral-200 bg-white mb-3" style={{ overflow: "hidden", maxWidth: "100%" }}>
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between px-4 sm:px-5 py-2.5 border-b border-neutral-100 gap-2">
        {/* Left: title + timestamp + market status */}
        <div className="flex items-center gap-2 min-w-0 flex-wrap">
          <TrendingUp className="w-3.5 h-3.5 text-neutral-500 flex-shrink-0" />
          <span className="text-[13px] font-bold text-neutral-800">Recent Prices</span>
          {(() => {
            const ms = getMarketStatus();
            if (ms === "open") return (
              <span className="text-[9px] font-bold px-1.5 py-0.5 rounded-full bg-amber-50 text-amber-600 border border-amber-200">
                Delayed
              </span>
            );
            return (
              <span className="text-[9px] font-bold px-1.5 py-0.5 rounded-full bg-neutral-100 text-neutral-500 border border-neutral-200">
                {ms === "premarket" ? "Pre-Market" : "Market Closed"}
              </span>
            );
          })()}
          {lastFetchedAt && (
            <span className="text-[9px] text-neutral-400">
              as of {lastFetchedAt.toLocaleTimeString("en-US", { hour: "2-digit", minute: "2-digit", second: "2-digit" })}
            </span>
          )}
        </div>
        {/* Right: refresh + search */}
        <div className="flex items-center gap-2 flex-shrink-0">
          <button
            type="button"
            onClick={() => { fetchPrices(watchlist); }}
            disabled={pricesLoading}
            className="flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-[10px] font-semibold text-neutral-500 hover:bg-neutral-100 hover:text-neutral-700 transition-colors disabled:opacity-40 flex-shrink-0"
            title="Refresh prices"
          >
            <RefreshCw className={cn("w-3 h-3", pricesLoading && "animate-spin")} />
            {pricesLoading ? "Loading…" : "Refresh"}
          </button>
          <form onSubmit={handleTickerSearch} className="flex items-center gap-1.5 flex-1 sm:flex-none">
            <div className="relative flex-1 sm:flex-none">
              <Search className="absolute left-2.5 top-1/2 -translate-y-1/2 w-3 h-3 text-neutral-400 pointer-events-none" />
              <input
                ref={searchInputRef}
                type="text"
                value={searchQuery}
                onChange={e => setSearchQuery(e.target.value.toUpperCase())}
                placeholder="Search ticker…"
                maxLength={10}
                className="pl-7 pr-3 py-1.5 text-[11px] font-semibold bg-neutral-50 border border-neutral-200 rounded-lg w-full sm:w-28 focus:outline-none focus:border-neutral-400 focus:bg-white transition-colors placeholder:text-neutral-400 placeholder:font-normal uppercase"
              />
            </div>
            <button
              type="submit"
              disabled={!searchQuery.trim()}
              className="text-[10px] font-bold px-2.5 py-1.5 rounded-lg bg-neutral-900 text-white disabled:opacity-30 hover:bg-neutral-700 transition-colors flex-shrink-0"
            >
              Add
            </button>
          </form>
        </div>
      </div>

      {/* Quotes row */}
      <div className="flex overflow-x-auto gap-0 divide-x divide-neutral-100">
        {pricesLoading && quotes.length === 0 ? (
          <div className="px-6 py-4 text-[11px] text-neutral-400">Loading prices…</div>
        ) : quotes.length === 0 ? (
          <div className="px-6 py-4 text-[11px] text-neutral-400">No data available</div>
        ) : (
          quotes.map(q => {
            const up = q.change >= 0;
            const displaySymbol = q.symbol.startsWith("^") ? q.symbol.slice(1) : q.symbol;
            const shortName = q.name.length > 22 ? q.name.slice(0, 22) + "…" : q.name;
            const isDefault = DEFAULT_TICKERS.includes(q.symbol);
            return (
              <div key={q.symbol} className="group relative flex flex-col flex-shrink-0 px-5 py-3.5 min-w-[110px] hover:bg-neutral-50 transition-colors">
                {/* Remove button for custom tickers */}
                {!isDefault && (
                  <button
                    onClick={() => removeTicker(q.symbol)}
                    className="absolute top-2 right-2 w-4 h-4 rounded-full bg-neutral-200 hidden group-hover:flex items-center justify-center"
                  >
                    <X className="w-2.5 h-2.5 text-neutral-600" />
                  </button>
                )}
                <span className="text-[11px] font-black text-neutral-900 leading-none mb-0.5">{displaySymbol}</span>
                <span className="text-[9px] text-neutral-400 leading-tight mb-2 truncate max-w-[90px]">{shortName}</span>
                <span className="text-[16px] font-extrabold text-neutral-900 leading-none mb-1">
                  {q.price < 100
                    ? `$${q.price.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`
                    : `$${q.price.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`}
                </span>
                <span className={cn("text-[11px] font-bold", up ? "text-emerald-600" : "text-red-500")}>
                  {up ? "▲" : "▼"} {Math.abs(q.changePercent).toFixed(2)}%
                </span>
                <span className={cn("text-[10px] font-medium mt-0.5", up ? "text-emerald-500" : "text-red-400")}>
                  {up ? "+" : ""}{q.change.toFixed(2)}
                </span>
              </div>
            );
          })
        )}
      </div>
    </div>

    <div className="grid grid-cols-1 lg:grid-cols-[3fr_minmax(0,290px)] gap-3 items-start" style={{ minWidth: 0 }}>

      {/* ── LEFT COLUMN ─────────────────────────────────────────────── */}
      <div className="flex flex-col gap-3 min-w-0 max-w-full overflow-hidden">

        {/* Today's Mission card */}
        <div
          data-tour="tour-mission"
          className="rounded-2xl border border-neutral-200 transition-all duration-200 hover:shadow-md hover:-translate-y-0.5"
          style={{ background: "#f9f9fb" }}
        >
          {/* Greeting + motivational row */}
          <div className="px-6 pt-6 pb-3">
            <p className="text-lg font-semibold text-neutral-800 mb-1">
              {greetEmoji()} {greetWord(user?.name)}
            </p>
            <p className="text-[13px] text-neutral-500 leading-snug">
              {getMotivationalMsg(user?.isPremium ? streak : 0, stats.totalTrades, completedLessons.length)}
            </p>
          </div>

          {/* Divider */}
          <div className="h-px bg-neutral-200 mx-6" />

          {/* Mission header */}
          <div className="px-6 pt-4 pb-2 flex items-center justify-between">
            <p className="text-base font-bold text-neutral-700">Today's Mission</p>
            <span className={cn(
              "text-[11px] font-bold px-2.5 py-1 rounded-full transition-colors",
              missionsDone === 3
                ? "text-green-700 bg-green-50 border border-green-200"
                : "text-neutral-500 bg-neutral-100"
            )}>
              {missionsDone === 3 ? "✓ Complete!" : `${missionsDone}/3 done`}
            </span>
          </div>

          {/* ── Checklist ── */}
          {/* 1. Learn */}
          <div
            className={cn(
              "mx-4 mb-1.5 rounded-xl border px-4 py-3.5 flex items-center gap-3 transition-colors",
              learnDone ? "bg-green-50 border-green-200" : "bg-white border-neutral-200"
            )}
          >
            <div className={cn(
              "w-5 h-5 rounded-full border-2 flex items-center justify-center flex-shrink-0 transition-all",
              learnDone ? "border-green-500 bg-green-500" : "border-neutral-300"
            )}>
              {learnDone && <Check className="w-3 h-3 text-white" />}
            </div>
            <div className="flex-1 min-w-0">
              <p className={cn("text-[10px] font-bold uppercase tracking-wide mb-0.5", learnDone ? "text-green-600" : "text-neutral-400")}>
                Learn · {nextLesson.duration}
              </p>
              <p className={cn("text-[13px] font-bold leading-tight truncate", learnDone ? "text-green-700" : "text-neutral-900")}>
                {nextLesson.title}
              </p>
            </div>
            <BookOpen className={cn("w-4 h-4 flex-shrink-0", learnDone ? "text-green-400" : "text-neutral-400")} />
          </div>

          {/* 2. Focus — interactive dropdown */}
          <div className="mx-4 mb-1.5 relative">
            <button
              onClick={() => setFocusOpen(o => !o)}
              className={cn(
                "w-full flex items-center gap-3 px-4 py-3.5 rounded-xl border text-left transition-colors",
                missions.focus ? "bg-green-50 border-green-200" : "bg-white border-neutral-200 hover:bg-neutral-50"
              )}
            >
              <div className={cn(
                "w-5 h-5 rounded-full border-2 flex items-center justify-center flex-shrink-0 transition-all",
                missions.focus ? "border-green-500 bg-green-500" : "border-neutral-300"
              )}>
                {missions.focus && <Check className="w-3 h-3 text-white" />}
              </div>
              <div className="flex-1 min-w-0">
                <p className={cn("text-[10px] font-bold uppercase tracking-wide mb-0.5", missions.focus ? "text-green-600" : "text-neutral-400")}>Focus</p>
                <p className={cn("text-[13px] font-semibold truncate", missions.focus ? "text-green-700 opacity-70" : "text-neutral-800")}>{selectedFocus}</p>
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
                    {selectedFocus === f && <Check className="w-3.5 h-3.5 flex-shrink-0" style={{ color: SILVER }} />}
                  </button>
                ))}
              </div>
            )}
          </div>


          {/* 3. End of Day Thoughts */}
          <div className="mx-4 mb-1.5 relative">
            <button
              onClick={() => !missions.journal && setEodOpen(o => !o)}
              className={cn(
                "w-full flex items-center gap-3 px-4 py-3.5 rounded-xl border text-left transition-colors",
                missions.journal ? "bg-green-50 border-green-200 cursor-default" : "bg-white border-neutral-200 hover:bg-neutral-50"
              )}
            >
              <div className={cn(
                "w-5 h-5 rounded-full border-2 flex items-center justify-center flex-shrink-0 transition-all",
                missions.journal ? "border-green-500 bg-green-500" : "border-neutral-300"
              )}>
                {missions.journal && <Check className="w-3 h-3 text-white" />}
              </div>
              <div className="flex-1 min-w-0">
                <p className={cn("text-[10px] font-bold uppercase tracking-wide mb-0.5", missions.journal ? "text-green-600" : "text-neutral-400")}>Daily Reflection</p>
                <p className={cn("text-[13px] font-semibold truncate", missions.journal ? "text-green-700 opacity-70" : "text-neutral-800")}>
                  {missions.journal ? "Reflection saved" : "Write your daily reflection"}
                </p>
              </div>
              {!missions.journal && <ChevronRight className={cn("w-4 h-4 text-neutral-300 flex-shrink-0 transition-transform", eodOpen && "rotate-90")} />}
            </button>
            {eodOpen && (
              <div className="mt-1 bg-white rounded-2xl border border-neutral-200 shadow-sm px-4 py-3">
                <p className="text-[11px] font-semibold text-neutral-500 mb-2">What happened today? How did you feel about your trading?</p>
                <textarea
                  autoFocus
                  value={eodText}
                  onChange={e => setEodText(e.target.value)}
                  placeholder="Today I noticed... I felt... Tomorrow I'll focus on..."
                  rows={3}
                  className="w-full text-[13px] text-neutral-800 border border-neutral-200 rounded-xl px-3 py-2.5 resize-none focus:outline-none focus:border-neutral-400 placeholder:text-neutral-300"
                />
                <div className="flex justify-end mt-2">
                  <button
                    onClick={saveEod}
                    disabled={!eodText.trim()}
                    className="text-[12px] font-bold px-4 py-1.5 rounded-lg text-white transition-opacity disabled:opacity-40"
                    style={{ background: "linear-gradient(135deg,#1a1a1a,#2d2d2d)" }}
                  >
                    Save
                  </button>
                </div>
              </div>
            )}
          </div>

          {/* Start Today button */}
          <div className="px-6 pb-6">
            <button
              onClick={() => { navigate(`/lessons/${nextLesson.id}`); }}
              className="group flex items-center justify-center gap-2 w-full text-[15px] font-bold rounded-xl px-6 py-3.5 transition-all duration-200"
              style={{
                background: "linear-gradient(135deg, #1a1a1a 0%, #2d2d2d 100%)",
                color: "#ffffff",
                boxShadow: "0 2px 12px rgba(0,0,0,0.18)",
              }}
              onMouseEnter={e => (e.currentTarget.style.boxShadow = "0 4px 20px rgba(0,0,0,0.32)")}
              onMouseLeave={e => (e.currentTarget.style.boxShadow = "0 2px 12px rgba(0,0,0,0.18)")}
            >
              {learnDone ? "Continue Lesson" : "Start Today"}
              <ChevronRight className="w-4 h-4 transition-transform duration-150 group-hover:translate-x-0.5" />
            </button>
          </div>

        </div>

        {/* Beginner Path card */}
        <div className="rounded-2xl border bg-white overflow-hidden" style={{ borderColor: "rgba(0,0,0,0.12)", boxShadow: "0 2px 16px rgba(0,0,0,0.06)" }}>
          <div className="px-6 pt-6 pb-6">
            {/* Header row */}
            <div className="flex items-center justify-between mb-3">
              <div className="flex items-center gap-2">
                <Play className="w-3.5 h-3.5" style={{ color: SILVER }} />
                <p className="text-base font-bold text-neutral-800">{currentLevel} Path</p>
              </div>
              <span className="text-xs font-bold px-2.5 py-1 rounded-full" style={{ background: "rgba(0,0,0,0.06)", color: "#4a4a52" }}>{levelPct}% complete</span>
            </div>
            {/* Progress bar */}
            <div className="h-2 w-full bg-neutral-100 rounded-full overflow-hidden mb-4">
              <div className="h-full rounded-full transition-all duration-500" style={{ width: `${levelPct || 2}%`, background: "linear-gradient(90deg, #2d2d2d, #6b6b78)" }} />
            </div>
            {/* Next lesson row */}
            <div className="flex items-center gap-3 bg-neutral-50 border border-neutral-100 rounded-xl px-3 py-3 mb-4">
              <div className="w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0" style={{ background: "rgba(0,0,0,0.06)" }}>
                <BookOpen className="w-4 h-4" style={{ color: SILVER }} />
              </div>
              <div className="min-w-0">
                <p className="text-[10px] font-bold text-neutral-400 uppercase tracking-wide mb-0.5">Next: {currentLevel} Path</p>
                <p className="text-[14px] font-bold text-neutral-900 truncate">{nextInLevel.title}</p>
              </div>
            </div>
            {/* CTA */}
            <Link
              href="/start-here"
              className="flex items-center justify-center gap-2 w-full text-[15px] font-bold rounded-xl py-4 transition-all"
              style={{ background: "linear-gradient(135deg, #1a1a1a 0%, #2d2d2d 100%)", color: "#ffffff", boxShadow: "0 4px 14px rgba(0,0,0,0.18)" }}
            >
              Continue Your Path <ChevronRight className="w-4 h-4" />
            </Link>
            {levelPct === 100 && (
              <p className="text-[11px] text-green-600 font-semibold text-center mt-2">{currentLevel} complete! 🎉</p>
            )}
          </div>
        </div>
      </div>

      {/* ── RIGHT COLUMN ────────────────────────────────────────────── */}
      <div className="flex flex-col gap-3 min-w-0 max-w-full overflow-hidden">

        {/* Your Progress */}
        <div data-tour="tour-streak" className="rounded-2xl border border-neutral-200 bg-white px-5 py-5">
          <div className="flex items-center gap-1.5 mb-3">
            <p className="text-[15px] font-bold text-neutral-800">Your Progress</p>
            <div className="w-4 h-4 rounded-full bg-neutral-100 flex items-center justify-center cursor-default">
              <span className="text-[9px] text-neutral-400">i</span>
            </div>
          </div>

          {/* Streak */}
          <div className="flex items-center gap-2 mb-3">
            <span className="text-lg">🔥</span>
            <span className="text-[13px] font-bold text-neutral-800">{user?.isPremium && completedLessons.length > 0 ? streak : 0} Days</span>
          </div>

          {/* P&L + Win Rate side by side */}
          <div className="flex gap-3 mb-3">
            <div className="flex-1">
              {user?.isPremium && stats.totalTrades > 0 ? (
                <>
                  <div className="flex items-start justify-between">
                    <p className="text-xl font-extrabold text-neutral-900 leading-none">
                      {stats.weeklyPnl >= 0 ? "+" : ""}${Math.abs(stats.weeklyPnl).toLocaleString(undefined, { minimumFractionDigits: 0, maximumFractionDigits: 0 })}
                    </p>
                    <Sparkline up={stats.weeklyPnl >= 0} color={stats.weeklyPnl >= 0 ? "#4a4a52" : "#999"} />
                  </div>
                  <p className="text-[10px] text-neutral-400 flex items-center gap-1 mt-1">
                    Last week's P&L <span className="text-green-500">▲</span>
                  </p>
                </>
              ) : (
                <>
                  <p className="text-xl font-extrabold text-neutral-400 leading-none">—</p>
                  <p className="text-[10px] text-neutral-400 mt-1">Log trades to track</p>
                </>
              )}
            </div>
            <div className="flex-1">
              {user?.isPremium && stats.totalTrades > 0 ? (
                <>
                  <div className="flex items-start justify-between">
                    <p className="text-xl font-extrabold text-neutral-900 leading-none">{stats.winRate}%</p>
                    <Sparkline up={stats.winRate >= 50} color="#888" />
                  </div>
                  <p className="text-[10px] text-neutral-400 mt-1">Win rate</p>
                </>
              ) : (
                <>
                  <p className="text-xl font-extrabold text-neutral-400 leading-none">—</p>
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
        <div className="rounded-2xl border px-5 py-4" style={{ background: "rgba(0,0,0,0.03)", borderColor: "rgba(0,0,0,0.1)" }}>
          <div className="flex items-center gap-2">
            <span className="text-base">💡</span>
            <p className="text-[13px] font-semibold text-neutral-800">
              <span className="text-neutral-500 font-medium">Today's Rule: </span>{todayRule}
            </p>
          </div>
        </div>

        {/* Quick Actions (right) */}
        <div data-tour="tour-quickactions" className="rounded-2xl border border-neutral-200 bg-white px-5 py-5">
          <p className="text-[15px] font-bold text-neutral-800 mb-3">Quick Actions</p>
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

        {/* Mini Trading Calendar — Today only */}
        {(() => {
          const now = new Date();
          const yr = now.getFullYear();
          const mo = now.getMonth();
          const day = now.getDate();
          const todayStr = now.toISOString().split("T")[0];
          const hasProTools = user?.hasProTools ?? false;
          const todayData = calData[todayStr];
          const dayNames = ["Sunday","Monday","Tuesday","Wednesday","Thursday","Friday","Saturday"];
          const dayName = dayNames[now.getDay()];

          return (
            <div className="rounded-2xl border border-neutral-200 bg-white overflow-hidden relative">
              {/* Header — links to full calendar */}
              <Link href="/calendar" className="block px-4 pt-4 pb-3 flex items-center justify-between hover:bg-neutral-50 transition-colors">
                <div>
                  <p className="text-[15px] font-bold text-neutral-800 leading-none">Trading Calendar</p>
                  <p className="text-[10px] text-neutral-400 mt-0.5">View full calendar →</p>
                </div>
                <div className="flex items-center gap-1.5 text-[9px] font-bold px-2 py-1 rounded-full" style={{ background: "rgba(0,0,0,0.06)", color: "#4a4a52" }}>
                  <Zap className="w-2.5 h-2.5" />
                  Pro Tools
                </div>
              </Link>

              {/* Today card */}
              <div className={cn("px-4 pb-4 relative", !hasProTools && "select-none")}>
                <div className={cn(
                  "rounded-xl p-4 flex items-center gap-4",
                  !hasProTools && "blur-[3px] pointer-events-none",
                  todayData
                    ? todayData.pnl >= 0 ? "bg-neutral-900" : "bg-red-50 border border-red-100"
                    : "bg-neutral-50 border border-neutral-100"
                )}>
                  {/* Date badge */}
                  <div className={cn(
                    "w-12 h-12 rounded-xl flex flex-col items-center justify-center flex-shrink-0",
                    todayData
                      ? todayData.pnl >= 0 ? "bg-white/10" : "bg-red-100"
                      : "bg-white border border-neutral-200"
                  )}>
                    <span className={cn("text-[9px] font-bold uppercase", todayData ? (todayData.pnl >= 0 ? "text-neutral-400" : "text-red-400") : "text-neutral-400")}>
                      {CAL_MONTHS[mo]}
                    </span>
                    <span className={cn("text-[20px] font-extrabold leading-none", todayData ? (todayData.pnl >= 0 ? "text-white" : "text-red-600") : "text-neutral-800")}>
                      {day}
                    </span>
                  </div>

                  {/* Info */}
                  <div className="flex-1 min-w-0">
                    <p className={cn("text-[11px] font-semibold mb-1", todayData ? (todayData.pnl >= 0 ? "text-neutral-400" : "text-red-400") : "text-neutral-400")}>
                      {dayName}
                    </p>
                    {todayData ? (
                      <>
                        <p className={cn("text-[18px] font-extrabold leading-none", todayData.pnl >= 0 ? "text-white" : "text-red-600")}>
                          {todayData.pnl >= 0 ? "+" : ""}${todayData.pnl.toFixed(2)}
                        </p>
                        <p className={cn("text-[10px] mt-0.5", todayData.pnl >= 0 ? "text-neutral-500" : "text-red-400")}>
                          {todayData.trades} trade{todayData.trades !== 1 ? "s" : ""} logged
                        </p>
                      </>
                    ) : (
                      <>
                        <p className="text-[14px] font-bold text-neutral-700 leading-none">No trades yet</p>
                        <p className="text-[10px] text-neutral-400 mt-0.5">Log a trade in your journal</p>
                      </>
                    )}
                  </div>
                </div>

                {/* Lock overlay */}
                {!hasProTools && (
                  <button
                    onClick={openModal}
                    className="absolute inset-0 flex flex-col items-center justify-center gap-2 bg-white/40 backdrop-blur-[1px] rounded-b-2xl transition-all hover:bg-white/55"
                  >
                    <div className="w-8 h-8 rounded-full bg-neutral-900 flex items-center justify-center shadow-md">
                      <Lock className="w-3.5 h-3.5 text-white" />
                    </div>
                    <div className="text-center">
                      <p className="text-[11px] font-bold text-neutral-800">Unlock Pro Tools</p>
                      <p className="text-[9px] text-neutral-500">$49.99 — Lifetime</p>
                    </div>
                  </button>
                )}
              </div>
            </div>
          );
        })()}

      </div>
    </div>

    {showTour && (
      <TourModal
        onClose={() => {
          setShowTour(false);
          if (user && user.email !== "demo@tradiverse.x") {
            fetch("/api/auth/mark-tour-done", {
              method: "POST",
              headers: { "Content-Type": "application/json" },
              body: JSON.stringify({ email: user.email }),
            }).catch(() => {});
          }
        }}
      />
    )}
    </>
  );
}
