import { CheckCircle2, TrendingDown, TrendingUp, Minus } from "lucide-react";

const RISK_BG = {
  good: "#f0fdf4",
  warning: "#fffbeb",
  critical: "#fef2f2",
};
const RISK_TEXT = {
  good: "#15803d",
  warning: "#b45309",
  critical: "#b91c1c",
};

function RiskChip({ label, color }) {
  return (
    <span
      className="inline-block px-2.5 py-1 rounded-md text-xs font-semibold"
      style={{ backgroundColor: RISK_BG[color], color: RISK_TEXT[color] }}
    >
      {label}
    </span>
  );
}

export default function SessionCompleteScreen({ result, onContinue }) {
  const { courseName, prevScore, newScore, prevLabel, newLabel, totalHours } = result;
  const delta = newScore - prevScore;
  const improved = delta < 0;
  const unchanged = delta === 0;

  return (
    <div className="h-full flex flex-col items-center justify-center p-6 bg-white">
      <div
        className="w-16 h-16 rounded-full flex items-center justify-center mb-5"
        style={{ backgroundColor: "#f0fdf4" }}
      >
        <CheckCircle2 size={32} style={{ color: "#15803d" }} />
      </div>

      <h1 className="text-2xl font-semibold text-gray-900 mb-1 tracking-tight">
        Session Complete!
      </h1>
      <p className="text-sm text-gray-400 mb-8">{courseName}</p>

      <div className="w-full bg-gray-50 rounded-xl border border-gray-100 p-4 mb-4">
        <p className="text-xs font-medium text-gray-400 uppercase tracking-wide mb-3">
          Predicted Risk Update
        </p>
        <div className="flex items-center gap-3 justify-center">
          <RiskChip label={prevLabel.label} color={prevLabel.color} />
          <span className="text-gray-300">→</span>
          <RiskChip label={newLabel.label} color={newLabel.color} />
        </div>
        <div className="flex items-center justify-center gap-1.5 mt-3">
          {improved ? (
            <TrendingDown size={14} style={{ color: "#15803d" }} />
          ) : unchanged ? (
            <Minus size={14} className="text-gray-400" />
          ) : (
            <TrendingUp size={14} style={{ color: "#b91c1c" }} />
          )}
          <span
            className="text-xs font-medium"
            style={{
              color: improved ? "#15803d" : unchanged ? "#6b7280" : "#b91c1c",
            }}
          >
            {improved
              ? `Risk score dropped by ${Math.abs(delta)} points`
              : unchanged
              ? "Risk score unchanged"
              : `Risk score increased by ${delta} points`}
          </span>
        </div>
      </div>

      <div className="w-full bg-gray-50 rounded-xl border border-gray-100 p-4 mb-8">
        <p className="text-xs font-medium text-gray-400 uppercase tracking-wide mb-1">
          Hours Studied This Week
        </p>
        <p className="text-2xl font-bold text-gray-900">{totalHours}h</p>
        <p className="text-xs text-gray-400 mt-0.5">for {courseName}</p>
      </div>

      <button
        onClick={onContinue}
        className="w-full py-3 rounded-lg text-white font-medium active:scale-[0.98] transition-transform"
        style={{ backgroundColor: "#6250d6" }}
      >
        Back to Dashboard
      </button>
    </div>
  );
}
