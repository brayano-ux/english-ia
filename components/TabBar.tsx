"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Icon, type IconName } from "./Icon";

const TABS: { href: string; label: string; icon: IconName }[] = [
  { href: "/", label: "Apprendre", icon: "home" },
  { href: "/progres", label: "Progrès", icon: "chart" },
  { href: "/profil", label: "Profil", icon: "user" },
];

export function TabBar() {
  const path = usePathname();
  return (
    <div className="tabbar">
      <nav aria-label="Navigation principale">
        {TABS.map((t) => (
          <Link key={t.href} href={t.href} aria-current={path === t.href ? "page" : undefined}>
            <Icon name={t.icon} size={22} />
            {t.label}
          </Link>
        ))}
      </nav>
    </div>
  );
}
