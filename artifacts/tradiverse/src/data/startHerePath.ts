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
    description: "Learn the language of the market — charts, candles, price levels, and risk management.",
    lessonIds: ["basic-chart-analysis", "support-and-resistance", "volume-analysis", "candlestick-patterns", "rsi-indicator", "risk-management"],
  },
  {
    step: 2,
    title: "Market Structure",
    description: "Understand how markets move, multi-timeframe context, and the psychology behind price action.",
    lessonIds: ["market-structure", "multi-timeframe-analysis", "trading-psychology"],
  },
  {
    step: 3,
    title: "Technical Tools",
    description: "Add powerful indicators and institutional benchmarks to your analysis toolkit.",
    lessonIds: ["moving-averages", "macd", "vwap"],
  },
  {
    step: 4,
    title: "Advanced Concepts",
    description: "Master the techniques used by professional and institutional traders.",
    lessonIds: ["bollinger-bands", "fibonacci-retracement", "price-action-trading"],
  },
  {
    step: 5,
    title: "Smart Money & Execution",
    description: "Learn to read institutional order flow, identify high-probability zones, and manage trades like a professional.",
    lessonIds: ["fair-value-gaps", "order-blocks", "trade-management"],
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
