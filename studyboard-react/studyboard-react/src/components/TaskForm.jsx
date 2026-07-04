import { useState, useEffect, useRef } from "react";
import { todayStr, SUBJECTS } from "../utils.js";

const BLANK = { title: "", subject: "Math", dueDate: todayStr(), priority: "medium" };

// Old code: form fields were read directly from the DOM (titleInput.value, etc.)
// and startEdit() manually pushed values back into those same inputs.
// New code: the form's values live in one piece of state (`fields`). Each
// input becomes "controlled" — its value comes FROM state, and onChange
// writes back TO state. editingTask (passed from App) just pre-fills that state.
export default function TaskForm({ editingTask, onSubmit, onCancelEdit }) {
  const [fields, setFields] = useState(BLANK);
  const titleRef = useRef(null);

  // Mirrors the old startEdit(): when App tells us which task is being
  // edited, load its values into the form and focus the title field.
  useEffect(() => {
    if (editingTask) {
      setFields({
        title: editingTask.title,
        subject: editingTask.subject,
        dueDate: editingTask.dueDate,
        priority: editingTask.priority,
      });
      titleRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
      titleRef.current?.focus();
    }
  }, [editingTask]);

  function handleChange(e) {
    const { id, value } = e.target;
    // map input id -> field key (taskTitle -> title, taskDue -> dueDate, ...)
    const key = { taskTitle: "title", taskSubject: "subject", taskDue: "dueDate", taskPriority: "priority" }[id];
    setFields(prev => ({ ...prev, [key]: value }));
  }

  function handleSubmit(e) {
    e.preventDefault();
    if (!fields.title.trim() || !fields.dueDate) return;
    onSubmit({ ...fields, title: fields.title.trim() });
    setFields({ ...BLANK, dueDate: todayStr() });
  }

  function handleCancel() {
    setFields({ ...BLANK, dueDate: todayStr() });
    onCancelEdit();
  }

  return (
    <section className="new-card" id="newCardSection">
      <div className="new-card-inner">
        <p className="new-card-kicker">+ pin a new task</p>
        <form className="task-form" onSubmit={handleSubmit}>
          <input
            ref={titleRef}
            type="text"
            id="taskTitle"
            placeholder="What do you need to do?"
            required
            maxLength={80}
            value={fields.title}
            onChange={handleChange}
          />

          <div className="form-row">
            <select id="taskSubject" value={fields.subject} onChange={handleChange}>
              {SUBJECTS.map(s => (
                <option key={s} value={s}>{s}</option>
              ))}
            </select>

            <input type="date" id="taskDue" required value={fields.dueDate} onChange={handleChange} />

            <select id="taskPriority" value={fields.priority} onChange={handleChange}>
              <option value="low">Low priority</option>
              <option value="medium">Medium priority</option>
              <option value="high">High priority</option>
            </select>

            <button type="submit" className="pin-btn">
              {editingTask ? "Save changes" : "Pin it"}
            </button>
            {editingTask && (
              <button type="button" className="icon-btn" onClick={handleCancel}>
                Cancel
              </button>
            )}
          </div>
        </form>
      </div>
    </section>
  );
}
