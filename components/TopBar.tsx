import Link from "next/link";
import { Icon } from "./Icon";

export function TopBar({ title, subtitle, back = "/" }: { title: string; subtitle?: string; back?: string }) {
  return (
    <header className="topbar">
      <Link href={back} className="icon-btn" aria-label="Retour">
        <Icon name="back" />
      </Link>
      <div className="title">
        <div style={{ minWidth: 0 }}>
          <strong>{title}</strong>
          {subtitle && <small>{subtitle}</small>}
        </div>
      </div>
    </header>
  );
}
