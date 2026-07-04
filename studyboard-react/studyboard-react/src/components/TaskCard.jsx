import { formatDue, isOverdue, isDueToday } from "../utils.js";

// Old code: buildCard() built an HTML string with template literals, then
// manually escaped user text and attached 3 click listeners to it.
// New code: JSX is the template, React escapes {task.title} for us automatically
// (no escapeHtml needed), and click handlers are just props.
export default function TaskCard({ task, onToggle, onEdit, onDelete }) {
  const overdue = isOverdue(task);
  const dueToday = isDueToday(task);

  return (
    <article
      className={"task-card" + (task.completed ? " completed" : "")}
      data-priority={task.priority}
    >
      <div className="card-top">
        <span className="subject-tag" data-subject={task.subject}>{task.subject}</span>
        <button
          className={"check-btn" + (task.completed ? " checked" : "")}
          title={`Mark as ${task.completed ? "pending" : "completed"}`}
          aria-label="Toggle complete"
          onClick={() => onToggle(task.id)}
        />
      </div>

      <p className="task-title">{task.title}</p>

      <div className="card-bottom">
        <span className={"due-stamp" + (overdue ? " overdue" : dueToday ? " today" : "")}>
          {overdue ? `OVERDUE · ${formatDue(task.dueDate)}` : dueToday ? "DUE TODAY" : `Due ${formatDue(task.dueDate)}`}
        </span>
        <div className="card-actions">
          <button className="icon-btn edit" title="Edit task" onClick={() => onEdit(task.id)}>Edit</button>
          <button className="icon-btn delete" title="Delete task" onClick={() => onDelete(task.id)}>Delete</button>
        </div>
      </div>
    </article>
  );
}
