import { useState, useMemo } from "react";
import { ChevronLeft, ChevronRight, BookOpen, Pencil } from "lucide-react";
import { Link } from "wouter";
import { cn } from "@/lib/utils";

const EOD_PREFIX = "tradiverse_eod_";

function getAllReflections(): { date: string; text: string }[] {
  const entries: { date: string; text: string }[] = [];
  for (let i = 0; i < localStorage.length; i++) {
    const key = localStorage.key(i);
    if (key?.startsWith(EOD_PREFIX)) {
      const date = key.slice(EOD_PREFIX.length);
      const text = localStorage.getItem(key) ?? "";
      if (text.trim()) entries.push({ date, text });
    }
  }
  return entries.sort((a, b) => b.date.localeCompare(a.date));
}

function formatDate(dateStr: string): string {
  const [y, m, d] = dateStr.split("-").map(Number);
  const dt = new Date(y, m - 1, d);
  return dt.toLocaleDateString("en-US", { weekday: "long", year: "numeric", month: "long", day: "numeric" });
}

function formatShort(dateStr: string): string {
  const [y, m, d] = dateStr.split("-").map(Number);
  const dt = new Date(y, m - 1, d);
  return dt.toLocaleDateString("en-US", { month: "short", day: "numeric" });
}

function formatYear(dateStr: string): string {
  return dateStr.split("-")[0];
}

function isToday(dateStr: string): boolean {
  return new Date().toISOString().split("T")[0] === dateStr;
}

export default function DailyReflectionsPage() {
  const reflections = useMemo(() => getAllReflections(), []);
  const [selectedIdx, setSelectedIdx] = useState(0);

  if (reflections.length === 0) {
    return (
      <div className="max-w-lg mx-auto text-center py-20">
        <div className="w-16 h-16 rounded-full bg-neutral-100 flex items-center justify-center mx-auto mb-5">
          <BookOpen className="w-8 h-8 text-neutral-300" />
        </div>
        <h1 className="text-2xl font-bold text-neutral-900 mb-2">No Reflections Yet</h1>
        <p className="text-neutral-500 text-sm mb-6 leading-relaxed">
          Your daily reflections will appear here once you complete the "Daily Reflection" mission on Today's page.
        </p>
        <Link
          href="/today"
          className="inline-flex items-center gap-2 bg-neutral-900 text-white text-sm font-semibold px-5 py-2.5 rounded-xl hover:bg-neutral-700 transition-colors"
        >
          <Pencil className="w-3.5 h-3.5" />
          Go to Today
        </Link>
      </div>
    );
  }

  const selected = reflections[selectedIdx];
  const hasPrev = selectedIdx > 0;
  const hasNext = selectedIdx < reflections.length - 1;

  return (
    <div className="max-w-3xl mx-auto">
      {/* Header */}
      <div className="mb-6">
        <div className="flex items-center gap-2 mb-2">
          <BookOpen className="w-4 h-4 text-neutral-400" />
          <span className="text-[10px] font-bold uppercase tracking-widest text-neutral-400">Mental Edge</span>
        </div>
        <h1 className="text-2xl sm:text-3xl font-bold text-neutral-900">Daily Reflections</h1>
        <p className="text-neutral-500 text-sm mt-1">{reflections.length} reflection{reflections.length !== 1 ? "s" : ""} saved</p>
      </div>

      <div className="flex gap-4 items-start">
        {/* Left: Date list */}
        <div className="w-44 flex-shrink-0">
          <div className="bg-white rounded-2xl border border-neutral-200 overflow-hidden">
            <div className="px-3 py-2.5 border-b border-neutral-100">
              <p className="text-[10px] font-bold uppercase tracking-widest text-neutral-400">All Entries</p>
            </div>
            <div className="max-h-[500px] overflow-y-auto">
              {reflections.map((r, idx) => {
                const showYear = idx === 0 || formatYear(r.date) !== formatYear(reflections[idx - 1].date);
                return (
                  <div key={r.date}>
                    {showYear && (
                      <div className="px-3 py-1.5 bg-neutral-50 border-b border-neutral-100">
                        <p className="text-[9px] font-bold uppercase tracking-widest text-neutral-400">{formatYear(r.date)}</p>
                      </div>
                    )}
                    <button
                      onClick={() => setSelectedIdx(idx)}
                      className={cn(
                        "w-full text-left px-3 py-2.5 flex items-center gap-2 border-b border-neutral-50 transition-colors",
                        idx === selectedIdx
                          ? "bg-neutral-900 text-white"
                          : "hover:bg-neutral-50 text-neutral-700"
                      )}
                    >
                      <div className="flex-1 min-w-0">
                        <p className={cn("text-[12px] font-semibold truncate", idx === selectedIdx ? "text-white" : "text-neutral-800")}>
                          {formatShort(r.date)}
                        </p>
                        {isToday(r.date) && (
                          <p className={cn("text-[9px] font-bold uppercase tracking-wide", idx === selectedIdx ? "text-neutral-400" : "text-green-500")}>
                            Today
                          </p>
                        )}
                      </div>
                      <div className={cn("w-1.5 h-1.5 rounded-full flex-shrink-0", idx === selectedIdx ? "bg-white/50" : "bg-neutral-200")} />
                    </button>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Right: Selected reflection */}
        <div className="flex-1 min-w-0">
          <div className="bg-white rounded-2xl border border-neutral-200 overflow-hidden">
            {/* Entry header with nav */}
            <div className="flex items-center justify-between px-5 py-4 border-b border-neutral-100">
              <div>
                <p className="text-[11px] font-bold uppercase tracking-widest text-neutral-400 mb-0.5">
                  {isToday(selected.date) ? "Today" : "Entry"}
                </p>
                <p className="text-[15px] font-bold text-neutral-900">{formatDate(selected.date)}</p>
              </div>
              <div className="flex items-center gap-1">
                <button
                  onClick={() => setSelectedIdx(i => i + 1)}
                  disabled={!hasNext}
                  className={cn(
                    "w-8 h-8 rounded-lg flex items-center justify-center transition-colors",
                    hasNext ? "hover:bg-neutral-100 text-neutral-600" : "text-neutral-200 cursor-not-allowed"
                  )}
                  title="Older"
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>
                <span className="text-[11px] text-neutral-400 px-1 tabular-nums">
                  {selectedIdx + 1} / {reflections.length}
                </span>
                <button
                  onClick={() => setSelectedIdx(i => i - 1)}
                  disabled={!hasPrev}
                  className={cn(
                    "w-8 h-8 rounded-lg flex items-center justify-center transition-colors",
                    hasPrev ? "hover:bg-neutral-100 text-neutral-600" : "text-neutral-200 cursor-not-allowed"
                  )}
                  title="Newer"
                >
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Reflection text */}
            <div className="px-6 py-6">
              <p className="text-neutral-800 text-[15px] leading-relaxed whitespace-pre-wrap">{selected.text}</p>
            </div>

            {/* Footer: link to today if this is today's entry */}
            {isToday(selected.date) && (
              <div className="px-5 pb-5">
                <div className="border-t border-neutral-100 pt-4">
                  <Link
                    href="/today"
                    className="inline-flex items-center gap-1.5 text-[12px] font-medium text-neutral-400 hover:text-neutral-700 transition-colors"
                  >
                    <Pencil className="w-3 h-3" />
                    Edit today's reflection
                  </Link>
                </div>
              </div>
            )}
          </div>

          {/* Streak / total count */}
          <div className="mt-3 flex gap-3">
            <div className="flex-1 bg-neutral-50 rounded-xl border border-neutral-200 px-4 py-3">
              <p className="text-[11px] text-neutral-400 mb-0.5">Total entries</p>
              <p className="text-[20px] font-extrabold text-neutral-900">{reflections.length}</p>
            </div>
            <div className="flex-1 bg-neutral-50 rounded-xl border border-neutral-200 px-4 py-3">
              <p className="text-[11px] text-neutral-400 mb-0.5">Most recent</p>
              <p className="text-[14px] font-bold text-neutral-900">
                {isToday(reflections[0].date) ? "Today" : formatShort(reflections[0].date)}
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
