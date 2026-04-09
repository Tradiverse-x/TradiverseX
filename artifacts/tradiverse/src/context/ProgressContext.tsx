import { createContext, useContext, useState, useEffect, type ReactNode } from "react";
import { useAuth } from "./AuthContext";

interface ProgressState {
  completedLessons: string[];
  completedQuizzes: string[];
  completedCombineLessons: string[];
}

interface ProgressContextType {
  completedLessons: string[];
  completedQuizzes: string[];
  completedCombineLessons: string[];
  markLessonComplete: (lessonId: string) => void;
  markQuizComplete: (quizId: string) => void;
  markCombineLessonComplete: (lessonId: string) => void;
  isLessonComplete: (lessonId: string) => boolean;
  isQuizComplete: (quizId: string) => boolean;
  isCombineLessonComplete: (lessonId: string) => boolean;
  getStartHereProgress: () => { step: number; completedInStep: number; totalInStep: number }[];
}

const ProgressContext = createContext<ProgressContextType | null>(null);

function getStorageKey(email: string) {
  return `tradiverse_progress_${email}`;
}

function loadProgress(email: string): ProgressState {
  try {
    const raw = localStorage.getItem(getStorageKey(email));
    if (!raw) return { completedLessons: [], completedQuizzes: [], completedCombineLessons: [] };
    return JSON.parse(raw);
  } catch {
    return { completedLessons: [], completedQuizzes: [], completedCombineLessons: [] };
  }
}

function saveProgress(email: string, state: ProgressState) {
  localStorage.setItem(getStorageKey(email), JSON.stringify(state));
}

const START_HERE_STEPS = [
  { step: 1, lessonIds: ["basic-chart-analysis", "rsi-indicator", "support-and-resistance", "volume-analysis"] },
  { step: 2, lessonIds: ["market-structure", "trading-psychology"] },
  { step: 3, lessonIds: ["risk-management"] },
  { step: 4, lessonIds: ["moving-averages", "macd"] },
  { step: 5, lessonIds: ["bollinger-bands", "fibonacci-retracement", "price-action-trading"] },
];

export function ProgressProvider({ children }: { children: ReactNode }) {
  const { user } = useAuth();
  const [state, setState] = useState<ProgressState>({
    completedLessons: [],
    completedQuizzes: [],
    completedCombineLessons: [],
  });

  useEffect(() => {
    if (user) {
      setState(loadProgress(user.email));
    } else {
      setState({ completedLessons: [], completedQuizzes: [], completedCombineLessons: [] });
    }
  }, [user?.email]);

  const update = (newState: ProgressState) => {
    setState(newState);
    if (user) saveProgress(user.email, newState);
  };

  const markLessonComplete = (lessonId: string) => {
    if (state.completedLessons.includes(lessonId)) return;
    update({ ...state, completedLessons: [...state.completedLessons, lessonId] });
  };

  const markQuizComplete = (quizId: string) => {
    if (state.completedQuizzes.includes(quizId)) return;
    update({ ...state, completedQuizzes: [...state.completedQuizzes, quizId] });
  };

  const markCombineLessonComplete = (lessonId: string) => {
    if (state.completedCombineLessons.includes(lessonId)) return;
    update({ ...state, completedCombineLessons: [...state.completedCombineLessons, lessonId] });
  };

  const isLessonComplete = (lessonId: string) => state.completedLessons.includes(lessonId);
  const isQuizComplete = (quizId: string) => state.completedQuizzes.includes(quizId);
  const isCombineLessonComplete = (lessonId: string) => state.completedCombineLessons.includes(lessonId);

  const getStartHereProgress = () => {
    return START_HERE_STEPS.map(({ step, lessonIds }) => ({
      step,
      completedInStep: lessonIds.filter(id => state.completedLessons.includes(id)).length,
      totalInStep: lessonIds.length,
    }));
  };

  return (
    <ProgressContext.Provider value={{
      completedLessons: state.completedLessons,
      completedQuizzes: state.completedQuizzes,
      completedCombineLessons: state.completedCombineLessons,
      markLessonComplete,
      markQuizComplete,
      markCombineLessonComplete,
      isLessonComplete,
      isQuizComplete,
      isCombineLessonComplete,
      getStartHereProgress,
    }}>
      {children}
    </ProgressContext.Provider>
  );
}

export function useProgress() {
  const ctx = useContext(ProgressContext);
  if (!ctx) throw new Error("useProgress must be used within ProgressProvider");
  return ctx;
}

export { START_HERE_STEPS };
