import { Shuffle } from "lucide-react";
import CourseIcon from "./CourseIcon";

export default function RecommendationCard({ recommendation, onStart, onShuffle }) {
  return (
    <div className="bg-white rounded-xl border border-gray-200 p-4">
      <h3 className="text-xs font-medium text-gray-400 uppercase tracking-wide mb-3">
        Recommended Next Session
      </h3>
      <div className="flex items-center gap-2 mb-1.5">
        <CourseIcon courseId={recommendation.courseId} size={22} className="text-gray-500" />
        <span className="text-lg font-semibold text-gray-900">
          {recommendation.courseName}
        </span>
      </div>
      <p className="text-sm text-gray-500 mb-4">
        {recommendation.format} · {recommendation.duration} min ·{" "}
        {recommendation.timeOfDay}
      </p>
      <div className="flex gap-2">
        <button
          onClick={onStart}
          className="flex-1 py-2.5 rounded-lg text-white text-sm font-medium active:scale-[0.98] transition-transform"
          style={{ backgroundColor: "#6250d6" }}
        >
          Start Session
        </button>
        <button
          onClick={onShuffle}
          className="px-3.5 py-2.5 rounded-lg border border-gray-200 text-sm text-gray-600 active:scale-[0.98] transition-transform"
          aria-label="Shuffle recommendation"
        >
          <Shuffle size={16} />
        </button>
      </div>
    </div>
  );
}
