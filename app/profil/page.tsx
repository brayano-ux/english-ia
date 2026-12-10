"use client";

import { Choice, GOALS } from "@/components/Choice";
import { TabBar } from "@/components/TabBar";
import { resetAll, useProfile } from "@/lib/store";
import { LEVELS } from "@/lib/types";

export default function ProfilePage() {
  const [profile, update, ready] = useProfile();
  if (!ready) return null;

  return (
    <>
      <main className="screen">
        <header className="greeting">
          <div>
            <small>Réglages</small>
            <h1>Profil</h1>
          </div>
        </header>

        <section className="stack">
          <span className="label">Prénom</span>
          <input
            className="input"
            value={profile.name}
            onChange={(e) => update({ name: e.target.value.replace(/[^\p{L}\p{M} '-]/gu, "") })}
            maxLength={40}
            placeholder="Ton prénom"
          />
        </section>

        <section className="stack">
          <span className="label">Niveau d&apos;anglais</span>
          <Choice options={LEVELS} value={profile.level} onChange={(level) => update({ level })} />
        </section>

        <section className="stack">
          <span className="label">Objectif quotidien</span>
          <Choice options={GOALS} value={profile.dailyGoal} onChange={(dailyGoal) => update({ dailyGoal })} />
        </section>

        <section className="stack">
          <p className="intro">
            Tes progrès et tes conversations sont enregistrés uniquement sur cet appareil.
          </p>
          <button
            className="btn ghost"
            onClick={() => {
              if (confirm("Effacer ton profil, tes progrès et tes conversations sur cet appareil ?")) resetAll();
            }}
          >
            Tout effacer
          </button>
        </section>
      </main>
      <TabBar />
    </>
  );
}
