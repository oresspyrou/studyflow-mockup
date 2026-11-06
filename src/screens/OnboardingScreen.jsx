import { Sparkles } from "lucide-react";
import CourseIcon from "../components/CourseIcon";

export default function OnboardingScreen({ courses, onStart }) {
  return (
    <div className="h-full flex flex-col p-6 pt-14 bg-white">
      <div
        className="w-11 h-11 rounded-xl flex items-center justify-center mb-5"
        style={{ backgroundColor: "#ede9fe" }}
      >
        <Sparkles size={22} style={{ color: "#6250d6" }} strokeWidth={1.75} />
      </div>
      <h1 className="text-2xl font-semibold text-gray-900 tracking-tight mb-2">
        Welcome to StudyFlow
      </h1>
      <p className="text-sm text-gray-500 mb-8 leading-relaxed">
        StudyFlow predicts which course needs your attention next and tells
        you exactly what to study — so you never wonder where to start.
      </p>

      <h2 className="text-xs font-medium text-gray-400 uppercase tracking-wide mb-2">
        Your courses
      </h2>
      <div className="space-y-2 mb-6">
        {courses.map((course) => (
          <div
            key={course.id}
            className="flex items-center gap-2.5 bg-white rounded-xl border border-gray-200 px-3 py-2.5"
          >
            <CourseIcon courseId={course.id} size={18} className="text-gray-500" />
            <span className="text-sm font-medium text-gray-800">
              {course.name}
            </span>
          </div>
        ))}
      </div>

      <div className="flex-1" />
      <button
        onClick={onStart}
        className="w-full py-3 rounded-lg text-white font-medium active:scale-[0.98] transition-transform"
        style={{ backgroundColor: "#6250d6" }}
      >
        Get Started
      </button>
    </div>
  );
}
