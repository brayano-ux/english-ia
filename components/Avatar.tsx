export function Avatar({ initials, variant = 0, large = false }: { initials: string; variant?: number; large?: boolean }) {
  const v = variant ? ` v${variant}` : "";
  return (
    <span className={`avatar${large ? " lg" : ""}${v}`} aria-hidden>
      {initials}
    </span>
  );
}
