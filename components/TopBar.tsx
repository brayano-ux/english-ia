import Link from "next/link";

export function TopBar({ title, back }: { title: React.ReactNode; back?: string }) {
  return (
    <header className="topbar">
      {back && (
        <Link href={back} className="back" aria-label="Retour">
          ←
        </Link>
      )}
      <h1>{title}</h1>
    </header>
  );
}
