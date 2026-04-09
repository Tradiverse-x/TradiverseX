import { useState, useEffect } from "react";
import { Plus, Trash2, TrendingUp, TrendingDown, BookOpen, Zap, Clock, ChevronDown, ChevronUp } from "lucide-react";
import { useAuth } from "@/context/AuthContext";
import ProToolsGate from "@/components/ProToolsGate";
import { cn } from "@/lib/utils";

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

// ─── Session logic ──────────────────────────────────────────────────────────
// Session is active 4:00 AM – 4:00 PM local time.
// Between 4 PM and midnight, session date = today (completed).
// Between midnight and 4 AM, session date = yesterday (still off-hours).

interface SessionInfo {
  isActive: boolean;        // true when 4AM ≤ now < 4PM
  isPreMarket: boolean;     // true when midnight ≤ now < 4AM
  sessionDate: string;      // YYYY-MM-DD of the trading session
  timeLabel: string;        // human-readable open/close time
  nextOpenMs: number;       // ms until 4AM opens (when closed)
  closeTimeMs: number;      // ms until 4PM close (when active)
}

function getSession(): SessionInfo {
  const now = new Date();
  const hours = now.getHours();
  const minutes = now.getMinutes();
  const seconds = now.getSeconds();

  const isPreMarket = hours < 4;
  const isActive = hours >= 4 && hours < 16;

  // Session date
  const sessionDate = new Date(now);
  if (isPreMarket) sessionDate.setDate(sessionDate.getDate() - 1);
  const sessionDateStr = sessionDate.toISOString().split("T")[0];

  // ms until 4PM (close)
  const closeMs = new Date(now);
  closeMs.setHours(16, 0, 0, 0);
  const closeTimeMs = closeMs.getTime() - now.getTime();

  // ms until 4AM (next open)
  const nextOpen = new Date(now);
  if (hours >= 16) nextOpen.setDate(nextOpen.getDate() + 1);
  nextOpen.setHours(4, 0, 0, 0);
  const nextOpenMs = nextOpen.getTime() - now.getTime();

  // display
  const totalSecondsElapsed = hours * 3600 + minutes * 60 + seconds;
  const openSec = 4 * 3600;
  const closeSec = 16 * 3600;
  const sessionElapsed = Math.max(0, totalSecondsElapsed - openSec);
  const sessionTotal = closeSec - openSec; // 12 hours
  const progressPct = Math.min(100, Math.round((sessionElapsed / sessionTotal) * 100));

  const formatHM = (ms: number) => {
    const h = Math.floor(ms / 3600000);
    const m = Math.floor((ms % 3600000) / 60000);
    return h > 0 ? `${h}h ${m}m` : `${m}m`;
  };

  const timeLabel = isActive
    ? `Closes in ${formatHM(closeTimeMs)}`
    : isPreMarket
    ? `Opens in ${formatHM(nextOpenMs)}`
    : `Opens in ${formatHM(nextOpenMs)}`;

  return { isActive, isPreMarket, sessionDate: sessionDateStr, timeLabel, nextOpenMs, closeTimeMs };
}

function formatDate(dateStr: string) {
  const d = new Date(dateStr + "T12:00:00");
  return d.toLocaleDateString("en-US", { weekday: "short", month: "short", day: "numeric", year: "numeric" });
}

// ─── Storage ─────────────────────────────────────────────────────────────────
function getJournalKey(email: string) { return `tradiverse_journal_${email}`; }
function loadTrades(email: string): Trade[] {
  try { return JSON.parse(localStorage.getItem(getJournalKey(email)) ?? "[]"); }
  catch { return []; }
}
function saveTrades(email: string, trades: Trade[]) {
  localStorage.setItem(getJournalKey(email), JSON.stringify(trades));
}

// ─── Sample preview trades (for non-Pro users) ──────────────────────────────
const SAMPLE_DATE = new Date().toISOString().split("T")[0];
const SAMPLE_TRADES: Trade[] = [
  { id: "s1", date: SAMPLE_DATE, instrument: "MES", direction: "Long",  entry: 5218.50, exit: 5231.25, contracts: 3, pnl: 191.25,  notes: "ORB breakout, clean momentum" },
  { id: "s2", date: SAMPLE_DATE, instrument: "ES",  direction: "Short", entry: 5249.00, exit: 5233.75, contracts: 1, pnl: 762.50,  notes: "Resistance rejection on VWAP" },
  { id: "s3", date: SAMPLE_DATE, instrument: "MES", direction: "Long",  entry: 5196.25, exit: 5188.75, contracts: 2, pnl: -75.00,  notes: "Stopped out, false breakout" },
  { id: "s4", date: SAMPLE_DATE, instrument: "MES", direction: "Short", entry: 5182.50, exit: 5165.00, contracts: 3, pnl: 262.50,  notes: "Key level break, trailed stop" },
  { id: "s5", date: SAMPLE_DATE, instrument: "ES",  direction: "Long",  entry: 5158.75, exit: 5172.50, contracts: 1, pnl: 687.50,  notes: "Support bounce, 2R target hit" },
];

// ─── Journal content ──────────────────────────────────────────────────────────
function SessionBanner({ session }: { session: SessionInfo }) {
  const [tick, setTick] = useState(0);
  useEffect(() => {
    const t = setInterval(() => setTick(n => n + 1), 60_000);
    return () => clearInterval(t);
  }, []);

  const live = getSession(); // refreshed every minute

  if (live.isActive) {
    return (
      <div className="flex items-center gap-2.5 bg-white border border-neutral-200 rounded-2xl px-4 py-3 mb-5 shadow-sm">
        <span className="relative flex h-2.5 w-2.5 flex-shrink-0">
          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-neutral-900 opacity-40" />
          <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-neutral-900" />
        </span>
        <div className="flex-1 flex items-center gap-2 flex-wrap">
          <span className="text-xs font-bold text-neutral-900">Session Active</span>
          <span className="text-[10px] font-semibold px-2 py-0.5 bg-neutral-100 text-neutral-600 rounded-full">4:00 AM – 4:00 PM</span>
          <span className="text-[10px] text-neutral-400">{live.timeLabel}</span>
        </div>
        <span className="text-[10px] font-bold text-neutral-500 uppercase tracking-wider">{formatDate(live.sessionDate)}</span>
      </div>
    );
  }

  return (
    <div className="flex items-center gap-3 bg-neutral-900 rounded-2xl px-4 py-3.5 mb-5 text-white">
      <Clock className="w-4 h-4 text-neutral-400 flex-shrink-0" />
      <div className="flex-1">
        <span className="text-xs font-bold">Market Closed</span>
        <span className="text-[10px] text-neutral-500 ml-2">{live.timeLabel}</span>
      </div>
      <span className="text-[10px] font-semibold px-2 py-0.5 bg-neutral-800 text-neutral-400 rounded-full">Next open 4:00 AM</span>
    </div>
  );
}

function JournalContent({ trades, onAdd, onDelete, session }: {
  trades: Trade[];
  onAdd: (t: Omit<Trade, "id">) => void;
  onDelete: (id: string) => void;
  session: SessionInfo;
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

  // Trades for the current session vs all time
  const sessionTrades = trades.filter(t => t.date === session.sessionDate);
  const displayTrades = viewAll ? trades : sessionTrades;

  // Stats always from session
  const wins = sessionTrades.filter(t => t.pnl > 0).length;
  const totalPnl = sessionTrades.reduce((s, t) => s + t.pnl, 0);
  const winRate = sessionTrades.length ? Math.round((wins / sessionTrades.length) * 100) : 0;
  const avgWin = wins ? sessionTrades.filter(t => t.pnl > 0).reduce((s, t) => s + t.pnl, 0) / wins : 0;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const entry = parseFloat(form.entry);
    const exit = parseFloat(form.exit);
    const contracts = parseInt(form.contracts);
    const tickValue = form.instrument === "ES" || form.instrument === "NQ" ? 12.50 : form.instrument === "MNQ" ? 2.00 : form.instrument === "CL" ? 10.00 : form.instrument === "GC" ? 10.00 : 1.25;
    const ticks = Math.round((exit - entry) * 4) * (form.direction === "Long" ? 1 : -1);
    const pnl = ticks * tickValue * contracts;
    onAdd({ date: form.date, instrument: form.instrument, direction: form.direction, entry, exit, contracts, pnl, notes: form.notes });
    setForm(f => ({ ...f, entry: "", exit: "", notes: "" }));
    setShowForm(false);
  };

  return (
    <div>
      <SessionBanner session={session} />

      {/* Session stats */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-5">
        {[
          { label: "Session P&L", value: `${totalPnl >= 0 ? "+" : ""}$${totalPnl.toFixed(2)}`, pos: totalPnl >= 0 },
          { label: "Win Rate", value: sessionTrades.length ? `${winRate}%` : "—", pos: winRate >= 50 },
          { label: "Trades Today", value: sessionTrades.length.toString(), pos: true },
          { label: "Avg Win", value: avgWin > 0 ? `$${avgWin.toFixed(2)}` : "—", pos: true },
        ].map(s => (
          <div key={s.label} className="bg-white rounded-2xl border border-neutral-200 shadow-sm p-4">
            <p className="text-[10px] font-semibold text-neutral-400 uppercase tracking-widest mb-1">{s.label}</p>
            <p className={cn("text-xl font-extrabold", s.pos ? "text-neutral-900" : "text-neutral-500")}>{s.value}</p>
          </div>
        ))}
      </div>

      {/* Log Trade button — only allow during active session */}
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2">
          {session.isActive ? (
            <button
              onClick={() => setShowForm(!showForm)}
              className="inline-flex items-center gap-2 text-sm font-bold px-4 py-2.5 bg-neutral-900 text-white rounded-xl hover:bg-neutral-700 transition-colors"
            >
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
        </div>

        {trades.length > sessionTrades.length && (
          <button onClick={() => setViewAll(!viewAll)} className="inline-flex items-center gap-1 text-xs font-semibold text-neutral-500 hover:text-neutral-900 transition-colors">
            {viewAll ? <><ChevronUp className="w-3.5 h-3.5" /> Today only</> : <><ChevronDown className="w-3.5 h-3.5" /> View all ({trades.length})</>}
          </button>
        )}
      </div>

      {showForm && session.isActive && (
        <form onSubmit={handleSubmit} className="bg-white rounded-2xl border border-neutral-200 shadow-sm p-5 mb-5">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-sm font-bold text-neutral-900">New Trade Entry</h3>
            <span className="text-[10px] font-semibold px-2 py-0.5 bg-neutral-100 text-neutral-500 rounded-full">{formatDate(session.sessionDate)}</span>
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

      {/* Section label */}
      <div className="flex items-center gap-2 mb-3">
        <p className="text-[10px] font-bold text-neutral-400 uppercase tracking-widest">
          {viewAll ? "All Sessions" : `Session — ${formatDate(session.sessionDate)}`}
        </p>
        {!viewAll && sessionTrades.length > 0 && (
          <span className={cn("text-[9px] font-bold px-1.5 py-0.5 rounded-full", totalPnl >= 0 ? "bg-neutral-900 text-white" : "bg-neutral-200 text-neutral-600")}>
            {totalPnl >= 0 ? "+" : ""}${totalPnl.toFixed(2)}
          </span>
        )}
      </div>

      {/* Trade list */}
      {displayTrades.length === 0 ? (
        <div className="text-center py-12 text-neutral-400 bg-white rounded-2xl border border-neutral-200">
          <BookOpen className="w-8 h-8 mx-auto mb-3 opacity-30" />
          {session.isActive ? (
            <>
              <p className="text-sm font-medium">No trades logged yet today.</p>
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
                <p className="text-xs text-neutral-500 truncate">{trade.notes || `${trade.contracts} contract${trade.contracts > 1 ? "s" : ""} · Entry ${trade.entry} → Exit ${trade.exit}`}</p>
              </div>
              <div className="text-right flex-shrink-0">
                <p className={cn("text-sm font-extrabold", trade.pnl >= 0 ? "text-neutral-900" : "text-neutral-400")}>
                  {trade.pnl >= 0 ? "+" : ""}${trade.pnl.toFixed(2)}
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

// ─── Page ─────────────────────────────────────────────────────────────────────
export default function TradingJournalPage() {
  const { user } = useAuth();
  const [trades, setTrades] = useState<Trade[]>([]);
  const [session] = useState<SessionInfo>(getSession);
  const hasProTools = user?.hasProTools ?? false;

  useEffect(() => {
    if (user && hasProTools) setTrades(loadTrades(user.email));
  }, [user?.email, hasProTools]);

  const handleAdd = (t: Omit<Trade, "id">) => {
    const newTrade = { ...t, id: crypto.randomUUID() };
    const updated = [...trades, newTrade];
    setTrades(updated);
    if (user) saveTrades(user.email, updated);
  };

  const handleDelete = (id: string) => {
    const updated = trades.filter(t => t.id !== id);
    setTrades(updated);
    if (user) saveTrades(user.email, updated);
  };

  return (
    <div>
      <div className="mb-6">
        <div className="flex items-center gap-2 mb-2">
          <Zap className="w-4 h-4" style={{ color: "#D4A017" }} />
          <span className="text-[10px] font-bold uppercase tracking-widest" style={{ color: "#D4A017" }}>Pro Tools</span>
        </div>
        <h1 className="text-2xl sm:text-3xl font-bold text-neutral-900 mb-1">Trading Journal</h1>
        <p className="text-neutral-500 text-sm">Session: 4:00 AM – 4:00 PM · Resets daily.</p>
      </div>

      <ProToolsGate enabled={hasProTools}>
        <JournalContent
          trades={hasProTools ? trades : SAMPLE_TRADES}
          onAdd={handleAdd}
          onDelete={handleDelete}
          session={session}
        />
      </ProToolsGate>
    </div>
  );
}
