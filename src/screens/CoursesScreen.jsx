import { useState } from "react";
import CourseListItem from "../components/CourseListItem";

export default function CoursesScreen({ courses }) {
  const [expandedId, setExpandedId] = useState(null);

  return (
    <div className="h-full flex flex-col p-5 pt-12 gap-3 bg-gray-50">
      <h1 className="text-xl font-bold text-gray-900 mb-1">Your Courses</h1>
      <p className="text-sm text-gray-500 mb-2">
        Tap a course to see what's behind its risk score.
      </p>
      {courses.map((course) => (
        <CourseListItem
          key={course.id}
          course={course}
          expanded={expandedId === course.id}
          onToggle={() =>
            setExpandedId(expandedId === course.id ? null : course.id)
          }
        />
      ))}
    </div>
  );
}
