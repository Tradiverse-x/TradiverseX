import { useState, useEffect } from "react";
import { ChevronLeft, ChevronRight, Zap, ArrowLeft } from "lucide-react";
import { useAuth } from "@/context/AuthContext";
import { useLocation, Link } from "wouter";
import ProToolsGate from "@/components/ProToolsGate";
import { useProToolsModal } from "@/context/ProToolsContext";
import { cn, fmtPnl } from "@/lib/utils";

interface DayData {
  pnl: number;
  trades: number;
}

type CalendarData = Record<string, DayData>;

const SAMPLE_DATA: CalendarData = {
  "2026-04-01": { pnl: 312.50, trades: 2 },
  "2026-04-02": { pnl: -187.50, trades: 3 },
  "2026-04-03": { pnl: 525.00, trades: 2 },
  "2026-04-04": { pnl: 187.50, trades: 1 },
  "2026-04-07": { pnl: 953.75, trades: 2 },
  "2026-04-08": { pnl: 187.50, trades: 2 },
  "2026-04-09": { pnl: 687.50, trades: 1 },
  "2026-04-10": { pnl: -250.00, trades: 2 },
  "2026-04-11": { pnl: 375.00, trades: 3 },
  "2026-04-14": { pnl: -125.00, trades: 1 },
  "2026-04-15": { pnl: 437.50, trades: 2 },
  "2026-04-16": { pnl: 812.50, trades: 3 },
};

async function buildCalendarFromAPI(email: string): Promise<CalendarData> {
  try {
    const res = await fetch(`/api/trades/${encodeURIComponent(email)}`);
    if (!res.ok) return {};
    const trades = await res.json() as Array<{ date: string; pnl: number }>;
    const data: CalendarData = {};
    trades.forEach(t => {
      if (!data[t.date]) data[t.date] = { pnl: 0, trades: 0 };
      data[t.date].pnl += t.pnl;
      data[t.date].trades += 1;
    });
    return data;
  } catch { return {}; }
}

const MONTHS = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
const DAYS = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

function CalendarContent({ calData, onDayClick }: { calData: CalendarData; onDayClick: (dateStr: string) => void }) {
  const now = new Date();
  const [year, setYear] = useState(now.getFullYear());
  const [month, setMonth] = useState(now.getMonth());

  const firstDay = new Date(year, month, 1).getDay();
  const daysInMonth = new Date(year, month + 1, 0).getDate();
  const cells: (number | null)[] = [...Array(firstDay).fill(null), ...Array.from({ length: daysInMonth }, (_, i) => i + 1)];

  const totalPnl = Object.values(calData).reduce((s, d) => s + d.pnl, 0);
  const winDays = Object.values(calData).filter(d => d.pnl > 0).length;
  const lossDays = Object.values(calData).filter(d => d.pnl < 0).length;

  const prev = () => { if (month === 0) { setMonth(11); setYear(y => y - 1); } else setMonth(m => m - 1); };
  const next = () => { if (month === 11) { setMonth(0); setYear(y => y + 1); } else setMonth(m => m + 1); };

  return (
    <div>
      {/* Summary row */}
      <div className="grid grid-cols-3 gap-3 mb-6">
        {[
          { label: "Month P&L", value: fmtPnl(totalPnl), color: totalPnl >= 0 ? "text-neutral-900" : "text-neutral-500" },
          { label: "Green Days", value: winDays.toString(), color: "text-neutral-900" },
          { label: "Red Days", value: lossDays.toString(), color: "text-neutral-500" },
        ].map(s => (
          <div key={s.label} className="bg-white rounded-2xl border border-neutral-200 shadow-sm p-4 text-center">
            <p className="text-[10px] font-semibold text-neutral-400 uppercase tracking-widest mb-1">{s.label}</p>
            <p className={cn("text-xl font-extrabold", s.color)}>{s.value}</p>
          </div>
        ))}
      </div>

      {/* Calendar */}
      <div className="bg-white rounded-2xl border border-neutral-200 shadow-sm p-5">
        <div className="flex items-center justify-between mb-5">
          <button onClick={prev} className="w-8 h-8 flex items-center justify-center rounded-lg hover:bg-neutral-100 transition-colors">
            <ChevronLeft className="w-4 h-4 text-neutral-600" />
          </button>
          <h2 className="text-base font-bold text-neutral-900">{MONTHS[month]} {year}</h2>
          <button onClick={next} className="w-8 h-8 flex items-center justify-center rounded-lg hover:bg-neutral-100 transition-colors">
            <ChevronRight className="w-4 h-4 text-neutral-600" />
          </button>
        </div>

        <div className="grid grid-cols-7 gap-1 mb-2">
          {DAYS.map(d => (
            <div key={d} className="text-center text-[10px] font-bold text-neutral-400 uppercase py-1">{d}</div>
          ))}
        </div>

        <p className="text-[10px] text-neutral-400 text-center mb-2">Click a day to view details</p>

        <div className="grid grid-cols-7 gap-1">
          {cells.map((day, i) => {
            if (!day) return <div key={i} />;
            const dateStr = `${year}-${String(month + 1).padStart(2, "0")}-${String(day).padStart(2, "0")}`;
            const dayData = calData[dateStr];
            const isToday = dateStr === now.toISOString().split("T")[0];
            return (
              <button
                key={i}
                onClick={() => onDayClick(dateStr)}
                className={cn(
                  "rounded-xl p-1.5 min-h-[52px] w-full flex flex-col items-center justify-start relative transition-all duration-150 cursor-pointer",
                  dayData
                    ? (dayData.pnl >= 0 ? "bg-neutral-900 hover:bg-neutral-700 hover:scale-105 hover:shadow-md" : "bg-neutral-100 hover:bg-neutral-200 hover:scale-105")
                    : "bg-neutral-50 hover:bg-neutral-100 hover:scale-105",
                  isToday && !dayData && "border-2 border-neutral-300"
                )}
              >
                <span className={cn("text-[10px] font-bold", dayData ? (dayData.pnl >= 0 ? "text-neutral-300" : "text-neutral-500") : "text-neutral-400")}>{day}</span>
                {dayData && (
                  <>
                    <span className={cn("text-[9px] font-extrabold mt-0.5 leading-tight text-center", dayData.pnl >= 0 ? "text-white" : "text-neutral-600")}>
                      {dayData.pnl >= 0 ? "+" : ""}${Math.abs(dayData.pnl) >= 1000 ? `${(dayData.pnl / 1000).toFixed(1)}k` : dayData.pnl.toFixed(0)}
                    </span>
                    <span className={cn("text-[8px] font-medium", dayData.pnl >= 0 ? "text-neutral-500" : "text-neutral-400")}>{dayData.trades}T</span>
                  </>
                )}
              </button>
            );
          })}
        </div>

        <div className="flex items-center gap-4 mt-4 pt-4 border-t border-neutral-100">
          <div className="flex items-center gap-1.5"><div className="w-3 h-3 rounded bg-neutral-900" /><span className="text-[10px] text-neutral-500">Profitable day</span></div>
          <div className="flex items-center gap-1.5"><div className="w-3 h-3 rounded bg-neutral-200" /><span className="text-[10px] text-neutral-500">Losing day</span></div>
          <div className="flex items-center gap-1.5"><div className="w-3 h-3 rounded bg-neutral-50 border border-neutral-200" /><span className="text-[10px] text-neutral-500">No trades</span></div>
        </div>
      </div>
    </div>
  );
}

export default function TradingCalendarPage() {
  const { user } = useAuth();
  const { openModal } = useProToolsModal();
  const [, navigate] = useLocation();
  const hasProTools = user?.hasProTools ?? false;
  const [calData, setCalData] = useState<CalendarData>({});

  const isDemo = user?.email === "demo@tradiverse.x";

  useEffect(() => {
    if (user && hasProTools && !isDemo) buildCalendarFromAPI(user.email).then(setCalData);
    else if (isDemo) setCalData({});
    else if (!hasProTools) setCalData(SAMPLE_DATA);
  }, [user?.email, hasProTools]);

  const handleDayClick = (dateStr: string) => {
    if (!hasProTools) { openModal(); return; }
    navigate(`/journal?date=${dateStr}`);
  };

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
        <h1 className="text-2xl sm:text-3xl font-bold text-neutral-900 mb-1">Trading Calendar</h1>
        <p className="text-neutral-500 text-sm">Visualize your P&L patterns by day, week, and month.</p>
      </div>

      <ProToolsGate enabled={hasProTools} isPremium={user?.isPremium} featureName="trading calendar">
        <CalendarContent calData={hasProTools ? calData : SAMPLE_DATA} onDayClick={handleDayClick} />
      </ProToolsGate>
    </div>
  );
}
