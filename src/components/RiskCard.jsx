import { RotateCw } from "lucide-react";
import RiskBadge from "./RiskBadge";
import CourseIcon from "./CourseIcon";

export default function RiskCard({ atRisk, onRefresh, refreshing }) {
  const { course, label, color, reasonText } = atRisk;

  return (
    <div className="bg-white rounded-xl border border-gray-200 p-4">
      <div className="flex items-center justify-between mb-3">
        <h3 className="text-xs font-medium text-gray-400 uppercase tracking-wide">
          Predicted Risk
        </h3>
        <RiskBadge label={label} color={color} />
      </div>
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
  );
}
