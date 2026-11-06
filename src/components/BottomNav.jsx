import { Home, BookOpen, Calendar, Settings } from "lucide-react";

const TABS = [
  { id: "dashboard", label: "Home", Icon: Home },
  { id: "courses", label: "Courses", Icon: BookOpen },
  { id: "schedule", label: "Schedule", Icon: Calendar },
  { id: "settings", label: "Settings", Icon: Settings },
];

export default function BottomNav({ current, onChange }) {
  return (
    <div className="flex border-t border-gray-100 bg-white">
      {TABS.map(({ id, label, Icon }) => {
        const active = current === id;
        return (
          <button
            key={id}
            onClick={() => onChange(id)}
            className={`flex-1 flex flex-col items-center gap-1 py-2.5 text-[11px] font-medium transition-colors ${
              active ? "text-[#6250d6]" : "text-gray-400"
            }`}
          >
            <Icon size={20} strokeWidth={active ? 2 : 1.75} />
            {label}
          </button>
        );
      })}
    </div>
  );
}
