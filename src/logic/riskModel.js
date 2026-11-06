// Mocked "predictive model": estimates how likely a student is to struggle
// with a course soon, from a weighted mix of mocked signals. No real ML —
// just enough arithmetic to produce plausible, explainable scores.
export function computeRiskScore(course) {
  const examUrgency = Math.max(0, 10 - course.daysUntilExam) * 4;
  const difficultyFactor = course.difficulty * 6;
  const performanceGap = (100 - course.lastQuizScore) * 0.4;
  const studyDeficit = Math.max(0, 6 - course.hoursStudiedThisWeek) * 5;
  return Math.round(examUrgency + difficultyFactor + performanceGap + studyDeficit);
}

export function riskLabel(score) {
  if (score > 70) return { label: "High Risk", color: "critical" };
  if (score > 40) return { label: "Medium Risk", color: "warning" };
  return { label: "Low Risk", color: "good" };
}

export function getMostAtRiskCourse(courses) {
  const scored = courses
    .map((course) => ({ course, score: computeRiskScore(course) }))
    .sort((a, b) => b.score - a.score);

  const top = scored[0];
  const { course, score } = top;
  const reasonText = `Exam in ${course.daysUntilExam} day${course.daysUntilExam === 1 ? "" : "s"}, last quiz ${course.lastQuizScore}%, only ${course.hoursStudiedThisWeek}h studied this week.`;

  return { course, score, reasonText, ...riskLabel(score) };
}

// Small believable jitter so "Refresh Risk Forecast" visibly changes things
// without requiring a real backend.
export function jitterCourse(course) {
  const hoursJitter = Math.random() < 0.5 ? -1 : 1;
  return {
    ...course,
    hoursStudiedThisWeek: Math.max(
      0,
      course.hoursStudiedThisWeek + hoursJitter * Math.round(Math.random())
    ),
    daysUntilExam: Math.max(0, course.daysUntilExam - (Math.random() < 0.3 ? 1 : 0)),
  };
}
