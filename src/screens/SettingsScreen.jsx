import { useState } from "react";

export default function SettingsScreen({ onReset }) {
  const [hours, setHours] = useState(2);
  const [notifications, setNotifications] = useState(true);

  return (
    <div className="h-full flex flex-col p-5 pt-12 gap-5 bg-gray-50">
      <h1 className="text-xl font-bold text-gray-900">Settings</h1>

      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-4">
        <p className="text-sm font-semibold text-gray-700 mb-1">Name</p>
        <p className="text-sm text-gray-500">Alex Papadopoulos</p>
      </div>

      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-4">
        <p className="text-sm font-semibold text-gray-700 mb-2">
          Target study hours / day: {hours}h
        </p>
        <input
          type="range"
          min="1"
          max="6"
          value={hours}
          onChange={(e) => setHours(Number(e.target.value))}
          className="w-full accent-violet-600"
        />
      </div>

      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-4 flex items-center justify-between">
        <p className="text-sm font-semibold text-gray-700">Notifications</p>
        <button
          onClick={() => setNotifications((n) => !n)}
          className={`w-11 h-6 rounded-full transition-colors relative ${
            notifications ? "bg-violet-600" : "bg-gray-300"
          }`}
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
        className="w-full py-3 rounded-xl border border-red-200 text-red-600 font-semibold"
      >
        Reset Demo Data
      </button>
    </div>
  );
}
