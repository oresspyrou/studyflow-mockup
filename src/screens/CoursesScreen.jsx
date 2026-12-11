import { useState } from "react";
import CourseListItem from "../components/CourseListItem";

export default function CoursesScreen({ courses, onStartSession }) {
  const [expandedId, setExpandedId] = useState(null);

  return (
    <div className="h-full flex flex-col p-5 pt-12 gap-3 bg-white">
      <h1 className="text-xl font-semibold text-gray-900 tracking-tight mb-1">Your Courses</h1>
      <p className="text-sm text-gray-400 mb-2">
        Tap a course to see its risk details and start a session.
      </p>
      {courses.map((course) => (
        <CourseListItem
          key={course.id}
          course={course}
          expanded={expandedId === course.id}
          onToggle={() =>
            setExpandedId(expandedId === course.id ? null : course.id)
          }
          onStartSession={onStartSession}
        />
      ))}
    </div>
  );
}
