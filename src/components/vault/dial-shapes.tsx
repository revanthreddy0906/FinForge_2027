/** The vault dial as layered SVGs, shared by the /register teaser and the vault itself. */

const C = 160;

function polar(r: number, deg: number): [number, number] {
  const rad = ((deg - 90) * Math.PI) / 180;
  return [
    Math.round((C + r * Math.cos(rad)) * 100) / 100,
    Math.round((C + r * Math.sin(rad)) * 100) / 100,
  ];
}

const TICKS = Array.from({ length: 60 }, (_, i) => i);
const NUMBERS = Array.from({ length: 10 }, (_, i) => i);
const RINGS = Array.from({ length: 7 }, (_, i) => i);
/** Fixed outer bezel with the lime index mark at 12 o'clock. */
export function Bezel() {
  return (
    <svg viewBox="0 0 320 320" className="absolute inset-0 size-full" fill="none">
      <circle cx={C} cy={C} r="157" stroke="var(--color-border-frame)" strokeWidth="1" />
      <circle cx={C} cy={C} r="149" stroke="var(--color-border-default)" strokeWidth="0.75" />
      <path d="M154 2 L166 2 L160 13 Z" fill="var(--color-bg-accent)" />
    </svg>
  );
}

/** What's behind the door: the prize glow. */
export function Treasure() {
  return (
    <svg viewBox="0 0 320 320" className="absolute inset-0 size-full" fill="none">
      <circle cx={C} cy={C} r="140" fill="var(--color-bg-canvas)" />
      <circle cx={C} cy={C} r="112" fill="var(--color-bg-accent)" opacity="0.12" />
      <circle cx={C} cy={C} r="80" fill="var(--color-bg-accent)" opacity="0.2" />
      <circle cx={C} cy={C} r="52" fill="var(--color-bg-accent)" />
      <text
        x={C}
        y={C}
        textAnchor="middle"
        dominantBaseline="central"
        className="font-display"
        fontSize="64"
        fill="var(--color-text-on-accent)"
      >
        ₹
      </text>
    </svg>
  );
}

/** The turning part: tick ring, numerals and a circuit-teal rosette. */
export function Dial() {
  return (
    <svg viewBox="0 0 320 320" className="size-full" fill="none">
      <circle cx={C} cy={C} r="146" fill="var(--color-bg-surface)" />
      {TICKS.map((i) => {
        const long = i % 6 === 0;
        const [x1, y1] = polar(145, i * 6);
        const [x2, y2] = polar(long ? 133 : 139, i * 6);
        return (
          <line
            key={i}
            x1={x1}
            y1={y1}
            x2={x2}
            y2={y2}
            stroke={long ? "var(--color-text-primary)" : "var(--color-border-strong)"}
            strokeWidth={long ? 1.5 : 0.75}
          />
        );
      })}
      {NUMBERS.map((i) => {
        const [x, y] = polar(119, i * 36);
        return (
          <text
            key={i}
            x={x}
            y={y}
            textAnchor="middle"
            dominantBaseline="central"
            transform={`rotate(${String(i * 36)} ${String(x)} ${String(y)})`}
            className="font-display"
            fontSize="15"
            fill="var(--color-text-secondary)"
          >
            {String(i * 10)}
          </text>
        );
      })}
      <circle cx={C} cy={C} r="104" stroke="var(--color-border-default)" strokeWidth="0.75" />
      {RINGS.map((i) => {
        const r = 98 - i * 6;
        return (
          <ellipse
            key={i}
            cx={C}
            cy={C}
            rx={r}
            ry={r * 0.62}
            transform={`rotate(${String(i * (180 / RINGS.length))} ${String(C)} ${String(C)})`}
            stroke="var(--color-decor-circuit)"
            strokeWidth="0.6"
            opacity={0.55 - i * 0.04}
          />
        );
      })}
    </svg>
  );
}

/** Fixed hub with the keyhole, so the centre reads as a lock even mid-turn. */
export function Hub() {
  return (
    <svg viewBox="0 0 320 320" className="absolute inset-0 size-full" fill="none">
      {/* Lime hub with the logo's blackish keyhole, as on the padlock. */}
      <circle cx={C} cy={C} r="46" fill="var(--lime-400)" />
      <circle cx={C} cy={C} r="46" stroke="var(--lime-300)" strokeWidth="1.5" />
      <circle cx={C} cy={C} r="38" stroke="var(--lime-600)" strokeWidth="0.75" />
      <circle cx={C} cy="152" r="9" fill="var(--color-decor-keyhole)" />
      <path d="M155 156 L165 156 L168 178 L152 178 Z" fill="var(--color-decor-keyhole)" />
    </svg>
  );
}
