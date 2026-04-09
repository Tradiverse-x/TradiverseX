import { useState, useEffect } from "react";
import { Plus, Trash2, TrendingUp, TrendingDown, BookOpen, Zap } from "lucide-react";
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

const SAMPLE_TRADES: Trade[] = [
  { id: "s1", date: "2026-04-07", instrument: "MES", direction: "Long", entry: 5218.50, exit: 5231.25, contracts: 3, pnl: 191.25, notes: "ORB breakout, clean momentum" },
  { id: "s2", date: "2026-04-07", instrument: "ES", direction: "Short", entry: 5249.00, exit: 5233.75, contracts: 1, pnl: 762.50, notes: "Resistance rejection on VWAP" },
  { id: "s3", date: "2026-04-08", instrument: "MES", direction: "Long", entry: 5196.25, exit: 5188.75, contracts: 2, pnl: -75.00, notes: "Stopped out, false breakout" },
  { id: "s4", date: "2026-04-08", instrument: "MES", direction: "Short", entry: 5182.50, exit: 5165.00, contracts: 3, pnl: 262.50, notes: "Key level break, trailed stop" },
  { id: "s5", date: "2026-04-09", instrument: "ES", direction: "Long", entry: 5158.75, exit: 5172.50, contracts: 1, pnl: 687.50, notes: "Support bounce, 2R target hit" },
];

function getJournalKey(email: string) { return `tradiverse_journal_${email}`; }

function loadTrades(email: string): Trade[] {
  try {
    const raw = localStorage.getItem(getJournalKey(email));
    return raw ? JSON.parse(raw) : [];
  } catch { return []; }
}

function saveTrades(email: string, trades: Trade[]) {
  localStorage.setItem(getJournalKey(email), JSON.stringify(trades));
}

function JournalContent({ trades, onAdd, onDelete }: {
  trades: Trade[];
  onAdd: (t: Omit<Trade, "id">) => void;
  onDelete: (id: string) => void;
}) {
  const [form, setForm] = useState({ date: new Date().toISOString().split("T")[0], instrument: "MES", direction: "Long" as "Long" | "Short", entry: "", exit: "", contracts: "1", notes: "" });
  const [showForm, setShowForm] = useState(false);

  const wins = trades.filter(t => t.pnl > 0).length;
  const totalPnl = trades.reduce((s, t) => s + t.pnl, 0);
  const winRate = trades.length ? Math.round((wins / trades.length) * 100) : 0;
  const avgWin = trades.filter(t => t.pnl > 0).length ? trades.filter(t => t.pnl > 0).reduce((s, t) => s + t.pnl, 0) / trades.filter(t => t.pnl > 0).length : 0;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const entry = parseFloat(form.entry);
    const exit = parseFloat(form.exit);
    const contracts = parseInt(form.contracts);
    const tickValue = form.instrument === "ES" ? 12.50 : 1.25;
    const ticks = Math.round((exit - entry) * 4) * (form.direction === "Long" ? 1 : -1);
    const pnl = ticks * tickValue * contracts;
    onAdd({ date: form.date, instrument: form.instrument, direction: form.direction, entry, exit, contracts, pnl, notes: form.notes });
    setForm({ date: new Date().toISOString().split("T")[0], instrument: "MES", direction: "Long", entry: "", exit: "", contracts: "1", notes: "" });
    setShowForm(false);
  };

  return (
    <div>
      {/* Stats */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-6">
        {[
          { label: "Total P&L", value: `${totalPnl >= 0 ? "+" : ""}$${totalPnl.toFixed(2)}`, pos: totalPnl >= 0 },
          { label: "Win Rate", value: `${winRate}%`, pos: winRate >= 50 },
          { label: "Total Trades", value: trades.length.toString(), pos: true },
          { label: "Avg Win", value: `$${avgWin.toFixed(2)}`, pos: true },
        ].map(s => (
          <div key={s.label} className="bg-white rounded-2xl border border-neutral-200 shadow-sm p-4">
            <p className="text-[10px] font-semibold text-neutral-400 uppercase tracking-widest mb-1">{s.label}</p>
            <p className={cn("text-xl font-extrabold", s.pos ? "text-neutral-900" : "text-neutral-500")}>{s.value}</p>
          </div>
        ))}
      </div>

      {/* Add trade */}
      <div className="mb-5">
        <button onClick={() => setShowForm(!showForm)} className="inline-flex items-center gap-2 text-sm font-bold px-4 py-2.5 bg-neutral-900 text-white rounded-xl hover:bg-neutral-700 transition-colors">
          <Plus className="w-4 h-4" />
          {showForm ? "Cancel" : "Log Trade"}
        </button>
      </div>

      {showForm && (
        <form onSubmit={handleSubmit} className="bg-white rounded-2xl border border-neutral-200 shadow-sm p-5 mb-5">
          <h3 className="text-sm font-bold text-neutral-900 mb-4">New Trade Entry</h3>
          <div className="grid grid-cols-2 gap-3 mb-3">
            <div>
              <label className="text-[10px] font-semibold text-neutral-500 uppercase tracking-wider block mb-1">Date</label>
              <input type="date" value={form.date} onChange={e => setForm(f => ({ ...f, date: e.target.value }))} className="w-full border border-neutral-200 rounded-xl px-3 py-2 text-sm font-medium text-neutral-800 focus:outline-none focus:border-neutral-400" required />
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

      {/* Trade list */}
      {trades.length === 0 ? (
        <div className="text-center py-12 text-neutral-400">
          <BookOpen className="w-8 h-8 mx-auto mb-3 opacity-30" />
          <p className="text-sm font-medium">No trades logged yet.</p>
          <p className="text-xs mt-1">Click "Log Trade" to add your first entry.</p>
        </div>
      ) : (
        <div className="space-y-2">
          {[...trades].reverse().map(trade => (
            <div key={trade.id} className="bg-white rounded-2xl border border-neutral-200 shadow-sm p-4 flex items-center gap-4">
              <div className={cn("w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0", trade.pnl >= 0 ? "bg-neutral-900" : "bg-neutral-200")}>
                {trade.pnl >= 0 ? <TrendingUp className="w-4 h-4 text-white" /> : <TrendingDown className="w-4 h-4 text-neutral-500" />}
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2 mb-0.5">
                  <span className="text-sm font-bold text-neutral-900">{trade.instrument}</span>
                  <span className={cn("text-[10px] font-bold px-1.5 py-0.5 rounded-full", trade.direction === "Long" ? "bg-neutral-100 text-neutral-600" : "bg-neutral-200 text-neutral-700")}>{trade.direction}</span>
                  <span className="text-[10px] text-neutral-400">{trade.date}</span>
                </div>
                <p className="text-xs text-neutral-500 truncate">{trade.notes || `${trade.contracts} contract${trade.contracts > 1 ? "s" : ""} · Entry ${trade.entry} → Exit ${trade.exit}`}</p>
              </div>
              <div className="text-right flex-shrink-0">
                <p className={cn("text-sm font-extrabold", trade.pnl >= 0 ? "text-neutral-900" : "text-neutral-400")}>
                  {trade.pnl >= 0 ? "+" : ""}${trade.pnl.toFixed(2)}
                </p>
                <button onClick={() => onDelete(trade.id)} className="text-[10px] text-neutral-300 hover:text-red-400 transition-colors mt-0.5"><Trash2 className="w-3 h-3" /></button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default function TradingJournalPage() {
  const { user } = useAuth();
  const [trades, setTrades] = useState<Trade[]>([]);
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
        <div className="flex items-center gap-2 text-neutral-500 text-sm font-medium mb-2">
          <Zap className="w-4 h-4" style={{ color: "#D4A017" }} />
          <span className="text-[10px] font-bold uppercase tracking-widest" style={{ color: "#D4A017" }}>Pro Tools</span>
        </div>
        <h1 className="text-2xl sm:text-3xl font-bold text-neutral-900 mb-1">Trading Journal</h1>
        <p className="text-neutral-500 text-sm">Log every trade. Track your edge. Build accountability.</p>
      </div>

      <ProToolsGate enabled={hasProTools} featureName="trading journal">
        <JournalContent
          trades={hasProTools ? trades : SAMPLE_TRADES}
          onAdd={handleAdd}
          onDelete={handleDelete}
        />
      </ProToolsGate>
    </div>
  );
}
