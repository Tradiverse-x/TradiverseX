import { useEffect, useState } from "react";
import { TrendingUp, TrendingDown, Target, Zap, BarChart2, ArrowLeft } from "lucide-react";
import { Link } from "wouter";
import { useAuth } from "@/context/AuthContext";
import ProToolsGate from "@/components/ProToolsGate";
import { cn, fmtDollar, fmtPnl } from "@/lib/utils";

interface Trade { id: string; date: string; instrument: string; direction: string; pnl: number; }

const TODAY = new Date().toISOString().split("T")[0];
const DEMO_TRADES: Trade[] = [
  { id: "s1", date: TODAY,         instrument: "MES", direction: "Long",  pnl: 191.25  },
  { id: "s2", date: TODAY,         instrument: "ES",  direction: "Short", pnl: 762.50  },
  { id: "s3", date: TODAY,         instrument: "MES", direction: "Long",  pnl: -75.00  },
  { id: "s4", date: TODAY,         instrument: "MES", direction: "Short", pnl: 262.50  },
  { id: "s5", date: TODAY,         instrument: "ES",  direction: "Long",  pnl: 687.50  },
  { id: "s6", date: "2026-04-08",  instrument: "MES", direction: "Long",  pnl: 93.75   },
  { id: "s7", date: "2026-04-08",  instrument: "NQ",  direction: "Short", pnl: 312.50  },
  { id: "s8", date: "2026-04-07",  instrument: "ES",  direction: "Long",  pnl: 953.75  },
  { id: "s9", date: "2026-04-04",  instrument: "MES", direction: "Short", pnl: 187.50  },
  { id: "s10",date: "2026-04-03",  instrument: "ES",  direction: "Long",  pnl: -187.50 },
  { id: "s11",date: "2026-04-03",  instrument: "MES", direction: "Short", pnl: 375.00  },
  { id: "s12",date: "2026-04-02",  instrument: "NQ",  direction: "Long",  pnl: -125.00 },
];

async function fetchTrades(email: string): Promise<Trade[]> {
  try {
    const res = await fetch(`/api/trades/${encodeURIComponent(email)}`);
    if (!res.ok) return [];
    return await res.json() as Trade[];
  } catch { return []; }
}

function AnalyticsContent({ trades }: { trades: Trade[] }) {
  const wins = trades.filter(t => t.pnl > 0);
  const losses = trades.filter(t => t.pnl < 0);
  const totalPnl = trades.reduce((s, t) => s + t.pnl, 0);
  const winRate = trades.length ? Math.round((wins.length / trades.length) * 100) : 0;
  const avgWin = wins.length ? wins.reduce((s, t) => s + t.pnl, 0) / wins.length : 0;
  const avgLoss = losses.length ? losses.reduce((s, t) => s + t.pnl, 0) / losses.length : 0;
  const bestTrade = trades.length ? Math.max(...trades.map(t => t.pnl)) : 0;
  const worstTrade = trades.length ? Math.min(...trades.map(t => t.pnl)) : 0;
  const profitFactor = losses.length && avgLoss !== 0 ? Math.abs(avgWin / avgLoss) : 0;

  const recent = trades.slice(-10);
  const maxAbs = Math.max(...recent.map(t => Math.abs(t.pnl)), 1);

  const byInstrument: Record<string, { trades: number; pnl: number }> = {};
  trades.forEach(t => {
    if (!byInstrument[t.instrument]) byInstrument[t.instrument] = { trades: 0, pnl: 0 };
    byInstrument[t.instrument].trades++;
    byInstrument[t.instrument].pnl += t.pnl;
  });

  return (
    <div>
      {/* KPI grid */}
      <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 mb-6">
        {[
          { label: "Total P&L", value: fmtPnl(totalPnl), sub: `${trades.length} trades`, icon: TrendingUp, pos: totalPnl >= 0 },
          { label: "Win Rate", value: `${winRate}%`, sub: `${wins.length}W / ${losses.length}L`, icon: Target, pos: winRate >= 50 },
          { label: "Profit Factor", value: profitFactor ? profitFactor.toFixed(2) : "—", sub: "Avg win / avg loss", icon: BarChart2, pos: profitFactor >= 1 },
          { label: "Avg Win", value: `$${fmtDollar(avgWin)}`, sub: `${wins.length} winning trades`, icon: TrendingUp, pos: true },
          { label: "Avg Loss", value: `$${fmtDollar(Math.abs(avgLoss))}`, sub: `${losses.length} losing trades`, icon: TrendingDown, pos: false },
          { label: "Best Trade", value: `+$${fmtDollar(bestTrade)}`, sub: "Single trade high", icon: TrendingUp, pos: true },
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

      {/* Insight strip */}
      <div className="rounded-2xl px-4 py-3 mb-4 flex items-center gap-3" style={{ background: "rgba(196,145,42,0.06)", border: "1px solid rgba(196,145,42,0.18)" }}>
        <span className="text-base">💡</span>
        <div className="text-[12px] text-neutral-700 leading-tight">
          <span className="font-bold" style={{ color: "#C4912A" }}>Your edge: </span>
          {avgWin > Math.abs(avgLoss) ? "Avg Win > Avg Loss — your R:R is working." : "Focus: grow avg win relative to avg loss."}
          <span className="mx-2 text-neutral-300">·</span>
          <span className="text-neutral-500">Focus: improve consistency</span>
        </div>
      </div>

      {/* P&L Bar Chart */}
      <div className="bg-white rounded-2xl border border-neutral-200 shadow-sm p-5 mb-4">
        <h3 className="text-sm font-bold text-neutral-800 mb-4">Recent Trade P&L</h3>
        {recent.length === 0 ? (
          <div className="text-center py-8 text-neutral-400 text-sm">No trades yet</div>
        ) : (
          <div className="flex items-end gap-1.5 h-32">
            {recent.map((t, i) => {
              const height = Math.max(4, Math.round((Math.abs(t.pnl) / maxAbs) * 110));
              return (
                <div key={i} className="flex-1 flex flex-col items-center justify-end group relative">
                  <div className="absolute bottom-full mb-1 hidden group-hover:block text-[9px] font-bold bg-neutral-900 text-white px-1.5 py-0.5 rounded whitespace-nowrap z-10">
                    {fmtPnl(t.pnl, 0)}
                  </div>
                  <div className={cn("w-full rounded-t transition-all", t.pnl >= 0 ? "bg-neutral-900" : "bg-neutral-300")} style={{ height }} />
                </div>
              );
            })}
          </div>
        )}
      </div>

      {/* By instrument */}
      {Object.keys(byInstrument).length > 0 && (
        <div className="bg-white rounded-2xl border border-neutral-200 shadow-sm p-5">
          <h3 className="text-sm font-bold text-neutral-800 mb-3">By Instrument</h3>
          <div className="space-y-2">
            {Object.entries(byInstrument).map(([symbol, data]) => (
              <div key={symbol} className="flex items-center justify-between py-2 border-b border-neutral-100 last:border-0">
                <div className="flex items-center gap-2">
                  <span className="text-sm font-bold text-neutral-800 w-12">{symbol}</span>
                  <span className="text-xs text-neutral-400">{data.trades} trades</span>
                </div>
                <span className={cn("text-sm font-bold", data.pnl >= 0 ? "text-neutral-900" : "text-neutral-400")}>
                  {fmtPnl(data.pnl)}
                </span>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

export default function AnalyticsDashboardPage() {
  const { user } = useAuth();
  const hasProTools = user?.hasProTools ?? false;
  const [trades, setTrades] = useState<Trade[]>([]);

  const isDemo = user?.email === "demo@tradiverse.x";

  useEffect(() => {
    if (user && hasProTools && !isDemo) fetchTrades(user.email).then(setTrades);
  }, [user?.email, hasProTools]);

  return (
    <div>
      <Link href="/pro-tools" className="inline-flex items-center gap-1.5 text-sm font-medium text-neutral-500 hover:text-neutral-900 transition-colors mb-5">
        <ArrowLeft className="w-4 h-4" />
        Pro Tools
      </Link>
      <div className="mb-6">
        <div className="flex items-center gap-2 mb-2">
          <Zap className="w-4 h-4" style={{ color: "#D4A017" }} />
          <span className="text-[10px] font-bold uppercase tracking-widest" style={{ color: "#D4A017" }}>Pro Tools</span>
        </div>
        <h1 className="text-2xl sm:text-3xl font-bold text-neutral-900 mb-1">Analytics Dashboard</h1>
        <p className="text-neutral-500 text-sm">Deep-dive metrics from your trading journal data.</p>
      </div>

      <ProToolsGate enabled={hasProTools} isPremium={user?.isPremium} featureName="analytics">
        <AnalyticsContent trades={hasProTools ? trades : DEMO_TRADES} />
      </ProToolsGate>
    </div>
  );
}
