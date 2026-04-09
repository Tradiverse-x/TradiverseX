import { useState, useEffect } from "react";
import { ChevronLeft, ChevronRight, Zap } from "lucide-react";
import { useAuth } from "@/context/AuthContext";
import { useProToolsModal } from "@/context/ProToolsContext";
import ProToolsBanner from "@/components/ProToolsBanner";
import { cn } from "@/lib/utils";

interface DayData { pnl: number; trades: number; }
type CalData = Record<string, DayData>;

const SAMPLE_DATA: CalData = {
  "2026-04-01": { pnl: 312.50,  trades: 2 },
  "2026-04-02": { pnl: -187.50, trades: 3 },
  "2026-04-03": { pnl: 525.00,  trades: 2 },
  "2026-04-04": { pnl: 187.50,  trades: 1 },
  "2026-04-07": { pnl: 953.75,  trades: 2 },
  "2026-04-08": { pnl: 187.50,  trades: 2 },
  "2026-04-09": { pnl: 687.50,  trades: 1 },
  "2026-04-10": { pnl: -250.00, trades: 2 },
  "2026-04-11": { pnl: 375.00,  trades: 3 },
  "2026-04-14": { pnl: -125.00, trades: 1 },
  "2026-04-15": { pnl: 437.50,  trades: 2 },
  "2026-04-16": { pnl: 812.50,  trades: 3 },
};

function getJournalKey(email: string) { return `tradiverse_journal_${email}`; }
function buildFromJournal(email: string): CalData {
  try {
    const trades = JSON.parse(localStorage.getItem(getJournalKey(email)) ?? "[]") as Array<{ date: string; pnl: number }>;
    const data: CalData = {};
    trades.forEach(t => {
      if (!data[t.date]) data[t.date] = { pnl: 0, trades: 0 };
      data[t.date].pnl += t.pnl;
      data[t.date].trades++;
    });
    return data;
  } catch { return {}; }
}

const MONTHS = ["January","February","March","April","May","June","July","August","September","October","November","December"];
const DAYS_SHORT = ["Sun","Mon","Tue","Wed","Thu","Fri","Sat"];

interface SelectedDay { date: string; data: DayData; }

export default function TradingCalendarPage() {
  const { user } = useAuth();
  const { openModal } = useProToolsModal();
  const hasProTools = user?.hasProTools ?? false;
  const [calData, setCalData] = useState<CalData>({});
  const [selected, setSelected] = useState<SelectedDay | null>(null);

  const now = new Date();
  const [year, setYear] = useState(now.getFullYear());
  const [month, setMonth] = useState(now.getMonth());

  useEffect(() => {
    if (user && hasProTools) setCalData(buildFromJournal(user.email));
    else setCalData(SAMPLE_DATA);
  }, [user?.email, hasProTools]);

  const firstDay = new Date(year, month, 1).getDay();
  const daysInMonth = new Date(year, month + 1, 0).getDate();
  const cells = [...Array(firstDay).fill(null), ...Array.from({ length: daysInMonth }, (_, i) => i + 1)];

  const monthData = Object.entries(calData).filter(([d]) => {
    const [y, m] = d.split("-").map(Number);
    return y === year && m === month + 1;
  });
  const monthPnl  = monthData.reduce((s, [, d]) => s + d.pnl, 0);
  const greenDays = monthData.filter(([, d]) => d.pnl > 0).length;
  const redDays   = monthData.filter(([, d]) => d.pnl < 0).length;

  const prev = () => { if (month === 0) { setMonth(11); setYear(y => y - 1); } else setMonth(m => m - 1); };
  const next = () => { if (month === 11) { setMonth(0); setYear(y => y + 1); } else setMonth(m => m + 1); };

  const handleDayClick = (dateStr: string, dayData: DayData | undefined) => {
    if (!hasProTools) { openModal(); return; }
    if (dayData) setSelected(selected?.date === dateStr ? null : { date: dateStr, data: dayData });
  };

  return (
    <div>
      <div className="mb-5">
        <div className="flex items-center gap-2 mb-2">
          <Zap className="w-4 h-4" style={{ color: "#D4A017" }} />
          <span className="text-[10px] font-bold uppercase tracking-widest" style={{ color: "#D4A017" }}>Pro Tools</span>
        </div>
        <h1 className="text-2xl sm:text-3xl font-bold text-neutral-900 mb-1">Trading Calendar</h1>
        <p className="text-neutral-500 text-sm">Visualize your P&L patterns by day, week, and month.</p>
      </div>

      {!hasProTools && <ProToolsBanner />}

      {/* Month summary */}
      <div className="grid grid-cols-3 gap-3 mb-5">
        {[
          { label: "Month P&L", value: `${monthPnl >= 0 ? "+" : ""}$${monthPnl.toFixed(2)}`, color: monthPnl >= 0 ? "text-neutral-900" : "text-neutral-400" },
          { label: "Green Days", value: greenDays.toString(), color: "text-neutral-900" },
          { label: "Red Days",   value: redDays.toString(),   color: "text-neutral-400" },
        ].map(s => (
          <div key={s.label} className="bg-white rounded-2xl border border-neutral-200 shadow-sm p-4 text-center">
            <p className="text-[10px] font-semibold text-neutral-400 uppercase tracking-widest mb-1">{s.label}</p>
            <p className={cn("text-2xl font-extrabold", s.color)}>{s.value}</p>
          </div>
        ))}
      </div>

      {/* Calendar */}
      <div className="bg-white rounded-2xl border border-neutral-200 shadow-sm p-5">
        {/* Nav */}
        <div className="flex items-center justify-between mb-5">
          <button onClick={prev} className="w-8 h-8 flex items-center justify-center rounded-lg hover:bg-neutral-100 transition-colors">
            <ChevronLeft className="w-4 h-4 text-neutral-600" />
          </button>
          <h2 className="text-base font-bold text-neutral-900">{MONTHS[month]} {year}</h2>
          <button onClick={next} className="w-8 h-8 flex items-center justify-center rounded-lg hover:bg-neutral-100 transition-colors">
            <ChevronRight className="w-4 h-4 text-neutral-600" />
          </button>
        </div>

        {/* Day headers */}
        <div className="grid grid-cols-7 gap-1 mb-2">
          {DAYS_SHORT.map(d => <div key={d} className="text-center text-[10px] font-bold text-neutral-400 uppercase py-1">{d}</div>)}
        </div>

        {/* Day grid */}
        <div className="grid grid-cols-7 gap-1">
          {cells.map((day, i) => {
            if (!day) return <div key={i} />;
            const dateStr = `${year}-${String(month + 1).padStart(2, "0")}-${String(day).padStart(2, "0")}`;
            const d = calData[dateStr];
            const isToday = dateStr === now.toISOString().split("T")[0];
            const isSelected = selected?.date === dateStr;
            return (
              <button
                key={i}
                onClick={() => handleDayClick(dateStr, d)}
                className={cn(
                  "rounded-xl p-1.5 min-h-[54px] flex flex-col items-center justify-start transition-all text-left w-full",
                  d ? (d.pnl >= 0 ? "bg-neutral-900 hover:bg-neutral-800" : "bg-neutral-100 hover:bg-neutral-200") : "bg-neutral-50 hover:bg-neutral-100",
                  isSelected && "ring-2 ring-offset-1",
                  isSelected && (d?.pnl ?? 0) >= 0 ? "ring-neutral-400" : "ring-neutral-300",
                  isToday && !d && "border-2 border-neutral-300 bg-white"
                )}
              >
                <span className={cn("text-[10px] font-bold", d ? (d.pnl >= 0 ? "text-neutral-300" : "text-neutral-500") : "text-neutral-400")}>{day}</span>
                {d && (
                  <>
                    <span className={cn("text-[9px] font-extrabold mt-0.5 leading-tight", d.pnl >= 0 ? "text-white" : "text-neutral-600")}>
                      {d.pnl >= 0 ? "+" : ""}${Math.abs(d.pnl) >= 1000 ? `${(d.pnl / 1000).toFixed(1)}k` : d.pnl.toFixed(0)}
                    </span>
                    <span className={cn("text-[8px] font-medium", d.pnl >= 0 ? "text-neutral-500" : "text-neutral-400")}>{d.trades}T</span>
                  </>
                )}
              </button>
            );
          })}
        </div>

        {/* Legend */}
        <div className="flex items-center gap-4 mt-4 pt-4 border-t border-neutral-100 flex-wrap">
          <div className="flex items-center gap-1.5"><div className="w-3 h-3 rounded bg-neutral-900" /><span className="text-[10px] text-neutral-500">Profitable</span></div>
          <div className="flex items-center gap-1.5"><div className="w-3 h-3 rounded bg-neutral-200" /><span className="text-[10px] text-neutral-500">Losing</span></div>
          <div className="flex items-center gap-1.5"><div className="w-3 h-3 rounded bg-neutral-50 border border-neutral-200" /><span className="text-[10px] text-neutral-500">No trades</span></div>
        </div>
      </div>

      {/* Selected day detail */}
      {selected && hasProTools && (
        <div className="mt-4 bg-white rounded-2xl border border-neutral-200 shadow-sm p-5">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-[10px] font-semibold text-neutral-400 uppercase tracking-widest mb-1">
                {new Date(selected.date + "T12:00:00").toLocaleDateString("en-US", { weekday: "long", month: "long", day: "numeric" })}
              </p>
              <p className={cn("text-2xl font-extrabold", selected.data.pnl >= 0 ? "text-neutral-900" : "text-neutral-400")}>
                {selected.data.pnl >= 0 ? "+" : ""}${selected.data.pnl.toFixed(2)}
              </p>
            </div>
            <span className="text-sm text-neutral-400">{selected.data.trades} trade{selected.data.trades !== 1 ? "s" : ""}</span>
          </div>
        </div>
      )}
    </div>
  );
}
