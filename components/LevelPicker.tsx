"use client";

import { LEVELS, type Level } from "@/lib/types";

export function LevelPicker({
  level,
  onChange,
  compact = false,
}: {
  level: Level;
  onChange: (level: Level) => void;
  compact?: boolean;
}) {
  return (
    <div className="levels" role="group" aria-label="Ton niveau d'anglais">
      {LEVELS.map((l) => (
        <button key={l.id} className="level" aria-pressed={level === l.id} onClick={() => onChange(l.id)}>
          <strong>{l.label}</strong>
          {!compact && <small>{l.detail}</small>}
        </button>
      ))}
    </div>
  );
}
