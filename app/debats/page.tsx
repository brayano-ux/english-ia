import Link from "next/link";
import { Icon } from "@/components/Icon";
import { TopBar } from "@/components/TopBar";
import { DEBATES } from "@/lib/content";

export const metadata = { title: "Débats · Afrikenglish" };

export default function DebatesPage() {
  return (
    <>
      <TopBar title="Débats" />
      <main className="screen plain">
        <p className="intro">Choisis un sujet. Ama défendra le point de vue opposé au tien : à toi de la convaincre !</p>
        <div className="list">
          {DEBATES.map((d) => (
            <Link key={d.id} href={`/debats/${d.id}`} className="row">
              <span className="glyph">
                <Icon name="scale" size={20} />
              </span>
              <div className="body">
                <strong>{d.titre}</strong>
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
