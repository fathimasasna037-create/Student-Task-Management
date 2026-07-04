import { useState, useEffect, useRef } from "react";

const STORAGE_KEY = "studyboard.tasks.v1";

function isStorageAvailable() {
  try {
    const testKey = "__sb_test__";
    localStorage.setItem(testKey, "1");
    localStorage.removeItem(testKey);
    return true;
  } catch (e) {
    return false;
  }
}

function loadInitialTasks() {
  if (!isStorageAvailable()) return [];
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch (e) {
    return [];
  }
}

// This hook replaces the old `tasks` global + loadTasks()/saveTasks() pair.
// - useState holds the tasks in memory (this IS the "memoryStore" fallback now)
// - useEffect writes to localStorage any time `tasks` changes, mirroring the
//   old saveTasks() call that used to happen after every mutation.
export function useTasks() {
  const [tasks, setTasks] = useState(loadInitialTasks);
  const storageAvailable = useRef(isStorageAvailable()).current;

  useEffect(() => {
    if (!storageAvailable) return;
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
    } catch (e) {
      /* silently fall back to memory-only for this session */
    }
  }, [tasks, storageAvailable]);

  function addTask(task) {
    setTasks(prev => [...prev, task]);
  }

  function updateTask(id, updates) {
    setTasks(prev => prev.map(t => (t.id === id ? { ...t, ...updates } : t)));
  }

  function toggleComplete(id) {
    setTasks(prev => prev.map(t => (t.id === id ? { ...t, completed: !t.completed } : t)));
  }

  function deleteTask(id) {
    setTasks(prev => prev.filter(t => t.id !== id));
  }

  return { tasks, addTask, updateTask, toggleComplete, deleteTask };
}
