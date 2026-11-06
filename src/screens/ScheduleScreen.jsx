import { useMemo } from "react";
import { getRecommendedSession } from "../logic/recommender";
import CourseIcon from "../components/CourseIcon";

const DAYS = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];

export default function ScheduleScreen({ courses }) {
  const plan = useMemo(
    () =>
      DAYS.map((day, i) => ({
        day,
        session: getRecommendedSession(courses[i % courses.length]),
      })),
    [courses]
  );

  return (
    <div className="h-full flex flex-col p-5 pt-12 gap-3 bg-white">
      <h1 className="text-xl font-semibold text-gray-900 tracking-tight mb-1">This Week</h1>
      <p className="text-sm text-gray-400 mb-2">
        Your recommended study plan for the week ahead.
      </p>
      {plan.map(({ day, session }) => (
        <div
          key={day}
          className="flex items-center gap-3 bg-white rounded-xl border border-gray-200 p-3"
        >
          <div className="w-9 text-center font-medium text-gray-400 text-sm">
            {day}
          </div>
          <CourseIcon courseId={session.courseId} size={18} className="text-gray-500" />
          <div className="flex-1">
            <p className="text-sm font-medium text-gray-900">
              {session.courseName}
            </p>
            <p className="text-xs text-gray-400">
              {session.format} · {session.duration} min · {session.timeOfDay}
            </p>
          </div>
        </div>
      ))}
    </div>
  );
}
