import { useState, useEffect } from "react";
import { Plus, Trash2, TrendingUp, TrendingDown, BookOpen, Sparkles, Clock, ChevronDown, ChevronUp, ArrowLeft } from "lucide-react";
import { useAuth } from "@/context/AuthContext";
import { Link, useSearch } from "wouter";
import ProToolsGate from "@/components/ProToolsGate";
import { cn, fmtDollar, fmtPnl } from "@/lib/utils";

interface Trade {
  id: string;
  date: string;
  instrument: string;
  direction: "Long" | "Short";
  entry: number;
  exit: number;
  contracts: number;
  pnl: number;
  notes: string;
}

// ─── Session logic (CME Futures: 6 PM – 5 PM, maintenance 5–6 PM, closed Sat + Sun before 6 PM) ──
interface SessionInfo {
  isActive: boolean;
  isPreMarket: boolean;
  isMaintenance: boolean;
  sessionDate: string;
  timeLabel: string;
  nextOpenMs: number;
  closeTimeMs: number;
}

function localDateStr(d: Date) {
  return [
    d.getFullYear(),
    String(d.getMonth() + 1).padStart(2, "0"),
    String(d.getDate()).padStart(2, "0"),
  ].join("-");
}

function getSession(): SessionInfo {
  const now = new Date();
  const day = now.getDay(); // 0=Sun 1=Mon … 5=Fri 6=Sat
  const hours = now.getHours();

  // Maintenance break: 5:00 PM – 6:00 PM every day
  const isMaintenance = hours === 17;

  // Closed: all day Saturday, Sunday before 6 PM, Friday at/after 5 PM
  const isWeekendClosed =
    day === 6 ||
    (day === 0 && hours < 18) ||
    (day === 5 && hours >= 17);

  const isActive = !isMaintenance && !isWeekendClosed;
  const isPreMarket = false;

  // Session date: evening start (>=18h) counts as the NEXT calendar day's session
  const sessionDate = new Date(now);
  if (hours >= 18) sessionDate.setDate(sessionDate.getDate() + 1);
  const sessionDateStr = localDateStr(sessionDate);

  // Close time: 5 PM today (or tomorrow if we're in the evening session)
  const closeTime = new Date(now);
  if (hours >= 18) closeTime.setDate(closeTime.getDate() + 1);
  closeTime.setHours(17, 0, 0, 0);
  const closeTimeMs = closeTime.getTime() - now.getTime();

  // Next open time
  const nextOpen = new Date(now);
  if (isMaintenance) {
    nextOpen.setHours(18, 0, 0, 0);
  } else if (day === 5 && hours >= 17) {
    // Friday close → Sunday 6 PM
    nextOpen.setDate(nextOpen.getDate() + 2);
    nextOpen.setHours(18, 0, 0, 0);
  } else if (day === 6) {
    // Saturday → Sunday 6 PM
    nextOpen.setDate(nextOpen.getDate() + 1);
    nextOpen.setHours(18, 0, 0, 0);
  } else if (day === 0 && hours < 18) {
    // Sunday before open → today 6 PM
    nextOpen.setHours(18, 0, 0, 0);
  } else {
    nextOpen.setHours(18, 0, 0, 0);
  }
  const nextOpenMs = nextOpen.getTime() - now.getTime();

  const formatHM = (ms: number) => {
    const h = Math.floor(ms / 3600000);
    const m = Math.floor((ms % 3600000) / 60000);
    return h > 0 ? `${h}h ${m}m` : `${m}m`;
  };

  const timeLabel = isActive
    ? `Closes in ${formatHM(closeTimeMs)}`
    : isMaintenance
    ? `Reopens in ${formatHM(nextOpenMs)}`
    : `Opens in ${formatHM(nextOpenMs)}`;

  return { isActive, isPreMarket, isMaintenance, sessionDate: sessionDateStr, timeLabel, nextOpenMs, closeTimeMs };
}

function formatDate(dateStr: string) {
  return new Date(dateStr + "T12:00:00").toLocaleDateString("en-US", { weekday: "short", month: "short", day: "numeric", year: "numeric" });
}

// ─── API Storage ──────────────────────────────────────────────────────────────
async function fetchTrades(email: string): Promise<Trade[]> {
  try {
    const res = await fetch(`/api/trades/${encodeURIComponent(email)}`);
    if (!res.ok) return [];
    return await res.json() as Trade[];
  } catch { return []; }
}

async function addTradeAPI(email: string, trade: Trade): Promise<void> {
  await fetch(`/api/trades/${encodeURIComponent(email)}`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(trade),
  });
}

async function deleteTradeAPI(email: string, id: string): Promise<void> {
  await fetch(`/api/trades/${encodeURIComponent(email)}/${id}`, { method: "DELETE" });
}

// ─── Sample preview trades ────────────────────────────────────────────────────
const SAMPLE_DATE = new Date().toISOString().split("T")[0];
const SAMPLE_TRADES: Trade[] = [
  { id: "s1", date: SAMPLE_DATE, instrument: "MES", direction: "Long",  entry: 5218.50, exit: 5231.25, contracts: 3, pnl: 191.25,  notes: "ORB breakout, clean momentum" },
  { id: "s2", date: SAMPLE_DATE, instrument: "ES",  direction: "Short", entry: 5249.00, exit: 5233.75, contracts: 1, pnl: 762.50,  notes: "Resistance rejection on VWAP" },
  { id: "s3", date: SAMPLE_DATE, instrument: "MES", direction: "Long",  entry: 5196.25, exit: 5188.75, contracts: 2, pnl: -75.00,  notes: "Stopped out, false breakout" },
  { id: "s4", date: SAMPLE_DATE, instrument: "MES", direction: "Short", entry: 5182.50, exit: 5165.00, contracts: 3, pnl: 262.50,  notes: "Key level break, trailed stop" },
  { id: "s5", date: SAMPLE_DATE, instrument: "ES",  direction: "Long",  entry: 5158.75, exit: 5172.50, contracts: 1, pnl: 687.50,  notes: "Support bounce, 2R target hit" },
];

// ─── Session banner ───────────────────────────────────────────────────────────
function SessionBanner({ session }: { session: SessionInfo }) {
  const [, setTick] = useState(0);
  useEffect(() => {
    const t = setInterval(() => setTick(n => n + 1), 60_000);
    return () => clearInterval(t);
  }, []);
  const live = getSession();

  if (live.isActive) {
    return (
      <div className="flex items-center gap-2.5 bg-white border border-neutral-200 rounded-2xl px-4 py-3 mb-5 shadow-sm">
        <span className="relative flex h-2.5 w-2.5 flex-shrink-0">
          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-neutral-900 opacity-40" />
          <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-neutral-900" />
        </span>
        <div className="flex-1 flex items-center gap-2 flex-wrap">
          <span className="text-xs font-bold text-neutral-900">Session Active</span>
          <span className="text-[10px] font-semibold px-2 py-0.5 bg-neutral-100 text-neutral-600 rounded-full">6:00 PM – 5:00 PM</span>
          <span className="text-[10px] text-neutral-400">{live.timeLabel}</span>
        </div>
        <span className="text-[10px] font-bold text-neutral-500 uppercase tracking-wider">{formatDate(live.sessionDate)}</span>
      </div>
    );
  }

  if (live.isMaintenance) {
    return (
      <div className="flex items-center gap-3 bg-neutral-900 rounded-xl px-4 py-2.5 mb-5 text-white">
        <Clock className="w-3.5 h-3.5 text-neutral-400 flex-shrink-0" />
        <div className="flex-1">
          <span className="text-xs font-semibold">Maintenance Break</span>
          <span className="text-[10px] text-neutral-500 ml-2">{live.timeLabel}</span>
        </div>
        <span className="text-[10px] font-medium px-2 py-0.5 bg-neutral-800 text-neutral-500 rounded-full">Reopens 6:00 PM</span>
      </div>
    );
  }

  return (
    <div className="flex items-center gap-3 bg-neutral-900 rounded-xl px-4 py-2.5 mb-5 text-white">
      <Clock className="w-3.5 h-3.5 text-neutral-400 flex-shrink-0" />
      <div className="flex-1">
        <span className="text-xs font-semibold">Market Closed</span>
        <span className="text-[10px] text-neutral-500 ml-2">{live.timeLabel}</span>
      </div>
      <span className="text-[10px] font-medium px-2 py-0.5 bg-neutral-800 text-neutral-500 rounded-full">Opens Sun 6:00 PM</span>
    </div>
  );
}

// ─── Journal content ──────────────────────────────────────────────────────────
function JournalContent({ trades, onAdd, onDelete, session, isSample = false, isOwner = false }: {
  trades: Trade[];
  onAdd: (t: Omit<Trade, "id">) => void;
  onDelete: (id: string) => void;
  session: SessionInfo;
  isSample?: boolean;
  isOwner?: boolean;
}) {
  const [showForm, setShowForm] = useState(false);
  const [viewAll, setViewAll] = useState(false);
  const [form, setForm] = useState({
    date: session.sessionDate,
    instrument: "MES",
    direction: "Long" as "Long" | "Short",
    entry: "",
    exit: "",
    contracts: "1",
    notes: "",
  });

  const sessionTrades = isSample ? trades : trades.filter(t => t.date === session.sessionDate);
  const displayTrades = viewAll ? trades : sessionTrades;

  const wins = sessionTrades.filter(t => t.pnl > 0).length;
  const totalPnl = sessionTrades.reduce((s, t) => s + t.pnl, 0);
  const winRate = sessionTrades.length ? Math.round((wins / sessionTrades.length) * 100) : 0;
  const avgWin = wins ? sessionTrades.filter(t => t.pnl > 0).reduce((s, t) => s + t.pnl, 0) / wins : 0;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const entry = parseFloat(form.entry);
    const exit = parseFloat(form.exit);
    const contracts = parseInt(form.contracts);
    const tvMap: Record<string, number> = { ES: 12.50, NQ: 5.00, MNQ: 2.00, MES: 1.25, CL: 10.00, GC: 10.00 };
    const tv = tvMap[form.instrument] ?? 1.25;
    const ticks = Math.round((exit - entry) * 4) * (form.direction === "Long" ? 1 : -1);
    const pnl = ticks * tv * contracts;
    onAdd({ date: session.sessionDate, instrument: form.instrument, direction: form.direction, entry, exit, contracts, pnl, notes: form.notes });
    setForm(f => ({ ...f, entry: "", exit: "", notes: "" }));
    setShowForm(false);
  };

  return (
    <div>
      <SessionBanner session={session} />

      {/* Stats */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-5">
        {[
          { label: "Session P&L", value: fmtPnl(totalPnl), pos: totalPnl >= 0 },
          { label: "Win Rate", value: sessionTrades.length ? `${winRate}%` : "—", pos: winRate >= 50 },
          { label: "Trades Today", value: sessionTrades.length.toString(), pos: true },
          { label: "Avg Win", value: avgWin > 0 ? `$${fmtDollar(avgWin)}` : "—", pos: true },
        ].map(s => (
          <div key={s.label} className="bg-white rounded-2xl border border-neutral-200 shadow-sm p-4">
            <p className="text-[10px] font-semibold text-neutral-400 uppercase tracking-widest mb-1">{s.label}</p>
            <p className={cn("text-xl font-extrabold", s.pos ? "text-neutral-900" : "text-neutral-500")}>{s.value}</p>
          </div>
        ))}
      </div>

      {/* Log Trade + View All */}
      <div className="flex items-center justify-between mb-4">
        {(session.isActive || isOwner) ? (
          <button onClick={() => setShowForm(!showForm)} className="inline-flex items-center gap-2 text-sm font-bold px-4 py-2.5 bg-neutral-900 text-white rounded-xl hover:bg-neutral-700 transition-colors">
            <Plus className="w-4 h-4" />
            {showForm ? "Cancel" : "Log Trade"}
          </button>
        ) : (
          <div className="inline-flex items-center gap-2 text-sm font-medium px-4 py-2.5 bg-neutral-100 text-neutral-400 rounded-xl cursor-not-allowed select-none">
            <Plus className="w-4 h-4" />
            Log Trade
            <span className="text-[10px] font-bold px-1.5 py-0.5 bg-neutral-200 text-neutral-500 rounded-full">Session Closed</span>
          </div>
        )}
        {trades.length > sessionTrades.length && (
          <button onClick={() => setViewAll(!viewAll)} className="inline-flex items-center gap-1 text-xs font-semibold text-neutral-500 hover:text-neutral-900 transition-colors">
            {viewAll ? <><ChevronUp className="w-3.5 h-3.5" /> Today only</> : <><ChevronDown className="w-3.5 h-3.5" /> View all ({trades.length})</>}
          </button>
        )}
      </div>

      {showForm && (session.isActive || isOwner) && (
        <form onSubmit={handleSubmit} className="bg-white rounded-2xl border border-neutral-200 shadow-sm p-5 mb-5">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-sm font-bold text-neutral-900">New Trade Entry</h3>
            <span className="text-[10px] font-semibold text-neutral-400">{formatDate(session.sessionDate)}</span>
          </div>
          <div className="grid grid-cols-2 gap-3 mb-3">
            <div>
              <label className="text-[10px] font-semibold text-neutral-500 uppercase tracking-wider block mb-1">Instrument</label>
              <select value={form.instrument} onChange={e => setForm(f => ({ ...f, instrument: e.target.value }))} className="w-full border border-neutral-200 rounded-xl px-3 py-2 text-sm font-medium text-neutral-800 focus:outline-none focus:border-neutral-400">
                <option>MES</option><option>ES</option><option>NQ</option><option>MNQ</option><option>CL</option><option>GC</option>
              </select>
            </div>
            <div>
              <label className="text-[10px] font-semibold text-neutral-500 uppercase tracking-wider block mb-1">Direction</label>
              <select value={form.direction} onChange={e => setForm(f => ({ ...f, direction: e.target.value as "Long" | "Short" }))} className="w-full border border-neutral-200 rounded-xl px-3 py-2 text-sm font-medium text-neutral-800 focus:outline-none focus:border-neutral-400">
                <option>Long</option><option>Short</option>
              </select>
            </div>
            <div>
              <label className="text-[10px] font-semibold text-neutral-500 uppercase tracking-wider block mb-1">Contracts</label>
              <input type="number" min="1" value={form.contracts} onChange={e => setForm(f => ({ ...f, contracts: e.target.value }))} className="w-full border border-neutral-200 rounded-xl px-3 py-2 text-sm font-medium text-neutral-800 focus:outline-none focus:border-neutral-400" required />
            </div>
            <div />
            <div>
              <label className="text-[10px] font-semibold text-neutral-500 uppercase tracking-wider block mb-1">Entry Price</label>
              <input type="number" step="0.25" value={form.entry} onChange={e => setForm(f => ({ ...f, entry: e.target.value }))} placeholder="5218.25" className="w-full border border-neutral-200 rounded-xl px-3 py-2 text-sm font-medium text-neutral-800 focus:outline-none focus:border-neutral-400" required />
            </div>
            <div>
              <label className="text-[10px] font-semibold text-neutral-500 uppercase tracking-wider block mb-1">Exit Price</label>
              <input type="number" step="0.25" value={form.exit} onChange={e => setForm(f => ({ ...f, exit: e.target.value }))} placeholder="5231.00" className="w-full border border-neutral-200 rounded-xl px-3 py-2 text-sm font-medium text-neutral-800 focus:outline-none focus:border-neutral-400" required />
            </div>
          </div>
          <div className="mb-4">
            <label className="text-[10px] font-semibold text-neutral-500 uppercase tracking-wider block mb-1">Notes</label>
            <textarea value={form.notes} onChange={e => setForm(f => ({ ...f, notes: e.target.value }))} placeholder="Setup rationale, what worked, what didn't..." rows={2} className="w-full border border-neutral-200 rounded-xl px-3 py-2 text-sm text-neutral-800 focus:outline-none focus:border-neutral-400 resize-none" />
          </div>
          <button type="submit" className="w-full bg-neutral-900 text-white font-bold text-sm rounded-xl py-2.5 hover:bg-neutral-700 transition-colors">Save Trade</button>
        </form>
      )}

      <div className="flex items-center gap-2 mb-3">
        <p className="text-[10px] font-bold text-neutral-400 uppercase tracking-widest">
          {viewAll ? "All Sessions" : `Session — ${formatDate(session.sessionDate)}`}
        </p>
        {!viewAll && sessionTrades.length > 0 && (
          <span className={cn("text-[9px] font-bold px-1.5 py-0.5 rounded-full", totalPnl >= 0 ? "bg-neutral-900 text-white" : "bg-neutral-200 text-neutral-600")}>
            {fmtPnl(totalPnl)}
          </span>
        )}
      </div>

      {displayTrades.length === 0 ? (
        <div className="text-center py-12 text-neutral-400 bg-white rounded-2xl border border-neutral-200">
          <BookOpen className="w-8 h-8 mx-auto mb-3 opacity-30" />
          {session.isActive ? (
            <>
              <p className="text-sm font-medium">No trades logged yet.</p>
              <p className="text-xs mt-1">Click "Log Trade" to add your first entry.</p>
            </>
          ) : (
            <>
              <p className="text-sm font-medium">No trades logged this session.</p>
              <p className="text-xs mt-1">Journal resets daily at 4:00 PM · Opens at 4:00 AM</p>
            </>
          )}
        </div>
      ) : (
        <div className="space-y-2">
          {[...displayTrades].reverse().map(trade => (
            <div key={trade.id} className="bg-white rounded-2xl border border-neutral-200 shadow-sm p-4 flex items-center gap-4">
              <div className={cn("w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0", trade.pnl >= 0 ? "bg-neutral-900" : "bg-neutral-200")}>
                {trade.pnl >= 0 ? <TrendingUp className="w-4 h-4 text-white" /> : <TrendingDown className="w-4 h-4 text-neutral-500" />}
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2 mb-0.5 flex-wrap">
                  <span className="text-sm font-bold text-neutral-900">{trade.instrument}</span>
                  <span className={cn("text-[10px] font-bold px-1.5 py-0.5 rounded-full", trade.direction === "Long" ? "bg-neutral-100 text-neutral-600" : "bg-neutral-200 text-neutral-700")}>{trade.direction}</span>
                  {viewAll && trade.date !== session.sessionDate && (
                    <span className="text-[10px] text-neutral-300">{trade.date}</span>
                  )}
                </div>
                <p className="text-xs text-neutral-500 truncate">{trade.notes || `${trade.contracts}x · Entry ${trade.entry} → ${trade.exit}`}</p>
              </div>
              <div className="text-right flex-shrink-0">
                <p className={cn("text-sm font-extrabold", trade.pnl >= 0 ? "text-neutral-900" : "text-neutral-400")}>
                  {fmtPnl(trade.pnl)}
                </p>
                {trade.date === session.sessionDate && session.isActive && (
                  <button onClick={() => onDelete(trade.id)} className="text-[10px] text-neutral-300 hover:text-red-400 transition-colors mt-0.5">
                    <Trash2 className="w-3 h-3" />
                  </button>
                )}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

// ─── Day View (from calendar click) ───────────────────────────────────────────
function DayView({ trades, date }: { trades: Trade[]; date: string }) {
  const dayTrades = trades.filter(t => t.date === date);
  const totalPnl = dayTrades.reduce((s, t) => s + t.pnl, 0);
  const wins = dayTrades.filter(t => t.pnl > 0).length;
  const winRate = dayTrades.length ? Math.round((wins / dayTrades.length) * 100) : 0;

  return (
    <div>
      {/* Back link */}
      <Link href="/calendar" className="inline-flex items-center gap-1.5 text-sm font-medium text-neutral-500 hover:text-neutral-900 transition-colors mb-5">
        <ArrowLeft className="w-4 h-4" />
        Back to Calendar
      </Link>

      {/* Date header */}
      <div className="flex items-center gap-3 mb-5">
        <div className="bg-neutral-900 rounded-2xl px-4 py-2">
          <p className="text-white font-extrabold text-sm">{formatDate(date)}</p>
        </div>
        {dayTrades.length > 0 && (
          <span className={cn("text-sm font-extrabold", totalPnl >= 0 ? "text-neutral-900" : "text-neutral-500")}>
            {fmtPnl(totalPnl)}
          </span>
        )}
      </div>

      {/* Stats */}
      {dayTrades.length > 0 && (
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-5">
          {[
            { label: "Day P&L", value: fmtPnl(totalPnl), pos: totalPnl >= 0 },
            { label: "Win Rate", value: `${winRate}%`, pos: winRate >= 50 },
            { label: "Total Trades", value: dayTrades.length.toString(), pos: true },
            { label: "Avg Win", value: wins ? `$${fmtDollar(dayTrades.filter(t => t.pnl > 0).reduce((s, t) => s + t.pnl, 0) / wins)}` : "—", pos: true },
          ].map(s => (
            <div key={s.label} className="bg-white rounded-2xl border border-neutral-200 shadow-sm p-4">
              <p className="text-[10px] font-semibold text-neutral-400 uppercase tracking-widest mb-1">{s.label}</p>
              <p className={cn("text-xl font-extrabold", s.pos ? "text-neutral-900" : "text-neutral-500")}>{s.value}</p>
            </div>
          ))}
        </div>
      )}

      {/* Trade list */}
      {dayTrades.length === 0 ? (
        <div className="text-center py-12 text-neutral-400 bg-white rounded-2xl border border-neutral-200">
          <BookOpen className="w-8 h-8 mx-auto mb-3 opacity-30" />
          <p className="text-sm font-medium">No trades logged for this day.</p>
          <p className="text-xs mt-1 text-neutral-300">Only days with journal entries appear here.</p>
        </div>
      ) : (
        <div className="space-y-2">
          {[...dayTrades].reverse().map(trade => (
            <div key={trade.id} className="bg-white rounded-2xl border border-neutral-200 shadow-sm p-4">
              <div className="flex items-center gap-4">
                <div className={cn("w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0", trade.pnl >= 0 ? "bg-neutral-900" : "bg-neutral-200")}>
                  {trade.pnl >= 0 ? <TrendingUp className="w-4 h-4 text-white" /> : <TrendingDown className="w-4 h-4 text-neutral-500" />}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 mb-0.5 flex-wrap">
                    <span className="text-sm font-bold text-neutral-900">{trade.instrument}</span>
                    <span className={cn("text-[10px] font-bold px-1.5 py-0.5 rounded-full", trade.direction === "Long" ? "bg-neutral-100 text-neutral-600" : "bg-neutral-200 text-neutral-700")}>{trade.direction}</span>
                    <span className="text-[10px] text-neutral-400">{trade.contracts} contract{trade.contracts !== 1 ? "s" : ""}</span>
                  </div>
                  <p className="text-xs text-neutral-500">{trade.notes || `Entry ${trade.entry} → Exit ${trade.exit}`}</p>
                  {trade.notes && (
                    <p className="text-[10px] text-neutral-300 mt-0.5">Entry {trade.entry} → Exit {trade.exit}</p>
                  )}
                </div>
                <div className="text-right flex-shrink-0">
                  <p className={cn("text-sm font-extrabold", trade.pnl >= 0 ? "text-neutral-900" : "text-neutral-400")}>{fmtPnl(trade.pnl)}</p>
                  <p className="text-[10px] text-neutral-400">{trade.pnl >= 0 ? "Win" : "Loss"}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

// ─── Page ─────────────────────────────────────────────────────────────────────
export default function TradingJournalPage() {
  const { user } = useAuth();
  const search = useSearch();
  const filterDate = new URLSearchParams(search).get("date") ?? null;
  const [trades, setTrades] = useState<Trade[]>([]);
  const [session] = useState<SessionInfo>(getSession);
  const isPremium = user?.isPremium ?? false;

  const isDemo = user?.email === "demo@tradiverse.x";

  useEffect(() => {
    if (user && isPremium && !isDemo) {
      fetchTrades(user.email).then(setTrades);
    }
  }, [user?.email, isPremium]);

  const handleAdd = async (t: Omit<Trade, "id">) => {
    const trade = { ...t, id: crypto.randomUUID() };
    setTrades(prev => [...prev, trade]);
    if (user && !isDemo) await addTradeAPI(user.email, trade);
  };

  const handleDelete = async (id: string) => {
    setTrades(prev => prev.filter(t => t.id !== id));
    if (user && !isDemo) await deleteTradeAPI(user.email, id);
  };

  return (
    <div>
      <div className="mb-6">
        <div className="flex items-center gap-2 mb-2">
          <Sparkles className="w-4 h-4" style={{ color: "#D4A017" }} />
          <span className="text-[10px] font-bold uppercase tracking-widest" style={{ color: "#D4A017" }}>Premium</span>
        </div>
        <h1 className="text-2xl sm:text-3xl font-bold text-neutral-900 mb-1">Trading Journal</h1>
        {!filterDate && <p className="text-neutral-500 text-sm">Futures: Sun 6:00 PM – Fri 5:00 PM · Daily break 5–6 PM.</p>}
      </div>

      <ProToolsGate enabled={isPremium} isPremium={isPremium} gateType="premium">
        {filterDate ? (
          <DayView trades={isPremium ? trades : SAMPLE_TRADES} date={filterDate} />
        ) : (
          <JournalContent
            trades={isPremium ? trades : SAMPLE_TRADES}
            onAdd={handleAdd}
            onDelete={handleDelete}
            session={session}
            isSample={!isPremium}
            isOwner={isDemo}
          />
        )}
      </ProToolsGate>
    </div>
  );
}
