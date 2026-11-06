import { useEffect, useMemo, useState } from "react";
import RiskCard from "../components/RiskCard";
import RecommendationCard from "../components/RecommendationCard";
import { getMostAtRiskCourse, jitterCourse } from "../logic/riskModel";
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
    </div>
  );
}
