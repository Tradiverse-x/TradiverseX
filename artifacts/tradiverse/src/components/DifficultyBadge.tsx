import { cn } from "@/lib/utils";
import type { Difficulty } from "@/data/lessons";

interface DifficultyBadgeProps {
  difficulty: Difficulty;
  size?: "sm" | "md";
}

const config: Record<Difficulty, { label: string; className: string }> = {
  Beginner: {
    label: "Beginner",
    className: "bg-neutral-100 text-neutral-600 border-neutral-200",
  },
  Intermediate: {
    label: "Intermediate",
    className: "bg-neutral-800 text-neutral-100 border-neutral-700",
  },
  Advanced: {
    label: "Advanced",
    className: "bg-neutral-900 text-white border-neutral-800",
  },
};

export default function DifficultyBadge({ difficulty, size = "sm" }: DifficultyBadgeProps) {
  const { label, className } = config[difficulty];
  return (
    <span
      className={cn(
        "inline-flex items-center font-semibold border rounded-full tracking-wide",
        size === "sm" ? "text-[10px] px-2.5 py-0.5" : "text-xs px-3 py-1",
        className
      )}
    >
      {label}
    </span>
  );
}
