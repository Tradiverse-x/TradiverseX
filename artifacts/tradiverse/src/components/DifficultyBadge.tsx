import { cn } from "@/lib/utils";
import type { Difficulty } from "@/data/lessons";

interface DifficultyBadgeProps {
  difficulty: Difficulty;
  size?: "sm" | "md";
}

const config: Record<Difficulty, { label: string; className: string }> = {
  Beginner: {
    label: "Beginner",
    className: "bg-emerald-50 text-emerald-700 border-emerald-100",
  },
  Intermediate: {
    label: "Intermediate",
    className: "bg-amber-50 text-amber-700 border-amber-100",
  },
  Advanced: {
    label: "Advanced",
    className: "bg-rose-50 text-rose-700 border-rose-100",
  },
};

export default function DifficultyBadge({ difficulty, size = "sm" }: DifficultyBadgeProps) {
  const { label, className } = config[difficulty];
  return (
    <span
      className={cn(
        "inline-flex items-center font-medium border rounded-full tracking-wide",
        size === "sm" ? "text-[11px] px-2.5 py-0.5" : "text-xs px-3 py-1",
        className
      )}
    >
      {label}
    </span>
  );
}
