import Link from "next/link";
import { Avatar } from "@/components/Avatar";
import { Icon } from "@/components/Icon";
import { TopBar } from "@/components/TopBar";
import { CHARACTERS } from "@/lib/content";

export const metadata = { title: "Personnages · Afrikenglish" };

export default function CharactersPage() {
  return (
    <>
      <TopBar title="Personnages" />
      <main className="screen plain">
        <p className="intro">Fais connaissance avec des personnes de tout le continent et parle de ce qui les passionne.</p>
        <div className="list">
          {CHARACTERS.map((c, i) => (
            <Link key={c.id} href={`/personnages/${c.id}`} className="row">
              <Avatar initials={c.initials} variant={(i + 1) % 6} />
              <div className="body">
                <strong>{c.name}</strong>
                <small>{c.tagline}</small>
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
