import { useState } from "react";
import PhoneFrame from "./components/PhoneFrame";
import BottomNav from "./components/BottomNav";
import OnboardingScreen from "./screens/OnboardingScreen";
import DashboardScreen from "./screens/DashboardScreen";
import SessionScreen from "./screens/SessionScreen";
import SessionCompleteScreen from "./screens/SessionCompleteScreen";
import CoursesScreen from "./screens/CoursesScreen";
import ScheduleScreen from "./screens/ScheduleScreen";
import SettingsScreen from "./screens/SettingsScreen";
import { initialCourses } from "./data/mockData";
import { computeRiskScore, riskLabel } from "./logic/riskModel";

export default function App() {
  const [courses, setCourses] = useState(initialCourses);
  const [onboarded, setOnboarded] = useState(false);
  const [currentTab, setCurrentTab] = useState("dashboard");
  const [activeSession, setActiveSession] = useState(null);
  const [sessionResult, setSessionResult] = useState(null);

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
      const course = courses.find((c) => c.id === activeSession.courseId);
      const prevScore = computeRiskScore(course);
      const updatedCourse = {
        ...course,
        hoursStudiedThisWeek: course.hoursStudiedThisWeek + 1,
        topicsCovered: Math.min(course.topicsTotal, course.topicsCovered + 1),
      };
      const newScore = computeRiskScore(updatedCourse);
      setCourses((prev) =>
        prev.map((c) => (c.id === activeSession.courseId ? updatedCourse : c))
      );
      setSessionResult({
        courseName: course.name,
        prevScore,
        newScore,
        prevLabel: riskLabel(prevScore),
        newLabel: riskLabel(newScore),
        totalHours: updatedCourse.hoursStudiedThisWeek,
      });
    }
    setActiveSession(null);
  }

  function handleDismissResult() {
    setSessionResult(null);
    setCurrentTab("dashboard");
  }

  function handleReset() {
    setCourses(initialCourses);
    setActiveSession(null);
    setSessionResult(null);
    setCurrentTab("dashboard");
  }

  let content;
  if (!onboarded) {
    content = (
      <OnboardingScreen courses={courses} onStart={() => setOnboarded(true)} />
    );
  } else if (sessionResult) {
    content = (
      <SessionCompleteScreen result={sessionResult} onContinue={handleDismissResult} />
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
    content = <CoursesScreen courses={courses} onStartSession={handleStartSession} />;
  } else if (currentTab === "schedule") {
    content = <ScheduleScreen courses={courses} onStartSession={handleStartSession} />;
  } else {
    content = <SettingsScreen onReset={handleReset} />;
  }

  const showNav = onboarded && !activeSession && !sessionResult;

  return (
    <PhoneFrame>
      <div className="h-full flex flex-col">
        <div className="flex-1 overflow-y-auto">{content}</div>
        {showNav && <BottomNav current={currentTab} onChange={setCurrentTab} />}
      </div>
    </PhoneFrame>
  );
}
