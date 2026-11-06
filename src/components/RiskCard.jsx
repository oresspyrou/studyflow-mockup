import RiskBadge from "./RiskBadge";

export default function RiskCard({ atRisk, onRefresh, refreshing }) {
  const { course, label, color, reasonText } = atRisk;

  return (
    <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-4">
      <div className="flex items-center justify-between mb-2">
        <h3 className="text-sm font-semibold text-gray-500 uppercase tracking-wide">
          Predicted Risk
        </h3>
        <RiskBadge label={label} color={color} />
      </div>
      <div className="flex items-center gap-2 mb-1">
        <span className="text-2xl">{course.emoji}</span>
        <span className="text-lg font-bold text-gray-900">{course.name}</span>
      </div>
      <p className="text-sm text-gray-500 mb-3">{reasonText}</p>
      <button
        onClick={onRefresh}
        className="w-full py-2 rounded-xl bg-gray-900 text-white text-sm font-medium active:scale-[0.98] transition-transform"
      >
        {refreshing ? "Refreshing…" : "Refresh Risk Forecast"}
      </button>
      <p className="text-[11px] text-gray-400 mt-2 text-center">
        Powered by your mock study data
      </p>
    </div>
  );
}
