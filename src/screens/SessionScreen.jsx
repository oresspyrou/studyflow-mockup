import { ArrowLeft, CheckCircle2 } from "lucide-react";
import CourseIcon from "../components/CourseIcon";

export default function SessionScreen({ session, onComplete, onBack }) {
  if (!session) {
    return (
      <div className="h-full flex flex-col items-center justify-center p-6 text-center text-gray-400 bg-white">
        <p>No session selected.</p>
        <button
          onClick={onBack}
          className="mt-4 text-sm font-medium"
          style={{ color: "#6250d6" }}
        >
          Back to Dashboard
        </button>
      </div>
    );
  }

  return (
    <div className="h-full flex flex-col p-6 pt-12 bg-white">
      <button
        onClick={onBack}
        className="flex items-center gap-1 text-sm text-gray-400 mb-8 self-start"
      >
        <ArrowLeft size={16} />
        Back
      </button>

      <div
        className="w-12 h-12 rounded-xl flex items-center justify-center mb-4"
        style={{ backgroundColor: "#f3f4f6" }}
      >
        <CourseIcon courseId={session.courseId} size={24} className="text-gray-600" />
      </div>
      <h1 className="text-xl font-semibold text-gray-900 tracking-tight mb-1">
        {session.courseName}
      </h1>
      <p className="text-sm text-gray-400 mb-8">
        {session.format} · {session.duration} min · {session.timeOfDay}
      </p>

      <div className="w-full h-1.5 bg-gray-100 rounded-full overflow-hidden mb-8">
        <div className="h-full w-2/3" style={{ backgroundColor: "#3987e5" }} />
      </div>

      <p className="text-sm text-gray-500 mb-8 leading-relaxed">
        Focus on this session's {session.format.toLowerCase()} until the timer
        ends, then mark it complete to update your study plan.
      </p>

      <div className="flex-1" />
      <button
        onClick={onComplete}
        className="w-full flex items-center justify-center gap-2 py-3 rounded-lg text-white font-medium active:scale-[0.98] transition-transform"
        style={{ backgroundColor: "#6250d6" }}
      >
        <CheckCircle2 size={18} />
        Mark Session Complete
      </button>
    </div>
  );
}
