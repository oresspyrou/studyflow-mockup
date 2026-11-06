export default function SessionScreen({ session, onComplete, onBack }) {
  if (!session) {
    return (
      <div className="h-full flex flex-col items-center justify-center p-6 text-center text-gray-400">
        <p>No session selected.</p>
        <button onClick={onBack} className="mt-4 text-violet-600 text-sm font-medium">
          Back to Dashboard
        </button>
      </div>
    );
  }

  return (
    <div className="h-full flex flex-col p-6 pt-12">
      <button onClick={onBack} className="text-sm text-gray-400 mb-6 self-start">
        ← Back
      </button>

      <div className="text-5xl mb-3">{session.emoji}</div>
      <h1 className="text-xl font-bold text-gray-900 mb-1">{session.courseName}</h1>
      <p className="text-sm text-gray-500 mb-6">
        {session.format} · {session.duration} min · {session.timeOfDay}
      </p>

      <div className="w-full h-2 bg-gray-100 rounded-full overflow-hidden mb-8">
        <div className="h-full w-2/3" style={{ backgroundColor: "#3987e5" }} />
      </div>

      <p className="text-sm text-gray-500 mb-8">
        Focus on this session's {session.format.toLowerCase()} until the timer
        ends, then mark it complete to update your study plan.
      </p>

      <div className="flex-1" />
      <button
        onClick={onComplete}
        className="w-full py-3 rounded-xl bg-emerald-600 text-white font-semibold active:scale-[0.98] transition-transform"
      >
        Mark Session Complete
      </button>
    </div>
  );
}
