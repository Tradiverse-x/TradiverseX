import { useState } from "react";
import { TrendingUp, TrendingDown, Target, Zap, BarChart2 } from "lucide-react";
import { useAuth } from "@/context/AuthContext";
import { useProToolsModal } from "@/context/ProToolsContext";
import ProToolsBanner from "@/components/ProToolsBanner";
import { cn } from "@/lib/utils";

interface Trade { id: string; date: string; time?: string; instrument: string; direction: string; pnl: number; }

const TODAY = new Date().toISOString().split("T")[0];
const SAMPLE_TRADES: Trade[] = [
  { id: "s1",  date: TODAY, time: "08:45", instrument: "ES",  direction: "Long",  pnl: 662.50  },
  { id: "s2",  date: TODAY, time: "09:30", instrument: "MES", direction: "Short", pnl: 103.13  },
  { id: "s3",  date: TODAY, time: "10:15", instrument: "MES", direction: "Long",  pnl: -75.00  },
  { id: "s4",  date: TODAY, time: "11:00", instrument: "MES", direction: "Short", pnl: 262.50  },
  { id: "s5",  date: TODAY, time: "13:30", instrument: "ES",  direction: "Long",  pnl: 687.50  },
  { id: "s6",  date: "2026-04-08", time: "08:55", instrument: "MES", direction: "Long",  pnl: 191.25  },
  { id: "s7",  date: "2026-04-08", time: "10:20", instrument: "ES",  direction: "Short", pnl: 762.50  },
  { id: "s8",  date: "2026-04-08", time: "12:45", instrument: "MES", direction: "Long",  pnl: -37.50  },
  { id: "s9",  date: "2026-04-07", time: "09:00", instrument: "NQ",  direction: "Long",  pnl: 450.00  },
  { id: "s10", date: "2026-04-07", time: "14:15", instrument: "NQ",  direction: "Short", pnl: -200.00 },
];

function loadTrades(email: string): Trade[] {
  try { return JSON.parse(localStorage.getItem(`tradiverse_journal_${email}`) ?? "[]"); } catch { return []; }
}

// ─── SVG bar chart ────────────────────────────────────────────────────────────
function BarChart({ data, labelKey, valueKey, height = 100 }: { data: Record<string, number>; labelKey?: string; valueKey?: string; height?: number }) {
  const entries = Object.entries(data);
  if (!entries.length) return <div className="text-center py-8 text-neutral-400 text-sm">No data</div>;
  const maxAbs = Math.max(...entries.map(([, v]) => Math.abs(v)), 1);
  return (
    <div className="flex items-end gap-1.5" style={{ height }}>
      {entries.map(([label, value]) => {
        const h = Math.max(4, Math.round((Math.abs(value) / maxAbs) * (height - 20)));
        return (
          <div key={label} className="flex-1 flex flex-col items-center gap-1 group relative">
            <div className="absolute bottom-full mb-1 hidden group-hover:block text-[9px] font-bold bg-neutral-900 text-white px-1.5 py-0.5 rounded whitespace-nowrap z-10">
              {value >= 0 ? "+" : ""}${value.toFixed(0)}
            </div>
            <div className={cn("w-full rounded-t", value >= 0 ? "bg-neutral-900" : "bg-neutral-300")} style={{ height: h }} />
            <span className="text-[9px] text-neutral-400 font-medium truncate w-full text-center">{label}</span>
          </div>
        );
      })}
    </div>
  );
}

// ─── Time heatmap (hour-of-day) ───────────────────────────────────────────────
function TimeHeatmap({ trades }: { trades: Trade[] }) {
  const hours: Record<string, { pnl: number; count: number }> = {};
  for (let h = 4; h < 16; h++) {
    const label = `${h % 12 || 12}${h < 12 ? "am" : "pm"}`;
    hours[label] = { pnl: 0, count: 0 };
  }
  trades.forEach(t => {
    if (!t.time) return;
    const h = parseInt(t.time.split(":")[0]);
    const label = `${h % 12 || 12}${h < 12 ? "am" : "pm"}`;
    if (hours[label]) { hours[label].pnl += t.pnl; hours[label].count++; }
  });

  const allPnl = Object.values(hours).map(h => h.pnl);
  const maxAbs = Math.max(...allPnl.map(Math.abs), 1);

  return (
    <div className="grid grid-cols-6 gap-1.5 sm:grid-cols-12">
      {Object.entries(hours).map(([label, data]) => {
        const intensity = Math.abs(data.pnl) / maxAbs;
        const bg = data.count === 0 ? "bg-neutral-50 border border-neutral-200" :
          data.pnl > 0 ? `bg-neutral-900` : `bg-neutral-300`;
        const opacity = data.count > 0 ? Math.max(0.3, intensity) : 1;
        return (
          <div key={label} className={cn("rounded-xl p-2 flex flex-col items-center gap-1 group relative", bg)} style={{ opacity }}>
            <div className="absolute bottom-full mb-1 hidden group-hover:block text-[9px] font-bold bg-neutral-900 text-white px-1.5 py-0.5 rounded whitespace-nowrap z-10">
              {data.count > 0 ? `${data.pnl >= 0 ? "+" : ""}$${data.pnl.toFixed(0)} · ${data.count}T` : "No trades"}
            </div>
            <span className={cn("text-[9px] font-bold", data.count > 0 ? (data.pnl > 0 ? "text-white" : "text-neutral-700") : "text-neutral-300")}>{label}</span>
            {data.count > 0 && <span className={cn("text-[8px]", data.pnl > 0 ? "text-neutral-400" : "text-neutral-500")}>{data.count}T</span>}
          </div>
        );
      })}
    </div>
  );
}

// ─── Page ─────────────────────────────────────────────────────────────────────
export default function AnalyticsDashboardPage() {
  const { user } = useAuth();
  const { openModal } = useProToolsModal();
  const hasProTools = user?.hasProTools ?? false;
  const trades = hasProTools ? loadTrades(user?.email ?? "") : SAMPLE_TRADES;

  const wins   = trades.filter(t => t.pnl > 0);
  const losses = trades.filter(t => t.pnl < 0);
  const total  = trades.reduce((s, t) => s + t.pnl, 0);
  const winRate = trades.length ? Math.round((wins.length / trades.length) * 100) : 0;
  const avgWin  = wins.length   ? wins.reduce((s, t) => s + t.pnl, 0) / wins.length : 0;
  const avgLoss = losses.length ? Math.abs(losses.reduce((s, t) => s + t.pnl, 0) / losses.length) : 0;
  const pf = avgLoss ? avgWin / avgLoss : 0;
  const best  = trades.length ? Math.max(...trades.map(t => t.pnl)) : 0;
  const worst = trades.length ? Math.min(...trades.map(t => t.pnl)) : 0;

  // Instrument P&L
  const byInstr: Record<string, number> = {};
  trades.forEach(t => { byInstr[t.instrument] = (byInstr[t.instrument] ?? 0) + t.pnl; });

  // Direction breakdown
  const longPnl  = trades.filter(t => t.direction === "Long").reduce((s, t) => s + t.pnl, 0);
  const shortPnl = trades.filter(t => t.direction === "Short").reduce((s, t) => s + t.pnl, 0);

  // Recent P&L per trade
  const recentPnl = Object.fromEntries(trades.slice(-10).map((t, i) => [`#${i + 1}`, t.pnl]));

  const guard = (fn: () => void) => () => { if (!hasProTools) { openModal(); return; } fn(); };

  return (
    <div>
      <div className="mb-5">
        <div className="flex items-center gap-2 mb-2">
          <Zap className="w-4 h-4" style={{ color: "#D4A017" }} />
          <span className="text-[10px] font-bold uppercase tracking-widest" style={{ color: "#D4A017" }}>Pro Tools</span>
        </div>
        <h1 className="text-2xl sm:text-3xl font-bold text-neutral-900 mb-1">Analytics Dashboard</h1>
        <p className="text-neutral-500 text-sm">Deep-dive metrics from your trading journal data.</p>
      </div>

      {!hasProTools && <ProToolsBanner />}

      {/* KPI grid */}
      <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 mb-5">
        {[
          { label: "Total P&L", value: `${total >= 0 ? "+" : ""}$${total.toFixed(2)}`, sub: `${trades.length} trades`, icon: TrendingUp, pos: total >= 0 },
          { label: "Win Rate",  value: `${winRate}%`, sub: `${wins.length}W / ${losses.length}L`, icon: Target, pos: winRate >= 50 },
          { label: "Profit Factor", value: pf ? pf.toFixed(2) : "—", sub: "Avg win ÷ avg loss", icon: BarChart2, pos: pf >= 1 },
          { label: "Avg Win",   value: avgWin  ? `$${avgWin.toFixed(2)}` : "—", sub: `${wins.length} wins`,   icon: TrendingUp,   pos: true },
          { label: "Avg Loss",  value: avgLoss ? `$${avgLoss.toFixed(2)}` : "—", sub: `${losses.length} losses`, icon: TrendingDown, pos: false },
          { label: "Best Trade",value: `+$${best.toFixed(2)}`, sub: "Single trade high", icon: TrendingUp, pos: true },
        ].map(({ label, value, sub, icon: Icon, pos }) => (
          <div key={label} className="bg-white rounded-2xl border border-neutral-200 shadow-sm p-4">
            <div className="flex items-center justify-between mb-2">
              <p className="text-[10px] font-semibold text-neutral-400 uppercase tracking-widest">{label}</p>
              <Icon className={cn("w-3.5 h-3.5", pos ? "text-neutral-600" : "text-neutral-400")} />
            </div>
            <p className={cn("text-xl font-extrabold", pos ? "text-neutral-900" : "text-neutral-400")}>{value}</p>
            <p className="text-[10px] text-neutral-400 mt-0.5">{sub}</p>
          </div>
        ))}
      </div>

      {/* P&L per trade */}
      <div className="bg-white rounded-2xl border border-neutral-200 shadow-sm p-5 mb-4">
        <h3 className="text-sm font-bold text-neutral-800 mb-4">Recent Trade P&L</h3>
        <BarChart data={recentPnl} height={100} />
      </div>

      {/* Trade time performance */}
      <div className="bg-white rounded-2xl border border-neutral-200 shadow-sm p-5 mb-4">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-sm font-bold text-neutral-800">Trade Time Performance</h3>
          <span className="text-[10px] text-neutral-400">Hover for details</span>
        </div>
        <p className="text-[11px] text-neutral-400 mb-3">P&L by hour of day — session 4:00 AM to 4:00 PM</p>
        <TimeHeatmap trades={trades} />
        <div className="flex items-center gap-4 mt-3">
          <div className="flex items-center gap-1.5"><div className="w-3 h-3 rounded bg-neutral-900" /><span className="text-[10px] text-neutral-500">Profitable hour</span></div>
          <div className="flex items-center gap-1.5"><div className="w-3 h-3 rounded bg-neutral-300" /><span className="text-[10px] text-neutral-500">Losing hour</span></div>
        </div>
      </div>

      {/* Direction breakdown */}
      <div className="grid grid-cols-2 gap-4 mb-4">
        <div className="bg-white rounded-2xl border border-neutral-200 shadow-sm p-5">
          <h3 className="text-sm font-bold text-neutral-800 mb-3">Long vs Short</h3>
          {[
            { label: "Long",  pnl: longPnl,  count: trades.filter(t => t.direction === "Long").length },
            { label: "Short", pnl: shortPnl, count: trades.filter(t => t.direction === "Short").length },
          ].map(row => (
            <div key={row.label} className="flex items-center justify-between py-2 border-b border-neutral-100 last:border-0">
              <div>
                <span className="text-xs font-bold text-neutral-800">{row.label}</span>
                <span className="text-[10px] text-neutral-400 ml-2">{row.count}T</span>
              </div>
              <span className={cn("text-sm font-bold", row.pnl >= 0 ? "text-neutral-900" : "text-neutral-400")}>
                {row.pnl >= 0 ? "+" : ""}${row.pnl.toFixed(2)}
              </span>
            </div>
          ))}
        </div>

        <div className="bg-white rounded-2xl border border-neutral-200 shadow-sm p-5">
          <h3 className="text-sm font-bold text-neutral-800 mb-3">By Instrument</h3>
          <div className="space-y-1.5">
            {Object.entries(byInstr).map(([sym, pnl]) => (
              <div key={sym} className="flex items-center justify-between py-1.5 border-b border-neutral-100 last:border-0">
                <span className="text-xs font-bold text-neutral-800">{sym}</span>
                <span className={cn("text-sm font-bold", pnl >= 0 ? "text-neutral-900" : "text-neutral-400")}>
                  {pnl >= 0 ? "+" : ""}${pnl.toFixed(2)}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Win/loss streak */}
      <div className="bg-white rounded-2xl border border-neutral-200 shadow-sm p-5">
        <h3 className="text-sm font-bold text-neutral-800 mb-4">Win / Loss Distribution</h3>
        <BarChart data={Object.fromEntries(trades.map((t, i) => [`#${i + 1}`, t.pnl >= 0 ? avgWin : -avgLoss]))} height={70} />
        <div className="flex items-center justify-between mt-3 text-xs text-neutral-500">
          <span>Best: <strong className="text-neutral-800">+${best.toFixed(2)}</strong></span>
          <span>Worst: <strong className="text-neutral-500">${worst.toFixed(2)}</strong></span>
          <button onClick={guard(() => {})} className="text-[10px] font-bold text-neutral-400 hover:text-neutral-700 border border-neutral-200 rounded-lg px-2 py-1 transition-colors">
            Export CSV
          </button>
        </div>
      </div>
    </div>
  );
}
