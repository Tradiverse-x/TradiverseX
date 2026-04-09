export const FREE_LESSON_IDS = new Set([
  "basic-chart-analysis",
  "support-and-resistance",
  "volume-analysis",
]);

export const FREE_QUIZ_IDS = new Set([
  "supply-demand-basics",
  "market-trends-quiz",
]);

export const FREE_RESOURCE_IDS = new Set([
  "support-resistance-youtube",
  "market-structure-youtube",
  "risk-management-youtube",
  "candlestick-blog",
  "trading-mindset-blog",
]);

export function isLessonFree(lessonId: string): boolean {
  return FREE_LESSON_IDS.has(lessonId);
}

export function isQuizFree(quizId: string): boolean {
  return FREE_QUIZ_IDS.has(quizId);
}

export function isResourceFree(resourceId: string): boolean {
  return FREE_RESOURCE_IDS.has(resourceId);
}
