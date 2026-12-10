import { Icon } from "./Icon";

export function Choice<T extends string | number>({
  options,
  value,
  onChange,
}: {
  options: { id: T; label: string; detail?: string }[];
  value: T;
  onChange: (value: T) => void;
}) {
  return (
    <div className="segmented" role="radiogroup">
      {options.map((o) => (
        <button
          key={String(o.id)}
          type="button"
          className="option"
          role="radio"
          aria-checked={value === o.id}
          aria-pressed={value === o.id}
          onClick={() => onChange(o.id)}
        >
          <div>
            <strong>{o.label}</strong>
            {o.detail && <small>{o.detail}</small>}
          </div>
          <span className="dot">{value === o.id && <Icon name="check" size={14} />}</span>
        </button>
      ))}
    </div>
  );
}

export const GOALS = [
  { id: 5, label: "Tranquille", detail: "5 messages par jour · ~5 min" },
  { id: 10, label: "Régulier", detail: "10 messages par jour · ~10 min" },
  { id: 20, label: "Sérieux", detail: "20 messages par jour · ~20 min" },
  { id: 30, label: "Intense", detail: "30 messages par jour · ~30 min" },
];
