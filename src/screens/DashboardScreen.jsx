import { useEffect, useMemo, useState } from "react";
import RiskCard from "../components/RiskCard";
import RecommendationCard from "../components/RecommendationCard";
import RiskBadge from "../components/RiskBadge";
import { getMostAtRiskCourse, jitterCourse, computeRiskScore, riskLabel } from "../logic/riskModel";
import { getRecommendedSession, shuffleRecommendation } from "../logic/recommender";

export default function DashboardScreen({ courses, onJitterCourse, onStartSession }) {
  const [refreshing, setRefreshing] = useState(false);
  const [recommendation, setRecommendation] = useState(null);

  const atRisk = useMemo(() => getMostAtRiskCourse(courses), [courses]);

  useEffect(() => {
    setRecommendation(null);
  }, [atRisk.course.id]);

  const activeRecommendation = recommendation ?? getRecommendedSession(atRisk.course);

  function handleRefresh() {
    setRefreshing(true);
    setTimeout(() => {
      onJitterCourse(atRisk.course.id, jitterCourse);
      setRefreshing(false);
    }, 500);
  }

  function handleShuffle() {
    setRecommendation(shuffleRecommendation(atRisk.course));
  }

  return (
    <div className="h-full flex flex-col p-5 pt-12 gap-5 bg-white">
      <div>
        <h1 className="text-xl font-semibold text-gray-900 tracking-tight">Hey there</h1>
        <p className="text-sm text-gray-400">Here's your study forecast for today.</p>
      </div>

      <RiskCard atRisk={atRisk} onRefresh={handleRefresh} refreshing={refreshing} />
      <RecommendationCard
        recommendation={activeRecommendation}
        onStart={() => onStartSession(activeRecommendation)}
        onShuffle={handleShuffle}
      />

      <div>
        <h3 className="text-xs font-medium text-gray-400 uppercase tracking-wide mb-2">
          All Courses
        </h3>
        <div className="flex flex-col gap-1.5">
          {courses.map((course) => {
            const score = computeRiskScore(course);
            const { label, color } = riskLabel(score);
            return (
              <div
                key={course.id}
                className="flex items-center justify-between py-2 px-3 rounded-lg bg-gray-50 border border-gray-100"
              >
                <span className="text-sm text-gray-700 font-medium">{course.name}</span>
                <RiskBadge label={label} color={color} />
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
