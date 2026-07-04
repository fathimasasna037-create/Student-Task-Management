import TaskCard from "./TaskCard.jsx";
import { isOverdue } from "../utils.js";

// Old code: render() filtered + sorted `tasks`, then rebuilt corkboard.innerHTML
// from scratch every time (wiping and recreating every card's DOM node).
// New code: React does that diffing for us — we just return the JSX for the
// current list, and React only updates what actually changed.
export default function CorkBoard({ tasks, filter, onToggle, onEdit, onDelete }) {
  let visible = tasks.slice();

  if (filter === "pending") visible = visible.filter(t => !t.completed);
  else if (filter === "completed") visible = visible.filter(t => t.completed);
  else if (filter === "overdue") visible = visible.filter(isOverdue);

  visible.sort((a, b) => {
    if (a.completed !== b.completed) return a.completed ? 1 : -1;
    return a.dueDate.localeCompare(b.dueDate);
  });

  if (visible.length === 0) {
    return (
      <p className="empty-state">
        Nothing here. The board's clear — pin a new task above to get started.
      </p>
    );
  }

  return (
    <main className="corkboard">
      <div className="card-grid">
        {visible.map(task => (
          <TaskCard
            key={task.id}
            task={task}
            onToggle={onToggle}
            onEdit={onEdit}
            onDelete={onDelete}
          />
        ))}
      </div>
    </main>
  );
}
