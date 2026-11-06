import { useMemo } from "react";
import { getRecommendedSession } from "../logic/recommender";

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
    <div className="h-full flex flex-col p-5 pt-12 gap-3 bg-gray-50">
      <h1 className="text-xl font-bold text-gray-900 mb-1">This Week</h1>
      <p className="text-sm text-gray-500 mb-2">
        Your recommended study plan for the week ahead.
      </p>
      {plan.map(({ day, session }) => (
        <div
          key={day}
          className="flex items-center gap-3 bg-white rounded-2xl shadow-sm border border-gray-100 p-3"
        >
          <div className="w-10 text-center font-semibold text-gray-400 text-sm">
            {day}
          </div>
          <div className="text-xl">{session.emoji}</div>
          <div className="flex-1">
            <p className="text-sm font-semibold text-gray-900">
              {session.courseName}
            </p>
            <p className="text-xs text-gray-500">
              {session.format} · {session.duration} min · {session.timeOfDay}
            </p>
          </div>
        </div>
      ))}
    </div>
  );
}
