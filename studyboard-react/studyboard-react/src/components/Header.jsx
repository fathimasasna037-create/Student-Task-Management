import { todayStr } from "../utils.js";

// Old code: updateStats() manually set .textContent on 3 elements.
// New code: stats are *derived* from tasks on every render — no manual sync needed.
export default function Header({ tasks }) {
  const today = todayStr();
  const pending = tasks.filter(t => !t.completed).length;
  const done = tasks.filter(t => t.completed).length;
  const overdue = tasks.filter(t => !t.completed && t.dueDate < today).length;

  return (
    <header className="board-header">
      <div className="header-left">
        <h1 className="board-title">Study<span>Board</span></h1>
        <p className="board-subtitle">your assignments, pinned down.</p>
      </div>
      <div className="header-right">
        <Stat num={pending} label="pending" />
        <Stat num={done} label="completed" />
        <Stat num={overdue} label="overdue" />
      </div>
    </header>
  );
}

function Stat({ num, label }) {
  return (
    <div className="stat">
      <span className="stat-num">{num}</span>
      <span className="stat-label">{label}</span>
    </div>
  );
}
