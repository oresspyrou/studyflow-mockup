import { RotateCw } from "lucide-react";
import RiskBadge from "./RiskBadge";
import CourseIcon from "./CourseIcon";

const ACCENT = {
  good: "#0ca30c",
  warning: "#c98500",
  critical: "#d03b3b",
};
const ACCENT_BG = {
  good: "#f0fdf4",
  warning: "#fffbeb",
  critical: "#fef2f2",
};

export default function RiskCard({ atRisk, onRefresh, refreshing }) {
  const { course, label, color, reasonText } = atRisk;
  const accent = ACCENT[color] ?? ACCENT.good;
  const accentBg = ACCENT_BG[color] ?? ACCENT_BG.good;

  return (
    <div
      className="rounded-xl border overflow-hidden"
      style={{ borderColor: accent + "55" }}
    >
      <div
        className="px-4 pt-3 pb-2"
        style={{ backgroundColor: accentBg, borderBottom: `1px solid ${accent}33` }}
      >
        <div className="flex items-center justify-between">
          <h3 className="text-xs font-medium uppercase tracking-wide" style={{ color: accent }}>
            Predicted Risk
          </h3>
          <RiskBadge label={label} color={color} />
        </div>
      </div>
      <div className="bg-white p-4 pt-3">
        <div className="flex items-center gap-2 mb-1.5">
          <CourseIcon courseId={course.id} size={22} className="text-gray-500" />
          <span className="text-lg font-semibold text-gray-900">{course.name}</span>
        </div>
        <p className="text-sm text-gray-500 mb-4 leading-relaxed">{reasonText}</p>
        <button
          onClick={onRefresh}
          className="w-full flex items-center justify-center gap-1.5 py-2.5 rounded-lg border border-gray-200 text-gray-700 text-sm font-medium active:scale-[0.98] transition-transform"
        >
          <RotateCw size={14} className={refreshing ? "animate-spin" : ""} />
          {refreshing ? "Refreshing…" : "Refresh Risk Forecast"}
        </button>
      </div>
    </div>
  );
}
