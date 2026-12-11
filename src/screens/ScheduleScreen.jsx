import { useMemo, useState } from "react";
import { getRecommendedSession } from "../logic/recommender";
import CourseIcon from "../components/CourseIcon";
import { ChevronUp, ChevronDown, Play } from "lucide-react";

const DAYS = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];

export default function ScheduleScreen({ courses, onStartSession }) {
  const initialSessions = useMemo(
    () => DAYS.map((_, i) => getRecommendedSession(courses[i % courses.length])),
    [courses]
  );
  const [sessions, setSessions] = useState(initialSessions);

  function moveUp(index) {
    if (index === 0) return;
    setSessions((prev) => {
      const next = [...prev];
      [next[index - 1], next[index]] = [next[index], next[index - 1]];
      return next;
    });
  }

  function moveDown(index) {
    if (index === sessions.length - 1) return;
    setSessions((prev) => {
      const next = [...prev];
      [next[index], next[index + 1]] = [next[index + 1], next[index]];
      return next;
    });
  }

  return (
    <div className="h-full flex flex-col p-5 pt-12 gap-3 bg-white">
      <h1 className="text-xl font-semibold text-gray-900 tracking-tight mb-1">This Week</h1>
      <p className="text-sm text-gray-400 mb-2">
        Reorder sessions with the arrows, or start one now.
      </p>
      {sessions.map((session, i) => (
        <div
          key={DAYS[i]}
          className="flex items-center gap-2 bg-white rounded-xl border border-gray-200 p-3"
        >
          <div className="w-9 text-center font-medium text-gray-400 text-sm shrink-0">
            {DAYS[i]}
          </div>
          <CourseIcon courseId={session.courseId} size={18} className="text-gray-500 shrink-0" />
          <div className="flex-1 min-w-0">
            <p className="text-sm font-medium text-gray-900 truncate">
              {session.courseName}
            </p>
            <p className="text-xs text-gray-400">
              {session.format} · {session.duration} min
            </p>
          </div>
          <div className="flex items-center gap-1 shrink-0">
            {onStartSession && (
              <button
                onClick={() => onStartSession(session)}
                className="p-1.5 rounded-md text-gray-400 hover:text-gray-600 active:scale-95 transition-transform"
                aria-label="Start session"
              >
                <Play size={13} />
              </button>
            )}
            <div className="flex flex-col">
              <button
                onClick={() => moveUp(i)}
                disabled={i === 0}
                className="p-0.5 rounded text-gray-300 disabled:opacity-30 hover:text-gray-500 active:scale-95 transition-transform"
                aria-label="Move up"
              >
                <ChevronUp size={14} />
              </button>
              <button
                onClick={() => moveDown(i)}
                disabled={i === sessions.length - 1}
                className="p-0.5 rounded text-gray-300 disabled:opacity-30 hover:text-gray-500 active:scale-95 transition-transform"
                aria-label="Move down"
              >
                <ChevronDown size={14} />
              </button>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}
