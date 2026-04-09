import { Link } from "wouter";
import { Zap } from "lucide-react";

const GOLD = "#D4A017";

export default function ProToolsBanner() {
  return (
    <div
      className="flex items-center gap-3 rounded-2xl px-4 py-3 mb-6"
      style={{ background: "rgba(212,160,23,0.04)", border: `1px solid rgba(212,160,23,0.2)` }}
    >
      <Zap className="w-4 h-4 flex-shrink-0" style={{ color: GOLD }} />
      <div className="flex-1 min-w-0">
        <span className="text-xs font-bold text-neutral-700">Pro Tools Preview</span>
        <span className="text-xs text-neutral-400 ml-1.5">— Unlock full access to interact</span>
      </div>
      <Link
        href="/pro-tools"
        className="flex-shrink-0 text-[11px] font-bold rounded-xl px-3 py-1.5 transition-all whitespace-nowrap"
        style={{ background: `linear-gradient(135deg, ${GOLD}, #F0C040)`, color: "#0a0a0a" }}
      >
        $39.99 — Lifetime
      </Link>
    </div>
  );
}
