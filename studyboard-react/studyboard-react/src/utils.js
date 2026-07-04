// Same helper logic as script.js — just no DOM here.
// React re-renders from state, so these are now pure functions
// that App.jsx and TaskCard.jsx call during render.

export function uid() {
  return Date.now().toString(36) + Math.random().toString(36).slice(2, 7);
}

export function todayStr() {
  const d = new Date();
  return d.toISOString().slice(0, 10);
}

export function formatDue(dateStr) {
  const [y, m, d] = dateStr.split("-").map(Number);
  const due = new Date(y, m - 1, d);
  return due.toLocaleDateString("en-US", { month: "short", day: "numeric" });
}

export function isOverdue(task) {
  return !task.completed && task.dueDate < todayStr();
}

export function isDueToday(task) {
  return !task.completed && task.dueDate === todayStr();
}

export const SUBJECTS = ["Math", "Science", "English", "History", "Computer Science", "social science", "Other"];
