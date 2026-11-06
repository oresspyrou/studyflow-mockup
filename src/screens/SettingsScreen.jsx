import { useState } from "react";
import { RotateCcw } from "lucide-react";

export default function SettingsScreen({ onReset }) {
  const [hours, setHours] = useState(2);
  const [notifications, setNotifications] = useState(true);

  return (
    <div className="h-full flex flex-col p-5 pt-12 gap-4 bg-white">
      <h1 className="text-xl font-semibold text-gray-900 tracking-tight mb-1">Settings</h1>

      <div className="bg-white rounded-xl border border-gray-200 p-4">
        <p className="text-sm font-medium text-gray-900 mb-1">Name</p>
        <p className="text-sm text-gray-400">Alex Papadopoulos</p>
      </div>

      <div className="bg-white rounded-xl border border-gray-200 p-4">
        <p className="text-sm font-medium text-gray-900 mb-3">
          Target study hours / day: {hours}h
        </p>
        <input
          type="range"
          min="1"
          max="6"
          value={hours}
          onChange={(e) => setHours(Number(e.target.value))}
          className="w-full"
          style={{ accentColor: "#6250d6" }}
        />
      </div>

      <div className="bg-white rounded-xl border border-gray-200 p-4 flex items-center justify-between">
        <p className="text-sm font-medium text-gray-900">Notifications</p>
        <button
          onClick={() => setNotifications((n) => !n)}
          className="w-11 h-6 rounded-full transition-colors relative"
          style={{ backgroundColor: notifications ? "#6250d6" : "#e5e7eb" }}
        >
          <span
            className={`absolute top-0.5 w-5 h-5 bg-white rounded-full transition-transform ${
              notifications ? "translate-x-5" : "translate-x-0.5"
            }`}
          />
        </button>
      </div>

      <div className="flex-1" />
      <button
        onClick={onReset}
        className="w-full flex items-center justify-center gap-1.5 py-2.5 rounded-lg border border-gray-200 text-red-500 text-sm font-medium"
      >
        <RotateCcw size={14} />
        Reset Demo Data
      </button>
    </div>
  );
}
