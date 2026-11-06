import { useState } from "react";
import PhoneFrame from "./components/PhoneFrame";
import BottomNav from "./components/BottomNav";
import OnboardingScreen from "./screens/OnboardingScreen";
import DashboardScreen from "./screens/DashboardScreen";
import SessionScreen from "./screens/SessionScreen";
import CoursesScreen from "./screens/CoursesScreen";
import ScheduleScreen from "./screens/ScheduleScreen";
import SettingsScreen from "./screens/SettingsScreen";
import { initialCourses } from "./data/mockData";

export default function App() {
  const [courses, setCourses] = useState(initialCourses);
  const [onboarded, setOnboarded] = useState(false);
  const [currentTab, setCurrentTab] = useState("dashboard");
  const [activeSession, setActiveSession] = useState(null);

  function handleJitterCourse(courseId, jitterFn) {
    setCourses((prev) =>
      prev.map((c) => (c.id === courseId ? jitterFn(c) : c))
    );
  }

  function handleStartSession(session) {
    setActiveSession(session);
  }

  function handleCompleteSession() {
    if (activeSession) {
      setCourses((prev) =>
        prev.map((c) =>
          c.id === activeSession.courseId
            ? {
                ...c,
                hoursStudiedThisWeek: c.hoursStudiedThisWeek + 1,
                topicsCovered: Math.min(c.topicsTotal, c.topicsCovered + 1),
              }
            : c
        )
      );
    }
    setActiveSession(null);
    setCurrentTab("dashboard");
  }

  function handleReset() {
    setCourses(initialCourses);
    setActiveSession(null);
    setCurrentTab("dashboard");
  }

  let content;
  if (!onboarded) {
    content = (
      <OnboardingScreen courses={courses} onStart={() => setOnboarded(true)} />
    );
  } else if (activeSession) {
    content = (
      <SessionScreen
        session={activeSession}
        onComplete={handleCompleteSession}
        onBack={() => setActiveSession(null)}
      />
    );
  } else if (currentTab === "dashboard") {
    content = (
      <DashboardScreen
        courses={courses}
        onJitterCourse={handleJitterCourse}
        onStartSession={handleStartSession}
      />
    );
  } else if (currentTab === "courses") {
    content = <CoursesScreen courses={courses} />;
  } else if (currentTab === "schedule") {
    content = <ScheduleScreen courses={courses} />;
  } else {
    content = <SettingsScreen onReset={handleReset} />;
  }

  const showNav = onboarded && !activeSession;

  return (
    <PhoneFrame>
      <div className="h-full flex flex-col">
        <div className="flex-1 overflow-y-auto">{content}</div>
        {showNav && <BottomNav current={currentTab} onChange={setCurrentTab} />}
      </div>
    </PhoneFrame>
  );
}
