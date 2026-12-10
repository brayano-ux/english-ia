"use client";

import Link from "next/link";
import { Icon, type IconName } from "@/components/Icon";
import { Onboarding } from "@/components/Onboarding";
import { TabBar } from "@/components/TabBar";
import { dayKey, streak, useProfile, useProgress } from "@/lib/store";

type Tile = { href: string; icon: IconName; title: string; text: string };

const SPEAK: Tile[] = [
  { href: "/chat", icon: "chat", title: "Discuter", text: "Parle de tout avec Ama" },
  { href: "/call", icon: "phone", title: "Appel", text: "Pratique à voix haute" },
  { href: "/personnages", icon: "users", title: "Personnages", text: "Des rencontres à travers l'Afrique" },
  { href: "/debats", icon: "scale", title: "Débats", text: "Défends tes idées" },
];

const PRACTICE: Tile[] = [
  { href: "/mots", icon: "book", title: "Mots", text: "Du vocabulaire utile" },
  { href: "/phrases", icon: "pencil", title: "Phrases", text: "Traduis du français" },
  { href: "/dialogues", icon: "dialogue", title: "Dialogues", text: "Lis et comprends" },
  { href: "/photo", icon: "camera", title: "Photo", text: "Décris ton quotidien" },
];

function greeting() {
  const h = new Date().getHours();
  return h < 12 ? "Bonjour" : h < 18 ? "Bon après-midi" : "Bonsoir";
}

export default function Home() {
  const [profile, updateProfile, ready] = useProfile();
  const [progress] = useProgress();

  if (!ready) return null;
  if (!profile.onboarded) return <Onboarding onDone={updateProfile} />;

  const today = progress.days[dayKey()]?.messages ?? 0;
  const goal = profile.dailyGoal;
  const pct = Math.min(1, today / goal);
  const days = streak(progress);
  const done = today >= goal;

  return (
    <>
      <main className="screen">
        <header className="greeting">
          <div>
            <small>{greeting()},</small>
            <h1>{profile.name || "toi"} 👋</h1>
          </div>
          <span className={`chip ${days > 0 ? "hot" : ""}`} title="Jours d'affilée">
            <Icon name="flame" size={18} /> {days}
          </span>
        </header>

        <section className="goal-card">
          <div className="goal-row">
            <Ring value={pct} label={`${today}/${goal}`} />
            <div>
              <p>Objectif du jour</p>
              <h3>
                {done
                  ? "Objectif atteint, bravo !"
                  : today === 0
                    ? "On s'y met ?"
                    : `Encore ${goal - today} message${goal - today > 1 ? "s" : ""}`}
              </h3>
            </div>
          </div>
          <Link href="/chat" className="btn">
            {today === 0 ? "Commencer avec Ama" : "Continuer à pratiquer"}
          </Link>
        </section>

        <section className="stack">
          <div className="section-head">
            <h2>Parler</h2>
          </div>
          <div className="tiles">
            {SPEAK.map((t) => (
              <TileLink key={t.href} tile={t} />
            ))}
            <Link href="/roleplays" className="tile wide">
              <span className="glyph">
                <Icon name="store" />
              </span>
              <div>
                <strong>Mises en situation</strong>
                <small>Marché de Lagos, taxi à Accra, entretien, oral du BAC…</small>
              </div>
              <span className="go">
                <Icon name="chevron" size={20} />
              </span>
            </Link>
          </div>
        </section>

        <section className="stack">
          <div className="section-head">
            <h2>S&apos;entraîner</h2>
          </div>
          <div className="tiles">
            {PRACTICE.map((t) => (
              <TileLink key={t.href} tile={t} />
            ))}
          </div>
        </section>
      </main>
      <TabBar />
    </>
  );
}

function TileLink({ tile }: { tile: Tile }) {
  return (
    <Link href={tile.href} className="tile">
      <span className="glyph">
        <Icon name={tile.icon} />
      </span>
      <div>
        <strong>{tile.title}</strong>
        <small>{tile.text}</small>
      </div>
    </Link>
  );
}

function Ring({ value, label }: { value: number; label: string }) {
  const r = 28;
  const c = 2 * Math.PI * r;
  return (
    <div className="ring">
      <svg width="64" height="64" viewBox="0 0 64 64" aria-hidden>
        <circle cx="32" cy="32" r={r} fill="none" stroke="currentColor" strokeOpacity="0.15" strokeWidth="6" />
        <circle
          cx="32"
          cy="32"
          r={r}
          fill="none"
          stroke="var(--accent)"
          strokeWidth="6"
          strokeLinecap="round"
          strokeDasharray={c}
          strokeDashoffset={c * (1 - value)}
          style={{ transition: "stroke-dashoffset 0.6s ease" }}
        />
      </svg>
      <span>{label}</span>
    </div>
  );
}
