export default function OnboardingScreen({ courses, onStart }) {
  return (
    <div className="h-full flex flex-col p-6 pt-14">
      <div className="text-5xl mb-4">🧠</div>
      <h1 className="text-2xl font-bold text-gray-900 mb-2">
        Welcome to StudyFlow
      </h1>
      <p className="text-sm text-gray-500 mb-6">
        StudyFlow predicts which course needs your attention next and tells
        you exactly what to study — so you never wonder where to start.
      </p>

      <h2 className="text-xs font-semibold text-gray-400 uppercase tracking-wide mb-2">
        Your courses
      </h2>
      <div className="space-y-2 mb-6">
        {courses.map((course) => (
          <div
            key={course.id}
            className="flex items-center gap-2 bg-white rounded-xl border border-gray-100 px-3 py-2 shadow-sm"
          >
            <span className="text-lg">{course.emoji}</span>
            <span className="text-sm font-medium text-gray-800">
              {course.name}
            </span>
          </div>
        ))}
      </div>

      <div className="flex-1" />
      <button
        onClick={onStart}
        className="w-full py-3 rounded-xl bg-violet-600 text-white font-semibold active:scale-[0.98] transition-transform"
      >
        Get Started
      </button>
    </div>
  );
}
