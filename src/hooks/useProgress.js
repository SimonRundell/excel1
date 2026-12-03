import { useCallback, useState } from "react";
import { TOTAL_TASKS } from "../data/tasks.js";

const STORAGE_KEY = "xlPractice.solved";

function loadSolved() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return {};
    const parsed = JSON.parse(raw);
    return parsed && typeof parsed === "object" ? parsed : {};
  } catch {
    return {};
  }
}

/** Tracks which practice tasks have been solved, persisted to localStorage so progress survives reloads. */
export function useProgress() {
  const [solved, setSolved] = useState(loadSolved);

  const markSolved = useCallback((taskId) => {
    setSolved((prev) => {
      if (prev[taskId]) return prev;
      const next = { ...prev, [taskId]: true };
      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
      } catch {
        /* storage unavailable (e.g. private browsing) — progress just won't persist */
      }
      return next;
    });
  }, []);

  const solvedCount = Object.keys(solved).length;

  return { solved, markSolved, solvedCount, totalTasks: TOTAL_TASKS };
}
