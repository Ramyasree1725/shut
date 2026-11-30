export const LANGUAGES = [
  { id: "python", label: "Python 3", monaco: "python", badge: "Py", priority: "Priority 1" },
  { id: "javascript", label: "JavaScript", monaco: "javascript", badge: "JS", priority: "Priority 1" },
  { id: "cpp", label: "C++ 17", monaco: "cpp", badge: "C++" },
  { id: "java", label: "Java 17", monaco: "java", badge: "Java" },
];

export const CATEGORIES = [
  "All",
  "Basic Programming",
  "Arrays",
  "Strings",
  "Mathematics",
  "Data Structures",
  "Algorithms",
  "Trees",
  "Graphs",
  "Dynamic Programming",
  "SQL",
];

export const DIFFICULTY_STYLES = {
  Easy: "text-emerald-400 bg-emerald-500/10 border-emerald-500/30",
  Medium: "text-amber-400 bg-amber-500/10 border-amber-500/30",
  Hard: "text-rose-400 bg-rose-500/10 border-rose-500/30",
};

export const TIER_INFO = {
  Bronze: { icon: "🥉", color: "text-amber-600", border: "border-amber-700/40" },
  Silver: { icon: "🥈", color: "text-slate-300", border: "border-slate-400/40" },
  Gold: { icon: "🥇", color: "text-yellow-400", border: "border-yellow-500/40" },
  Diamond: { icon: "💎", color: "text-sky-400", border: "border-sky-400/40" },
};
