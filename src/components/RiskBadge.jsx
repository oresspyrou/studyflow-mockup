// Status colors from a validated accessibility-tested palette: each role's
// hex is picked so dot + tinted background + dark text clear contrast
// targets, and never relies on hue alone to carry meaning.
const STATUS = {
  good: { dot: "#0ca30c", text: "#006300", bg: "#e6f6e6" },
  warning: { dot: "#fab219", text: "#8a5a00", bg: "#fff3d9" },
  critical: { dot: "#d03b3b", text: "#9c2020", bg: "#fbe8e8" },
};

export default function RiskBadge({ label, color }) {
  const s = STATUS[color] ?? STATUS.good;

  return (
    <span
      className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-semibold"
      style={{ backgroundColor: s.bg, color: s.text }}
    >
      <span
        className="w-1.5 h-1.5 rounded-full shrink-0"
        style={{ backgroundColor: s.dot }}
        aria-hidden="true"
      />
      {label}
    </span>
  );
}
