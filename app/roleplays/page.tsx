import Link from "next/link";
import { Icon } from "@/components/Icon";
import { TopBar } from "@/components/TopBar";
import { SCENARIOS } from "@/lib/scenarios";

export const metadata = { title: "Mises en situation · Afrikenglish" };

export default function RoleplaysPage() {
  return (
    <>
      <TopBar title="Mises en situation" />
      <main className="screen plain">
        <p className="intro">Vis une vraie situation en anglais. Ama joue le personnage et te corrige en chemin.</p>
        <div className="list">
          {SCENARIOS.map((s) => (
            <Link key={s.id} href={`/roleplays/${s.id}`} className="row">
              <span className="glyph" aria-hidden>
                {s.emoji}
              </span>
              <div className="body">
                <strong>{s.titre}</strong>
                <small>{s.description}</small>
              </div>
              <span className="go">
                <Icon name="chevron" size={20} />
              </span>
            </Link>
          ))}
        </div>
      </main>
    </>
  );
}
