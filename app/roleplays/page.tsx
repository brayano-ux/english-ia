import Link from "next/link";
import { TopBar } from "@/components/TopBar";
import { SCENARIOS } from "@/lib/scenarios";

export const metadata = { title: "Mises en situation - Afrikenglish" };

export default function RoleplaysPage() {
  return (
    <>
      <TopBar title="🎭 Mises en situation" back="/" />
      <main className="page">
        <section className="hero">
          <p>Choisis une situation. Ama joue un personnage et te corrige pendant la conversation.</p>
        </section>
        <div className="scenario-list">
          {SCENARIOS.map((s) => (
            <Link key={s.id} href={`/roleplays/${s.id}`} className="card">
              <div className="icon gold" aria-hidden>
                {s.emoji}
              </div>
              <div>
                <h3>{s.titre}</h3>
                <p>{s.description}</p>
              </div>
              <span className="chev" aria-hidden>
                ›
              </span>
            </Link>
          ))}
        </div>
      </main>
    </>
  );
}
