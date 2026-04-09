import { useState, useEffect } from "react";
import { Plus, Trash2, TrendingUp, TrendingDown, BookOpen, Zap, Clock, ChevronDown, ChevronUp, BarChart2 } from "lucide-react";
import { useAuth } from "@/context/AuthContext";
import { useProToolsModal } from "@/context/ProToolsContext";
import ProToolsBanner from "@/components/ProToolsBanner";
import { cn } from "@/lib/utils";

interface Trade {
  id: string;
  date: string;
  time?: string;
  instrument: string;
  direction: "Long" | "Short";
  entry: number;
  exit: number;
  contracts: number;
  pnl: number;
  notes: string;
}

// ─── Session ──────────────────────────────────────────────────────────────────
interface SessionInfo { isActive: boolean; sessionDate: string; timeLabel: string; }

function getSession(): SessionInfo {
  const now = new Date();
  const h = now.getHours();
  const m = now.getMinutes();
  const isActive = h >= 4 && h < 16;
  const sessionDate = new Date(now);
  if (h < 4) sessionDate.setDate(sessionDate.getDate() - 1);
  const dateStr = sessionDate.toISOString().split("T")[0];
  const fmt = (ms: number) => { const hr = Math.floor(ms / 3600000); const mn = Math.floor((ms % 3600000) / 60000); return hr > 0 ? `${hr}h ${mn}m` : `${mn}m`; };
  const closeMs = new Date(now).setHours(16, 0, 0, 0) - now.getTime();
  const nextOpen = new Date(now); if (h >= 16) nextOpen.setDate(nextOpen.getDate() + 1); nextOpen.setHours(4, 0, 0, 0);
  const openMs = nextOpen.getTime() - now.getTime();
  const timeLabel = isActive ? `Closes in ${fmt(closeMs)}` : `Opens in ${fmt(openMs)}`;
  return { isActive, sessionDate: dateStr, timeLabel };
}

function formatDate(dateStr: string) {
  return new Date(dateStr + "T12:00:00").toLocaleDateString("en-US", { weekday: "short", month: "short", day: "numeric" });
}

// ─── Storage ──────────────────────────────────────────────────────────────────
function key(email: string) { return `tradiverse_journal_${email}`; }
function loadTrades(email: string): Trade[] { try { return JSON.parse(localStorage.getItem(key(email)) ?? "[]"); } catch { return []; } }
function saveTrades(email: string, trades: Trade[]) { localStorage.setItem(key(email), JSON.stringify(trades)); }

// ─── Sample data ──────────────────────────────────────────────────────────────
const TODAY = new Date().toISOString().split("T")[0];
const SAMPLE: Trade[] = [
  { id: "s1", date: TODAY, time: "08:45", instrument: "ES",  direction: "Long",  entry: 5218.50, exit: 5231.25, contracts: 1, pnl: 662.50,  notes: "ORB breakout, clean momentum" },
  { id: "s2", date: TODAY, time: "09:30", instrument: "MES", direction: "Short", entry: 5249.00, exit: 5240.75, contracts: 3, pnl: 103.13,  notes: "VWAP rejection, tight stop" },
  { id: "s3", date: TODAY, time: "10:15", instrument: "MES", direction: "Long",  entry: 5196.25, exit: 5188.75, contracts: 2, pnl: -75.00,  notes: "Stopped out, false breakout" },
  { id: "s4", date: TODAY, time: "11:00", instrument: "MES", direction: "Short", entry: 5182.50, exit: 5165.00, contracts: 3, pnl: 262.50,  notes: "Key level break, trailed stop" },
  { id: "s5", date: TODAY, time: "13:30", instrument: "ES",  direction: "Long",  entry: 5158.75, exit: 5172.50, contracts: 1, pnl: 687.50,  notes: "Support bounce, 2R target hit" },
];

// ─── Mini cumulative P&L chart ────────────────────────────────────────────────
function MiniPnlChart({ trades }: { trades: Trade[] }) {
  if (trades.length === 0) return null;
  const cumulative = trades.reduce<number[]>((acc, t) => {
    acc.push((acc[acc.length - 1] ?? 0) + t.pnl);
    return acc;
  }, []);
  const W = 280; const H = 60; const pad = 4;
  const min = Math.min(0, ...cumulative);
  const max = Math.max(0, ...cumulative);
  const range = max - min || 1;
  const pts = [{ x: pad, y: H - pad - ((0 - min) / range) * (H - pad * 2) }, ...cumulative.map((v, i) => ({
    x: pad + ((i + 1) / cumulative.length) * (W - pad * 2),
    y: H - pad - ((v - min) / range) * (H - pad * 2),
  }))];
  const d = pts.map((p, i) => `${i === 0 ? "M" : "L"}${p.x.toFixed(1)},${p.y.toFixed(1)}`).join(" ");
  const last = cumulative[cumulative.length - 1];
  const color = last >= 0 ? "#111" : "#aaa";
  const fill = last >= 0 ? "rgba(17,17,17,0.06)" : "rgba(0,0,0,0.04)";
  const areaD = `${d} L${pts[pts.length - 1].x.toFixed(1)},${H - pad} L${pad},${H - pad} Z`;
  return (
    <svg viewBox={`0 0 ${W} ${H}`} className="w-full" style={{ height: 60 }}>
      <path d={areaD} fill={fill} />
      <path d={d} stroke={color} fill="none" strokeWidth="1.5" strokeLinejoin="round" />
      {pts.slice(1).map((p, i) => (
        <circle key={i} cx={p.x} cy={p.y} r="2.5" fill={cumulative[i] >= 0 ? "#111" : "#bbb"} />
      ))}
    </svg>
  );
}

// ─── Dashboard tab ────────────────────────────────────────────────────────────
function Dashboard({ trades }: { trades: Trade[] }) {
  const wins = trades.filter(t => t.pnl > 0);
  const losses = trades.filter(t => t.pnl < 0);
  const total = trades.reduce((s, t) => s + t.pnl, 0);
  const winRate = trades.length ? Math.round((wins.length / trades.length) * 100) : 0;
  const avgWin = wins.length ? wins.reduce((s, t) => s + t.pnl, 0) / wins.length : 0;
  const avgLoss = losses.length ? Math.abs(losses.reduce((s, t) => s + t.pnl, 0) / losses.length) : 0;
  const pf = avgLoss ? (avgWin / avgLoss).toFixed(2) : "—";

  const byInstrument: Record<string, { pnl: number; trades: number }> = {};
  trades.forEach(t => {
    if (!byInstrument[t.instrument]) byInstrument[t.instrument] = { pnl: 0, trades: 0 };
    byInstrument[t.instrument].pnl += t.pnl;
    byInstrument[t.instrument].trades++;
  });

  return (
    <div className="space-y-4">
      {/* Hero P&L */}
      <div className="bg-white rounded-2xl border border-neutral-200 shadow-sm p-5">
        <p className="text-[10px] font-semibold text-neutral-400 uppercase tracking-widest mb-1">Session P&L</p>
        <p className={cn("text-4xl font-extrabold mb-1", total >= 0 ? "text-neutral-900" : "text-neutral-400")}>
          {total >= 0 ? "+" : ""}${total.toFixed(2)}
        </p>
        <p className="text-xs text-neutral-400">{trades.length} trades · {formatDate(TODAY)}</p>
        <div className="mt-4">
          <MiniPnlChart trades={trades} />
        </div>
      </div>

      {/* KPI grid */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        {[
          { label: "Win Rate", value: trades.length ? `${winRate}%` : "—" },
          { label: "Trades", value: trades.length.toString() },
          { label: "Avg Win", value: avgWin > 0 ? `$${avgWin.toFixed(0)}` : "—" },
          { label: "Profit Factor", value: pf },
        ].map(s => (
          <div key={s.label} className="bg-white rounded-2xl border border-neutral-200 shadow-sm p-4">
            <p className="text-[10px] font-semibold text-neutral-400 uppercase tracking-widest mb-1">{s.label}</p>
            <p className="text-xl font-extrabold text-neutral-900">{s.value}</p>
          </div>
        ))}
      </div>

      {/* By instrument */}
      {Object.keys(byInstrument).length > 0 && (
        <div className="bg-white rounded-2xl border border-neutral-200 shadow-sm p-5">
          <div className="flex items-center gap-2 mb-4">
            <BarChart2 className="w-4 h-4 text-neutral-400" />
            <p className="text-sm font-bold text-neutral-800">By Instrument</p>
          </div>
          <div className="space-y-2">
            {Object.entries(byInstrument).map(([sym, d]) => (
              <div key={sym} className="flex items-center gap-3">
                <span className="text-sm font-bold text-neutral-800 w-12">{sym}</span>
                <div className="flex-1 h-2 bg-neutral-100 rounded-full overflow-hidden">
                  <div className="h-2 rounded-full" style={{ width: `${Math.max(4, Math.abs(d.pnl) / Math.max(...Object.values(byInstrument).map(x => Math.abs(x.pnl))) * 100)}%`, background: d.pnl >= 0 ? "#111" : "#ddd" }} />
                </div>
                <span className={cn("text-sm font-extrabold w-20 text-right", d.pnl >= 0 ? "text-neutral-900" : "text-neutral-400")}>
                  {d.pnl >= 0 ? "+" : ""}${d.pnl.toFixed(2)}
                </span>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

// ─── Trades tab ───────────────────────────────────────────────────────────────
function Trades({ trades, allTrades, onAdd, onDelete, session, hasProTools }: {
  trades: Trade[];
  allTrades: Trade[];
  onAdd: (t: Omit<Trade, "id">) => void;
  onDelete: (id: string) => void;
  session: SessionInfo;
  hasProTools: boolean;
}) {
  const { openModal } = useProToolsModal();
  const [showForm, setShowForm] = useState(false);
  const [viewAll, setViewAll] = useState(false);
  const nowTime = new Date().toTimeString().slice(0, 5);
  const [form, setForm] = useState({ time: nowTime, instrument: "MES", direction: "Long" as "Long" | "Short", entry: "", exit: "", contracts: "1", notes: "" });

  const displayTrades = viewAll ? allTrades : trades;

  const handleAddClick = () => {
    if (!hasProTools) { openModal(); return; }
    if (!session.isActive) return;
    setShowForm(!showForm);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const entry = parseFloat(form.entry);
    const exit = parseFloat(form.exit);
    const contracts = parseInt(form.contracts);
    const tvMap: Record<string, number> = { ES: 12.50, NQ: 5.00, MNQ: 2.00, MES: 1.25, CL: 10.00, GC: 10.00 };
    const tv = tvMap[form.instrument] ?? 1.25;
    const ticks = Math.round((exit - entry) * 4) * (form.direction === "Long" ? 1 : -1);
    const pnl = ticks * tv * contracts;
    onAdd({ date: session.sessionDate, time: form.time, instrument: form.instrument, direction: form.direction, entry, exit, contracts, pnl, notes: form.notes });
    setForm(f => ({ ...f, entry: "", exit: "", notes: "" }));
    setShowForm(false);
  };

  return (
    <div>
      {/* Session status banner */}
      <div className={cn("flex items-center gap-3 rounded-2xl px-4 py-3 mb-5", session.isActive ? "bg-white border border-neutral-200" : "bg-neutral-900 text-white")}>
        {session.isActive ? (
          <>
            <span className="relative flex h-2.5 w-2.5 flex-shrink-0">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-neutral-900 opacity-40" />
              <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-neutral-900" />
            </span>
            <span className="text-xs font-bold text-neutral-900 flex-1">Session Active</span>
            <span className="text-[10px] text-neutral-400">{session.timeLabel}</span>
          </>
        ) : (
          <>
            <Clock className="w-4 h-4 text-neutral-400 flex-shrink-0" />
            <span className="text-xs font-bold flex-1">Market Closed</span>
            <span className="text-[10px] text-neutral-500">{session.timeLabel} · Next open 4:00 AM</span>
          </>
        )}
      </div>

      {/* Actions row */}
      <div className="flex items-center justify-between mb-4">
        {session.isActive ? (
          <button onClick={handleAddClick} className="inline-flex items-center gap-2 text-sm font-bold px-4 py-2.5 bg-neutral-900 text-white rounded-xl hover:bg-neutral-700 transition-colors">
            <Plus className="w-4 h-4" />
            {showForm && hasProTools ? "Cancel" : "Log Trade"}
          </button>
        ) : (
          <div className="inline-flex items-center gap-2 text-sm font-medium px-4 py-2.5 bg-neutral-100 text-neutral-400 rounded-xl select-none">
            <Plus className="w-4 h-4" />
            Log Trade
            <span className="text-[10px] font-bold px-1.5 py-0.5 bg-neutral-200 text-neutral-400 rounded-full">Session Closed</span>
          </div>
        )}
        {hasProTools && allTrades.length > trades.length && (
          <button onClick={() => setViewAll(!viewAll)} className="inline-flex items-center gap-1 text-xs font-semibold text-neutral-500 hover:text-neutral-900 transition-colors">
            {viewAll ? <><ChevronUp className="w-3.5 h-3.5" /> Today only</> : <><ChevronDown className="w-3.5 h-3.5" /> View all ({allTrades.length})</>}
          </button>
        )}
      </div>

      {showForm && session.isActive && hasProTools && (
        <form onSubmit={handleSubmit} className="bg-white rounded-2xl border border-neutral-200 shadow-sm p-5 mb-5">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-sm font-bold text-neutral-900">New Trade Entry</h3>
            <span className="text-[10px] font-semibold text-neutral-400">{formatDate(session.sessionDate)}</span>
          </div>
          <div className="grid grid-cols-2 gap-3 mb-3">
            <div>
              <label className="text-[10px] font-semibold text-neutral-500 uppercase tracking-wider block mb-1">Time</label>
              <input type="time" value={form.time} onChange={e => setForm(f => ({ ...f, time: e.target.value }))} className="w-full border border-neutral-200 rounded-xl px-3 py-2 text-sm font-medium text-neutral-800 focus:outline-none focus:border-neutral-400" />
            </div>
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
      </div>

      {displayTrades.length === 0 ? (
        <div className="text-center py-12 text-neutral-400 bg-white rounded-2xl border border-neutral-200">
          <BookOpen className="w-8 h-8 mx-auto mb-3 opacity-30" />
          <p className="text-sm font-medium">{session.isActive ? "No trades logged yet." : "No trades this session."}</p>
          <p className="text-xs mt-1">Session: 4:00 AM – 4:00 PM</p>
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
                  {trade.time && <span className="text-[10px] text-neutral-300">{trade.time}</span>}
                </div>
                <p className="text-xs text-neutral-500 truncate">{trade.notes || `${trade.contracts}x · Entry ${trade.entry} → ${trade.exit}`}</p>
              </div>
              <div className="text-right flex-shrink-0">
                <p className={cn("text-sm font-extrabold", trade.pnl >= 0 ? "text-neutral-900" : "text-neutral-400")}>
                  {trade.pnl >= 0 ? "+" : ""}${trade.pnl.toFixed(2)}
                </p>
                {hasProTools && trade.date === session.sessionDate && session.isActive && (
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
  const [allTrades, setAllTrades] = useState<Trade[]>([]);
  const [session] = useState<SessionInfo>(getSession);
  const [tab, setTab] = useState<"dashboard" | "trades">("dashboard");
  const hasProTools = user?.hasProTools ?? false;

  const displayTrades = hasProTools ? allTrades : SAMPLE;
  const sessionTrades = displayTrades.filter(t => t.date === session.sessionDate);

  useEffect(() => {
    if (user && hasProTools) setAllTrades(loadTrades(user.email));
  }, [user?.email, hasProTools]);

  const handleAdd = (t: Omit<Trade, "id">) => {
    const updated = [...allTrades, { ...t, id: crypto.randomUUID() }];
    setAllTrades(updated);
    if (user) saveTrades(user.email, updated);
  };

  const handleDelete = (id: string) => {
    const updated = allTrades.filter(t => t.id !== id);
    setAllTrades(updated);
    if (user) saveTrades(user.email, updated);
  };

  return (
    <div>
      <div className="mb-5">
        <div className="flex items-center gap-2 mb-2">
          <Zap className="w-4 h-4" style={{ color: "#D4A017" }} />
          <span className="text-[10px] font-bold uppercase tracking-widest" style={{ color: "#D4A017" }}>Pro Tools</span>
        </div>
        <h1 className="text-2xl sm:text-3xl font-bold text-neutral-900 mb-1">Trading Journal</h1>
        <p className="text-neutral-500 text-sm">Session: 4:00 AM – 4:00 PM · Resets daily.</p>
      </div>

      {!hasProTools && <ProToolsBanner />}

      {/* Tabs */}
      <div className="flex gap-1 bg-neutral-100 rounded-xl p-1 mb-5 w-fit">
        {(["dashboard", "trades"] as const).map(t => (
          <button key={t} onClick={() => setTab(t)} className={cn("text-sm font-semibold px-4 py-2 rounded-lg capitalize transition-all", tab === t ? "bg-white text-neutral-900 shadow-sm" : "text-neutral-500 hover:text-neutral-700")}>
            {t}
          </button>
        ))}
      </div>

      {tab === "dashboard" ? (
        <Dashboard trades={sessionTrades} />
      ) : (
        <Trades trades={sessionTrades} allTrades={displayTrades} onAdd={handleAdd} onDelete={handleDelete} session={session} hasProTools={hasProTools} />
      )}
    </div>
  );
}
