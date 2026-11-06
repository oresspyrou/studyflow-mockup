import { BarChart3, Calculator, Database, Megaphone } from "lucide-react";

const ICONS = {
  calc2: Calculator,
  db: Database,
  mkt: Megaphone,
  stats: BarChart3,
};

export default function CourseIcon({ courseId, size = 20, className = "" }) {
  const Icon = ICONS[courseId] ?? Calculator;
  return <Icon size={size} className={className} strokeWidth={1.75} />;
}
