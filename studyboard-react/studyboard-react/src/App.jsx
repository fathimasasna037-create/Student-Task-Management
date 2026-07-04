import { useState } from "react";
import { useTasks } from "./hooks/useTasks.js";
import { uid } from "./utils.js";
import Header from "./components/Header.jsx";
import TaskForm from "./components/TaskForm.jsx";
import FilterTabs from "./components/FilterTabs.jsx";
import CorkBoard from "./components/CorkBoard.jsx";

// Old code: `tasks`, `currentFilter`, and `editingIdInput.value` were all
// loose global variables, mutated directly by whichever function ran.
// New code: App holds all three as state, and passes them + setter functions
// down as props. Each child only knows what it needs — this is "lifting state up".
export default function App() {
  const { tasks, addTask, updateTask, toggleComplete, deleteTask } = useTasks();
  const [filter, setFilter] = useState("all");
  const [editingId, setEditingId] = useState(null);

  const editingTask = tasks.find(t => t.id === editingId) || null;

  function handleSubmit(fields) {
    if (editingId) {
      updateTask(editingId, fields);
      setEditingId(null);
    } else {
      addTask({
        id: uid(),
        ...fields,
        completed: false,
        createdAt: Date.now(),
      });
    }
  }

  return (
    <div className="board">
      <Header tasks={tasks} />

      <TaskForm
        editingTask={editingTask}
        onSubmit={handleSubmit}
        onCancelEdit={() => setEditingId(null)}
      />

      <FilterTabs activeFilter={filter} onChange={setFilter} />

      <CorkBoard
        tasks={tasks}
        filter={filter}
        onToggle={toggleComplete}
        onEdit={setEditingId}
        onDelete={(id) => {
          deleteTask(id);
          if (editingId === id) setEditingId(null);
        }}
      />
    </div>
  );
}
