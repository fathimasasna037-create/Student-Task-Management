const FILTERS = [
  { key: "all", label: "All" },
  { key: "pending", label: "Pending" },
  { key: "completed", label: "Completed" },
  { key: "overdue", label: "Overdue" },
];

// Old code: one event listener on the container, then classList.toggle("active")
// by hand for every tab. New code: "active" is just `f.key === activeFilter`,
// recalculated automatically every render — no manual class juggling.
export default function FilterTabs({ activeFilter, onChange }) {
  return (
    <nav className="folder-tabs">
      {FILTERS.map(f => (
        <button
          key={f.key}
          className={"tab" + (f.key === activeFilter ? " active" : "")}
          onClick={() => onChange(f.key)}
        >
          {f.label}
        </button>
      ))}
    </nav>
  );
}
