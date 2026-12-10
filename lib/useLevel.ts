"use client";

import { useCallback, useEffect, useState } from "react";
import type { Level } from "./types";

const KEY = "afrikenglish.level";

export function useLevel(): [Level, (level: Level) => void] {
  const [level, setLevelState] = useState<Level>("debutant");

  useEffect(() => {
    const saved = localStorage.getItem(KEY);
    if (saved === "debutant" || saved === "intermediaire" || saved === "avance") {
      setLevelState(saved);
    }
  }, []);

  const setLevel = useCallback((next: Level) => {
    setLevelState(next);
    localStorage.setItem(KEY, next);
  }, []);

  return [level, setLevel];
}
