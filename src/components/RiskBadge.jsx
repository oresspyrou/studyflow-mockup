// Status dot colors from a validated accessibility-tested palette. The text
// stays neutral ink (never the status hue itself), so meaning is carried by
// the dot + label together, not by a loud colored background.
const DOT = {
  good: "#0ca30c",
  warning: "#c98500",
  critical: "#d03b3b",
};

export default function RiskBadge({ label, color }) {
  const dot = DOT[color] ?? DOT.good;

  return (
    <span className="inline-flex items-center gap-1.5 px-2 py-1 rounded-md bg-gray-100 text-xs font-medium text-gray-700">
      <span
        className="w-1.5 h-1.5 rounded-full shrink-0"
        style={{ backgroundColor: dot }}
        aria-hidden="true"
      />
      {label}
    </span>
  );
}
