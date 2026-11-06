const COLOR_MAP = {
  red: "bg-red-100 text-red-700",
  amber: "bg-amber-100 text-amber-700",
  green: "bg-emerald-100 text-emerald-700",
};

export default function RiskBadge({ label, color }) {
  return (
    <span
      className={`inline-block px-2.5 py-1 rounded-full text-xs font-semibold ${COLOR_MAP[color]}`}
    >
      {label}
    </span>
  );
}
