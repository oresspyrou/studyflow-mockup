import { computeRiskScore, riskLabel } from "../logic/riskModel";
import { getRecommendedSession } from "../logic/recommender";
import RiskBadge from "./RiskBadge";
import CourseIcon from "./CourseIcon";

export default function CourseListItem({ course, expanded, onToggle, onStartSession }) {
  const score = computeRiskScore(course);
  const { label, color } = riskLabel(score);
  const progressPct = Math.round((course.topicsCovered / course.topicsTotal) * 100);

  function handleStartSession(e) {
    e.stopPropagation();
    onStartSession(getRecommendedSession(course));
  }

  return (
    <button
      onClick={onToggle}
      className="w-full text-left bg-white rounded-xl border border-gray-200 p-4"
    >
      <div className="flex items-center justify-between mb-3">
        <div className="flex items-center gap-2.5">
          <CourseIcon courseId={course.id} className="text-gray-500" />
          <span className="font-medium text-gray-900">{course.name}</span>
        </div>
        <RiskBadge label={label} color={color} />
      </div>
      <div className="w-full h-1.5 bg-gray-100 rounded-full overflow-hidden">
        <div
          className="h-full"
          style={{ width: `${progressPct}%`, backgroundColor: "#3987e5" }}
        />
      </div>
      <p className="text-xs text-gray-400 mt-1.5">
        {course.topicsCovered}/{course.topicsTotal} topics covered
      </p>

      {expanded && (
        <div className="mt-3 pt-3 border-t border-gray-100 text-xs text-gray-500 space-y-1">
          <p>Difficulty: {course.difficulty}/5</p>
          <p>Days until exam: {course.daysUntilExam}</p>
          <p>Last quiz score: {course.lastQuizScore}%</p>
          <p>Hours studied this week: {course.hoursStudiedThisWeek}h</p>
          <p className="text-gray-400">Risk score: {score}</p>
          {onStartSession && (
            <button
              onClick={handleStartSession}
              className="mt-2 w-full py-2 rounded-lg text-white text-xs font-medium active:scale-[0.98] transition-transform"
              style={{ backgroundColor: "#6250d6" }}
            >
              Start Session
            </button>
          )}
        </div>
      )}
    </button>
  );
}
