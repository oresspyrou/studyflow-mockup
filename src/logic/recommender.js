import { sessionFormats, timesOfDay } from "../data/mockData";

// Mocked "recommender system": picks the next best study session for a
// course. Weighted so low quiz scores lean toward Practice Problems and
// high difficulty leans toward Video Lesson, otherwise randomized — enough
// to feel personalized without any real model behind it.
export function getRecommendedSession(course) {
  let format;
  if (course.lastQuizScore < 60) {
    format = "Practice Problems";
  } else if (course.difficulty >= 4) {
    format = "Video Lesson";
  } else {
    format = sessionFormats[Math.floor(Math.random() * sessionFormats.length)];
  }

  const duration = 20 + course.difficulty * 5;
  const timeOfDay = timesOfDay[Math.floor(Math.random() * timesOfDay.length)];

  return {
    courseId: course.id,
    courseName: course.name,
    emoji: course.emoji,
    format,
    duration,
    timeOfDay,
  };
}

export function shuffleRecommendation(course) {
  const format = sessionFormats[Math.floor(Math.random() * sessionFormats.length)];
  const timeOfDay = timesOfDay[Math.floor(Math.random() * timesOfDay.length)];
  const duration = 15 + Math.floor(Math.random() * 4) * 10;

  return {
    courseId: course.id,
    courseName: course.name,
    emoji: course.emoji,
    format,
    duration,
    timeOfDay,
  };
}
