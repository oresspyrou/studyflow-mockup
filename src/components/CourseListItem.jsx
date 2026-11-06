import { computeRiskScore, riskLabel } from "../logic/riskModel";
import RiskBadge from "./RiskBadge";

export default function CourseListItem({ course, expanded, onToggle }) {
  const score = computeRiskScore(course);
  const { label, color } = riskLabel(score);
  const progressPct = Math.round((course.topicsCovered / course.topicsTotal) * 100);

  return (
    <button
      onClick={onToggle}
      className="w-full text-left bg-white rounded-2xl shadow-sm border border-gray-100 p-4"
    >
      <div className="flex items-center justify-between mb-2">
        <div className="flex items-center gap-2">
          <span className="text-xl">{course.emoji}</span>
          <span className="font-semibold text-gray-900">{course.name}</span>
        </div>
        <RiskBadge label={label} color={color} />
      </div>
      <div className="w-full h-2 bg-gray-100 rounded-full overflow-hidden">
        <div
          className="h-full"
          style={{ width: `${progressPct}%`, backgroundColor: "#3987e5" }}
        />
      </div>
      <p className="text-xs text-gray-400 mt-1">
        {course.topicsCovered}/{course.topicsTotal} topics covered
      </p>

      {expanded && (
        <div className="mt-3 pt-3 border-t border-gray-100 text-xs text-gray-500 space-y-1">
          <p>Difficulty: {course.difficulty}/5</p>
          <p>Days until exam: {course.daysUntilExam}</p>
          <p>Last quiz score: {course.lastQuizScore}%</p>
          <p>Hours studied this week: {course.hoursStudiedThisWeek}h</p>
          <p className="text-gray-400 italic">Risk score: {score}</p>
        </div>
      )}
    </button>
  );
}
