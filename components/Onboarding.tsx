"use client";

import { useState } from "react";
import type { Profile } from "@/lib/store";
import { LEVELS, type Level } from "@/lib/types";
import { Choice, GOALS } from "./Choice";

export function Onboarding({ onDone }: { onDone: (profile: Partial<Profile>) => void }) {
  const [step, setStep] = useState(0);
  const [name, setName] = useState("");
  const [level, setLevel] = useState<Level>("debutant");
  const [goal, setGoal] = useState(10);

  const next = () => (step < 3 ? setStep(step + 1) : onDone({ name: name.trim(), level, dailyGoal: goal, onboarded: true }));

  return (
    <main className="onboarding">
      <div className="steps" aria-hidden>
        {[0, 1, 2, 3].map((i) => (
          <i key={i} className={i <= step ? "done" : ""} />
        ))}
      </div>

      {step === 0 && (
        <>
          <img src="/icons/icon.svg" alt="" className="welcome-mark" />
          <h1>
            Parle anglais
            <br />
            avec confiance.
          </h1>
          <p>
            Avec Ama, ta tutrice IA, tu pratiques l&apos;anglais dans des situations de tous les jours en Afrique : au
            marché, au travail, en voyage. Chaque faute est corrigée et expliquée en français.
          </p>
        </>
      )}

      {step === 1 && (
        <>
          <h1>Comment tu t&apos;appelles ?</h1>
          <p>Ama utilisera ton prénom pendant vos conversations.</p>
          <input
            className="input"
            value={name}
            onChange={(e) => setName(e.target.value.replace(/[^\p{L}\p{M} '-]/gu, ""))}
            placeholder="Ton prénom"
            maxLength={40}
            autoFocus
            autoComplete="given-name"
          />
        </>
      )}

      {step === 2 && (
        <>
          <h1>Quel est ton niveau d&apos;anglais ?</h1>
          <p>Tu pourras le changer à tout moment.</p>
          <Choice options={LEVELS} value={level} onChange={setLevel} />
        </>
      )}

      {step === 3 && (
        <>
          <h1>Ton objectif quotidien</h1>
          <p>Un peu chaque jour, c&apos;est le secret pour progresser.</p>
          <Choice options={GOALS} value={goal} onChange={setGoal} />
        </>
      )}

      <div className="spacer" />
      <button className="btn" onClick={next} disabled={step === 1 && !name.trim()}>
        {step === 0 ? "Commencer" : step === 3 ? "C'est parti !" : "Continuer"}
      </button>
    </main>
  );
}
