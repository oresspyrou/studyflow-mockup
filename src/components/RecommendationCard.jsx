export default function RecommendationCard({ recommendation, onStart, onShuffle }) {
  return (
    <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-4">
      <h3 className="text-sm font-semibold text-gray-500 uppercase tracking-wide mb-2">
        Recommended Next Session
      </h3>
      <div className="flex items-center gap-2 mb-1">
        <span className="text-2xl">{recommendation.emoji}</span>
        <span className="text-lg font-bold text-gray-900">
          {recommendation.courseName}
        </span>
      </div>
      <p className="text-sm text-gray-600 mb-3">
        {recommendation.format} · {recommendation.duration} min ·{" "}
        {recommendation.timeOfDay}
      </p>
      <div className="flex gap-2">
        <button
          onClick={onStart}
          className="flex-1 py-2 rounded-xl bg-violet-600 text-white text-sm font-medium active:scale-[0.98] transition-transform"
        >
          Start Session
        </button>
        <button
          onClick={onShuffle}
          className="px-3 py-2 rounded-xl border border-gray-200 text-sm text-gray-600 active:scale-[0.98] transition-transform"
        >
          Shuffle
        </button>
      </div>
      <p className="text-[11px] text-gray-400 mt-2 text-center">
        Powered by your mock study data
      </p>
    </div>
  );
}
