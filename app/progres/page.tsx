"use client";

import { Icon } from "@/components/Icon";
import { TabBar } from "@/components/TabBar";
import { lastDays, removeMistake, streak, totals, useProfile, useProgress } from "@/lib/store";

export default function ProgressPage() {
  const [profile] = useProfile();
  const [progress, ready] = useProgress();
  if (!ready) return null;

  const week = lastDays(progress, 7);
  const max = Math.max(profile.dailyGoal, ...week.map((d) => d.messages));
  const t = totals(progress);
  const days = streak(progress);

  return (
    <>
      <main className="screen">
        <header className="greeting">
          <div>
            <small>Ton parcours</small>
            <h1>Progrès</h1>
          </div>
          <span className={`chip ${days > 0 ? "hot" : ""}`}>
            <Icon name="flame" size={18} /> {days} jour{days > 1 ? "s" : ""}
          </span>
        </header>

        <div className="stats">
          <div className="stat">
            <b>{t.messages}</b>
            <small>messages</small>
          </div>
          <div className="stat">
            <b>{t.daysPracticed}</b>
            <small>jours pratiqués</small>
          </div>
          <div className="stat">
            <b>{t.corrections}</b>
            <small>corrections</small>
          </div>
        </div>

        <section className="stack">
          <div className="section-head">
            <h2>Cette semaine</h2>
            <span>objectif : {profile.dailyGoal}/jour</span>
          </div>
          <div className="week">
            <div className="bars">
              {week.map((d, i) => (
                <div key={d.key} className={i === week.length - 1 ? "today" : ""}>
                  <i
                    className={d.messages >= profile.dailyGoal ? "hit" : d.messages > 0 ? "some" : ""}
                    style={{ height: `${Math.max(5, (d.messages / max) * 100)}%` }}
                    title={`${d.messages} messages`}
                  />
                  <span>{d.label}</span>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="stack">
          <div className="section-head">
            <h2>Mes erreurs à revoir</h2>
            <span>{progress.mistakes.length}</span>
          </div>
          <div className="list">
            {progress.mistakes.length === 0 ? (
              <div className="empty">Tes fautes corrigées apparaîtront ici pour que tu puisses les revoir.</div>
            ) : (
              progress.mistakes.slice(0, 30).map((m, i) => (
                <div className="mistake" key={`${m.date}-${i}`}>
                  <div className="mistake-head">
                    <div>
                      <del>{m.original}</del> → <ins>{m.corrected}</ins>
                      <p>{m.explanation_fr}</p>
                    </div>
                    <button onClick={() => removeMistake(i)} aria-label="Marquer comme revue">
                      Revu
                    </button>
                  </div>
                </div>
              ))
            )}
          </div>
        </section>
      </main>
      <TabBar />
    </>
  );
}
