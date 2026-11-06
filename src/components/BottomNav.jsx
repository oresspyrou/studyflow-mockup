const TABS = [
  { id: "dashboard", label: "Home", icon: "🏠" },
  { id: "courses", label: "Courses", icon: "📚" },
  { id: "schedule", label: "Schedule", icon: "🗓️" },
  { id: "settings", label: "Settings", icon: "⚙️" },
];

export default function BottomNav({ current, onChange }) {
  return (
    <div className="flex border-t border-gray-200 bg-white">
      {TABS.map((tab) => (
        <button
          key={tab.id}
          onClick={() => onChange(tab.id)}
          className={`flex-1 flex flex-col items-center gap-0.5 py-2 text-xs font-medium transition-colors ${
            current === tab.id ? "text-violet-600" : "text-gray-400"
          }`}
        >
          <span className="text-lg leading-none">{tab.icon}</span>
          {tab.label}
        </button>
      ))}
    </div>
  );
}
