"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { LevelPicker } from "@/components/LevelPicker";
import { useLevel } from "@/lib/useLevel";

type InstallEvent = Event & { prompt: () => Promise<void> };

const MODES = [
  {
    href: "/chat",
    icon: "💬",
    color: "orange",
    title: "Discuter avec Ama",
    text: "Écris en anglais sur le sujet de ton choix. Ama corrige chaque faute et t'explique en français.",
  },
  {
    href: "/call",
    icon: "📞",
    color: "green",
    title: "Appeler Ama",
    text: "Parle à voix haute comme au téléphone et améliore ton expression orale.",
  },
  {
    href: "/roleplays",
    icon: "🎭",
    color: "gold",
    title: "Mises en situation",
    text: "Marché de Lagos, taxi à Accra, entretien d'embauche, oral du BAC…",
  },
];

export default function Home() {
  const [level, setLevel] = useLevel();
  const [installEvent, setInstallEvent] = useState<InstallEvent | null>(null);

  useEffect(() => {
    const handler = (e: Event) => {
      e.preventDefault();
      setInstallEvent(e as InstallEvent);
    };
    window.addEventListener("beforeinstallprompt", handler);
    return () => window.removeEventListener("beforeinstallprompt", handler);
  }, []);

  return (
    <>
      <header className="topbar">
        <h1 className="brand">
          Afrik<span>english</span>
        </h1>
      </header>
      <main className="page">
        <section className="hero">
          <h2>Parle anglais avec confiance 🌍</h2>
          <p>
            Ama, ta tutrice IA, te fait pratiquer l&apos;anglais dans des situations de la vie de tous les jours en
            Afrique, et t&apos;explique tout en français.
          </p>
        </section>

        <p className="section-title">Ton niveau</p>
        <LevelPicker level={level} onChange={setLevel} />

        <p className="section-title">Choisis comment pratiquer</p>
        {MODES.map((m) => (
          <Link key={m.href} href={m.href} className="card">
            <div className={`icon ${m.color}`} aria-hidden>
              {m.icon}
            </div>
            <div>
              <h3>{m.title}</h3>
              <p>{m.text}</p>
            </div>
            <span className="chev" aria-hidden>
              ›
            </span>
          </Link>
        ))}

        {installEvent && (
          <button
            className="install"
            onClick={async () => {
              await installEvent.prompt();
              setInstallEvent(null);
            }}
          >
            📲 <strong>Installer Afrikenglish</strong> sur ton téléphone pour l&apos;ouvrir comme une application.
          </button>
        )}

        <p className="footer-note">Courage, on est ensemble ! 💪</p>
      </main>
    </>
  );
}
