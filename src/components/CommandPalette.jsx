import { useEffect, useRef, useState } from "react";
import {
  Brain,
  Command,
  ListTodo,
  Sparkles,
  Timer,
  Workflow,
} from "lucide-react";
const actions = [
  ["ai", "Ask FlowForge AI", "Turn a goal into a plan", Sparkles],
  ["tasks", "View today's tasks", "Open your execution queue", ListTodo],
  ["focus", "Start Focus Mode", "Run a 25 minute focus session", Timer],
  [
    "workflow",
    "Open workflow",
    "Explore Plan → Build → Review → Ship",
    Workflow,
  ],
  ["next", "Show my next move", "Find the highest-impact action", Brain],
];
export default function CommandPalette({ onAction }) {
  const [open, setOpen] = useState(false),
    [q, setQ] = useState(""),
    [selected, setSelected] = useState(0);
  const inputRef = useRef(null);
  const list = actions.filter((a) =>
    (a[1] + " " + a[2]).toLowerCase().includes(q.toLowerCase()),
  );
  useEffect(() => {
    const f = (e) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setOpen((v) => !v);
      }
      if (e.key === "Escape") setOpen(false);
    };
    addEventListener("keydown", f);
    return () => removeEventListener("keydown", f);
  }, []);
  useEffect(() => {
    if (open) {
      setSelected(0);
      const timer = setTimeout(() => inputRef.current?.focus(), 20);
      return () => clearTimeout(timer);
    }
  }, [open]);
  useEffect(() => setSelected(0), [q]);
  const choose = (id) => {
    onAction(id);
    setOpen(false);
    setQ("");
  };
  const handleKeyDown = (event) => {
    if (event.key === "ArrowDown") {
      event.preventDefault();
      setSelected((value) => Math.min(value + 1, list.length - 1));
    }
    if (event.key === "ArrowUp") {
      event.preventDefault();
      setSelected((value) => Math.max(value - 1, 0));
    }
    if (event.key === "Enter" && list[selected]) {
      event.preventDefault();
      choose(list[selected][0]);
    }
  };
  return (
    <>
      <button className="command-trigger" onClick={() => setOpen(true)} aria-label="Open command palette">
        <Command size={13} />
        <span>Command</span>
        <kbd>⌘K</kbd>
      </button>
      {open && (
        <div
          className="command-overlay"
          role="presentation"
          onMouseDown={(e) => e.target === e.currentTarget && setOpen(false)}
        >
          <div className="command-dialog" role="dialog" aria-modal="true" aria-labelledby="command-title">
            <div className="command-search">
              <Command size={16} />
              <span id="command-title" className="sr-only">Command palette</span>
              <input
                ref={inputRef}
                className="command-input"
                value={q}
                onChange={(e) => setQ(e.target.value)}
                placeholder="What do you want to do?"
                aria-label="Search commands"
                onKeyDown={handleKeyDown}
              />
              <kbd>ESC</kbd>
            </div>
            <div className="command-list">
              {list.map(([id, label, hint, Icon], i) => (
                <button
                  key={id}
                  onClick={() => choose(id)}
                  className={`command-item ${selected === i ? "selected" : ""}`}
                >
                  <span className="command-icon">
                    <Icon size={15} />
                  </span>
                  <span>
                    <strong>{label}</strong>
                    <small>{hint}</small>
                  </span>
                  <em>{i + 1}</em>
                </button>
              ))}
              {!list.length && (
                <div className="command-empty">No actions match.</div>
              )}
            </div>
            <div className="command-footer">
              ↑↓ navigate · Enter select · Esc close
            </div>
          </div>
        </div>
      )}
    </>
  );
}
