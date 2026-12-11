# HW2 Report — StudyFlow Mockup V2

## Reviewer Feedback Summary

We conducted interviews with one reviewer team after they had used the StudyFlow app. Below is a summary of their feedback, organized by the questions asked during the interview.

---

### Who did you think this app is for?

> "Σε φοιτητές που θέλουν βοήθεια με την οργάνωση του διαβάσματος τους, καθώς και σε αυτούς που θέλουν να περάσουν κάποιο μάθημα ευκολότερα, αφού παρέχονται κουιζάκια που βοηθάνε στην εκμάθηση."

**Translation:** For students who want help organizing their studying, and those who want to pass a course more easily, since quizzes that aid learning are provided.

The reviewers correctly identified the target audience. The purpose was partially clear, but they felt more context was needed.

---

### What did you try to do first?

> "Πρώτα ξεκίνησα ένα study session."

**Translation:** First, I started a study session.

The primary flow (starting a session from the dashboard) was intuitive.

---

### Where did you hesitate, get stuck, or give up?

> "Αφού ολοκλήρωσα ένα study session δεν ήξερα τι άλλο να κάνω."

**Translation:** After completing a study session I didn't know what else to do.

The app had no post-session feedback or next-step guidance. After marking a session complete, the user was dropped back on the dashboard with no indication that anything had changed.

---

### What do you think should be added?

The reviewer provided several specific suggestions:

1. **Post-session risk update notification** — After completing a session, the predicted risk should visibly update and inform the user whether it increased or decreased.

2. **Better visual differentiation on the home screen** — All cards looked the same (same color, same style), making it hard to distinguish important information at a glance.

3. **Start a session directly from a course** — When tapping on a course, there should be an option to start a study session for that specific course.

4. **Schedule reordering** — The ability to change the order of sessions in the weekly plan (e.g., move Monday's session to Tuesday).

5. **More context about how data changes** — The user noticed that hours studied and risk score changed but only by accident. A notification or indicator after a session would help.

---

## Changes Made in V2

### 1. Post-Session Completion Screen (addresses feedback points 1 & 5)

**What changed:** After marking a session complete, a new "Session Complete" screen is shown before returning to the dashboard. It displays:
- A before → after risk label comparison (e.g., "High Risk → Medium Risk")
- Whether the risk score went up or down (with a trend icon and point delta)
- Total hours studied this week for the course

**Why:** The reviewers explicitly said they did not know anything had changed after completing a session. This screen makes the impact of studying immediately visible and rewarding.

---

### 2. Dashboard Visual Hierarchy (addresses feedback point 2)

**What changed:** The Predicted Risk card now has a colored header section whose background and border reflect the current risk level — red for High Risk, amber for Medium Risk, green for Low Risk. Additionally, an "All Courses" section was added at the bottom of the dashboard, showing every course's current risk badge in a compact list.

**Why:** The reviewers said "everything is the same color and information gets lost." By tinting the most important card according to its urgency, the visual hierarchy now matches the information hierarchy. The all-courses list lets users see at a glance where they stand across all subjects without navigating to the Courses tab.

---

### 3. Start Session from Course (addresses feedback point 3)

**What changed:** In the Courses tab, expanding a course now shows a "Start Session" button at the bottom of the expanded details. Tapping it immediately launches a study session for that course.

**Why:** The reviewers wanted a direct path from "I see this course is at risk" to "I want to study it now." Previously the only way to start a session was through the dashboard recommendation, which may not show the course the user wants.

---

### 4. Schedule Reordering (addresses feedback point 4)

**What changed:** Each row in the weekly schedule now has up/down arrow buttons allowing users to swap sessions between days. A "Start" (play) button was also added to each row so users can begin any scheduled session directly.

**Why:** The reviewers wanted to reschedule sessions (e.g., move a Monday session to Tuesday). The up/down approach is simple and works well within a mobile-sized interface without requiring drag-and-drop.

---

## Suggestions We Did Not Implement

**None.** All four concrete suggestions from the interview were implemented.
