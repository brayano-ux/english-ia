"use client";

import { useCallback, useEffect, useState } from "react";
import type { Correction, Level, Mode } from "./types";

// Everything is saved on the device (localStorage): no account, no database.

export type Profile = {
  name: string;
  level: Level;
  /** Messages per day the learner wants to send. */
  dailyGoal: number;
  onboarded: boolean;
};

export type DayStats = { messages: number; corrections: number };

export type SavedMistake = Correction & { date: string };

export type Progress = {
  days: Record<string, DayStats>;
  mistakes: SavedMistake[];
  modes: Partial<Record<Mode, number>>;
};

const PROFILE_KEY = "afrikenglish.profile";
const PROGRESS_KEY = "afrikenglish.progress";
const CHANGE_EVENT = "afrikenglish:store";

export const DEFAULT_PROFILE: Profile = { name: "", level: "debutant", dailyGoal: 10, onboarded: false };
const EMPTY_PROGRESS: Progress = { days: {}, mistakes: [], modes: {} };

function read<T>(key: string, fallback: T): T {
  if (typeof window === "undefined") return fallback;
  try {
    const raw = localStorage.getItem(key);
    return raw ? { ...fallback, ...JSON.parse(raw) } : fallback;
  } catch {
    return fallback;
  }
}

function write(key: string, value: unknown) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    /* storage full or disabled: the app keeps working without saving */
  }
  window.dispatchEvent(new Event(CHANGE_EVENT));
}

function useStored<T>(key: string, fallback: T): [T, boolean] {
  const [value, setValue] = useState<T>(fallback);
  const [ready, setReady] = useState(false);
  useEffect(() => {
    const sync = () => setValue(read(key, fallback));
    sync();
    setReady(true);
    window.addEventListener(CHANGE_EVENT, sync);
    window.addEventListener("storage", sync);
    return () => {
      window.removeEventListener(CHANGE_EVENT, sync);
      window.removeEventListener("storage", sync);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [key]);
  return [value, ready];
}

export function useProfile(): [Profile, (patch: Partial<Profile>) => void, boolean] {
  const [profile, ready] = useStored(PROFILE_KEY, DEFAULT_PROFILE);
  const update = useCallback((patch: Partial<Profile>) => {
    write(PROFILE_KEY, { ...read(PROFILE_KEY, DEFAULT_PROFILE), ...patch });
  }, []);
  return [profile, update, ready];
}

export function useProgress(): [Progress, boolean] {
  return useStored(PROGRESS_KEY, EMPTY_PROGRESS);
}

export function dayKey(date = new Date()): string {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, "0");
  const d = String(date.getDate()).padStart(2, "0");
  return `${y}-${m}-${d}`;
}

export function recordExchange(mode: Mode, corrections: Correction[]) {
  const progress = read(PROGRESS_KEY, EMPTY_PROGRESS);
  const today = dayKey();
  const day = progress.days[today] ?? { messages: 0, corrections: 0 };
  progress.days[today] = { messages: day.messages + 1, corrections: day.corrections + corrections.length };
  progress.modes[mode] = (progress.modes[mode] ?? 0) + 1;
  progress.mistakes = [...corrections.map((c) => ({ ...c, date: today })), ...progress.mistakes].slice(0, 100);
  write(PROGRESS_KEY, progress);
}

export function removeMistake(index: number) {
  const progress = read(PROGRESS_KEY, EMPTY_PROGRESS);
  progress.mistakes = progress.mistakes.filter((_, i) => i !== index);
  write(PROGRESS_KEY, progress);
}

export function resetAll() {
  localStorage.removeItem(PROFILE_KEY);
  localStorage.removeItem(PROGRESS_KEY);
  Object.keys(localStorage)
    .filter((k) => k.startsWith("afrikenglish.conv."))
    .forEach((k) => localStorage.removeItem(k));
  window.dispatchEvent(new Event(CHANGE_EVENT));
}

/** Consecutive days with at least one message, ending today (or yesterday if not practised yet today). */
export function streak(progress: Progress): number {
  const date = new Date();
  if (!progress.days[dayKey(date)]?.messages) date.setDate(date.getDate() - 1);
  let count = 0;
  while (progress.days[dayKey(date)]?.messages) {
    count++;
    date.setDate(date.getDate() - 1);
  }
  return count;
}

export function lastDays(progress: Progress, n: number): { key: string; label: string; messages: number }[] {
  const labels = ["D", "L", "M", "M", "J", "V", "S"];
  const out = [];
  for (let i = n - 1; i >= 0; i--) {
    const d = new Date();
    d.setDate(d.getDate() - i);
    const key = dayKey(d);
    out.push({ key, label: labels[d.getDay()], messages: progress.days[key]?.messages ?? 0 });
  }
  return out;
}

export function totals(progress: Progress) {
  let messages = 0;
  let corrections = 0;
  for (const d of Object.values(progress.days)) {
    messages += d.messages;
    corrections += d.corrections;
  }
  return { messages, corrections, daysPracticed: Object.keys(progress.days).length };
}
