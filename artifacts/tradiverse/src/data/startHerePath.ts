import { lessons } from "./lessons";

export interface StartHereStep {
  step: number;
  title: string;
  description: string;
  lessonIds: string[];
}

export const startHerePath: StartHereStep[] = [
  {
    step: 1,
    title: "Foundations",
    description: "Learn the language of the market — charts, candles, and price levels.",
    lessonIds: ["basic-chart-analysis", "rsi-indicator", "support-and-resistance", "volume-analysis"],
  },
  {
    step: 2,
    title: "Market Structure",
    description: "Understand how markets move and the psychology behind price action.",
    lessonIds: ["market-structure", "trading-psychology"],
  },
  {
    step: 3,
    title: "Risk Management",
    description: "Before you trade, master the rules that protect your capital.",
    lessonIds: ["risk-management"],
  },
  {
    step: 4,
    title: "Technical Tools",
    description: "Add powerful indicators to your analysis toolkit.",
    lessonIds: ["moving-averages", "macd"],
  },
  {
    step: 5,
    title: "Advanced Concepts",
    description: "Elevate your edge with advanced techniques used by professional traders.",
    lessonIds: ["bollinger-bands", "fibonacci-retracement", "price-action-trading"],
  },
];

export function getLessonsForStep(step: StartHereStep) {
  return step.lessonIds
    .map(id => lessons.find(l => l.id === id))
    .filter(Boolean) as typeof lessons;
}

export function isStepUnlocked(stepIndex: number, completedLessons: string[]): boolean {
  if (stepIndex === 0) return true;
  const prevStep = startHerePath[stepIndex - 1];
  return prevStep.lessonIds.every(id => completedLessons.includes(id));
}

export function isLessonUnlockedInPath(lessonId: string, completedLessons: string[]): boolean {
  for (let si = 0; si < startHerePath.length; si++) {
    const step = startHerePath[si];
    const idxInStep = step.lessonIds.indexOf(lessonId);
    if (idxInStep === -1) continue;
    if (!isStepUnlocked(si, completedLessons)) return false;
    for (let li = 0; li < idxInStep; li++) {
      if (!completedLessons.includes(step.lessonIds[li])) return false;
    }
    return true;
  }
  return true;
}
