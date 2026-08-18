import { useEffect, useRef, useState } from "react";
import {
  Activity,
  ArrowRight,
  Bot,
  Check,
  ChevronRight,
  CircleDot,
  FolderKanban,
  LayoutDashboard,
  ListTodo,
  MessageSquare,
  Plus,
  Search,
  Sparkles,
  Target,
  Timer,
  Trash2,
  Zap,
} from "lucide-react";
import ScrollReveal from "./ScrollReveal";
const nav = [
  ["Overview", LayoutDashboard],
  ["Projects", FolderKanban],
  ["Tasks", ListTodo],
  ["AI Assistant", Bot],
];
export default function ProductPreview({
  tasks,
  setTasks,
  focusStats,
  onFocus,
}) {
  const [view, setView] = useState("Overview"),
    [search, setSearch] = useState(""),
    [highlight, setHighlight] = useState(false);
  useEffect(() => {
    const f = (e) => {
      if (e.detail === "tasks" || e.detail === "ai")
        setView(e.detail === "tasks" ? "Tasks" : "AI Assistant");
      if (e.detail === "next") {
        setView("Overview");
        setHighlight(true);
        setTimeout(() => setHighlight(false), 1800);
      }
    };
    addEventListener("flowforge-view", f);
    return () => removeEventListener("flowforge-view", f);
  }, []);
  const done = tasks.filter((t) => t.progress >= 100).length;
  const toggle = (id) =>
    setTasks((ts) =>
      ts.map((t) =>
        t.id === id
          ? {
              ...t,
              progress: t.progress >= 100 ? 82 : 100,
              status: t.progress >= 100 ? "In progress" : "Done",
            }
          : t,
      ),
    );
  const add = () =>
    setTasks((ts) => [
      ...ts,
      {
        id: Date.now(),
        name: "New focus task",
        project: "FlowForge",
        priority: "Medium",
        status: "Next",
        progress: 0,
      },
    ]);
  const del = (id) => setTasks((ts) => ts.filter((t) => t.id !== id));
  const filtered = tasks.filter((t) =>
    (t.name + " " + t.project).toLowerCase().includes(search.toLowerCase()),
  );
  return (
    <section className="product-section section" id="product">
      <div className="container">
        <ScrollReveal>
          <div className="section-intro center">
            <span className="section-kicker">THE PRODUCT</span>
            <h2>
              See the work.
              <br />
              <span>Feel the difference.</span>
            </h2>
            <p>Don't take our word for it. Explore the workspace yourself.</p>
          </div>
        </ScrollReveal>
        <ScrollReveal delay={80}>
          <div className="product-shell">
            <div className="window-bar">
              <div className="window-dots">
                <i />
                <i />
                <i />
              </div>
              <div className="window-title">
                <span className="mini-mark">F</span>FlowForge
                <span className="live-pill">
                  <i /> Demo
                </span>
              </div>
              <div className="window-tools">
                <div className="window-search">
                  <Search size={12} />
                  <input
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                    placeholder="Search demo tasks"
                    aria-label="Search demo tasks"
                  />
                </div>
                <MessageSquare size={15} />
                <span className="avatar">DEMO</span>
              </div>
            </div>
            <div className="dashboard">
              <aside className="dash-sidebar">
                <div className="workspace">
                  <span className="workspace-icon">F</span>
                  <div>
                    <strong>Focus workspace</strong>
                    <small>Demo workspace</small>
                  </div>
                </div>
                <span className="side-label">WORKSPACE</span>
                {nav.map(([label, Icon]) => (
                  <button
                    key={label}
                    className={`side-item ${view === label ? "active" : ""}`}
                    onClick={() => setView(label)}
                  >
                    <Icon size={16} />
                    <span>{label}</span>
                    {label === "Tasks" && (
                      <em>{tasks.filter((t) => t.progress < 100).length}</em>
                    )}
                  </button>
                ))}
                <div className="side-bottom">
                  <span className="side-label">TODAY</span>
                  <div className="focus-meter">
                    <div className="meter-top">
                      <span>Focus</span>
                      <strong>{tasks.length ? Math.round(tasks.reduce((sum, task) => sum + task.progress, 0) / tasks.length) : 0}%</strong>
                    </div>
                    <div className="meter">
                      <span style={{ width: `${tasks.length ? Math.round(tasks.reduce((sum, task) => sum + task.progress, 0) / tasks.length) : 0}%` }} />
                    </div>
                    <small>Demo workspace signal</small>
                  </div>
                  <button
                    className="side-item"
                    onClick={() => onFocus()}
                  >
                    <Timer size={16} />
                    <span>Focus mode</span>
                  </button>
                </div>
              </aside>
              <main className="dash-main">
                {view === "Overview" && (
                  <Overview
                    tasks={tasks}
                    done={done}
                    toggle={toggle}
                    add={add}
                    onFocus={onFocus}
                    highlight={highlight}
                    focusStats={focusStats}
                  />
                )}{" "}
                  {view === "Projects" && <Projects tasks={tasks} add={add} />} {" "}
                {view === "Tasks" && (
                  <Tasks tasks={filtered} toggle={toggle} del={del} add={add} setTasks={setTasks} />
                )}{" "}
                {view === "AI Assistant" && (
                  <AI tasks={tasks} onFocus={onFocus} />
                )}
              </main>
            </div>
          </div>
        </ScrollReveal>
        <div className="product-note">
          <span>
            <Activity size={14} /> Interactive prototype
          </span>
          <span>
            <Zap size={13} /> Click, type, drag and explore
          </span>
        </div>
      </div>
    </section>
  );
}
const Heading = ({ eyebrow, title, desc, action }) => (
  <div className="dash-heading">
    <div>
      <div className="eyebrow">{eyebrow}</div>
      <h3>{title}</h3>
      <p>{desc}</p>
    </div>
    {action}
  </div>
);
function Overview({
  tasks,
  done,
  toggle,
  add,
  onFocus,
  highlight,
  focusStats,
}) {
  const next = tasks.find((t) => t.progress < 100);
  return (
    <>
      <Heading
        eyebrow="Workspace overview"
        title="Good morning."
        desc="Your workspace is moving. Here is what deserves attention next."
        action={
          <button className="small-add" onClick={add}>
            <Plus size={14} /> New task
          </button>
        }
      />
      <div className="stat-grid stat-grid-wide">
        <div className="stat">
          <span>Active</span>
          <strong>{tasks.length - done}</strong>
          <small>in queue</small>
        </div>
        <div className="stat">
          <span>Completed</span>
          <strong>{done}</strong>
          <small>today</small>
        </div>
        <div className="stat">
          <span>Focus</span>
          <strong>
            {Math.round(
              tasks.reduce((a, t) => a + t.progress, 0) / tasks.length,
            )}
            %
          </strong>
          <small>workspace</small>
        </div>
        <div className="stat">
          <span>Sessions</span>
          <strong>{focusStats.sessions}</strong>
          <small>completed</small>
        </div>
        <div className="stat">
          <span>Focus time</span>
          <strong>{Math.floor(focusStats.seconds / 60)}m</strong>
          <small>total</small>
        </div>
      </div>
      <div className="dashboard-columns">
        <div className="flow-panel">
          <div className="panel-title">
            <span>Today's flow</span>
            <span className="panel-muted">{tasks.length} items</span>
          </div>
          {tasks.map((t) => (
            <TaskRow key={t.id} task={t} toggle={() => toggle(t.id)} />
          ))}
        </div>
        <div className={`next-move ${highlight ? "next-highlight" : ""}`}>
          <Target size={17} />
          <span className="card-eyebrow">YOUR NEXT MOVE</span>
          <h4>{next?.name || "Queue clear"}</h4>
          <p>
            {next
              ? "This open task is the current highest-impact move."
              : "Everything is complete. Nice work."}
          </p>
          <button onClick={() => onFocus(next?.name || "Start a new task")}>
            Start focus <ArrowRight size={13} />
          </button>
        </div>
      </div>
    </>
  );
}
function Projects({ tasks, add }) {
  const [sel, setSel] = useState(0);
  const p = [
    ["Acdyon Challenge", 82, "On track"],
    ["Backend API", 56, "In progress"],
    ["Documentation", 24, "Planning"],
  ];
  return (
    <>
      <Heading
        eyebrow="Projects"
        title="Everything in motion."
        desc="Select a project to inspect its current signal."
        action={
          <button className="small-add" onClick={add}>
            <Plus size={14} /> New
          </button>
        }
      />
      <div className="project-list">
        {p.map(([n, v, s], i) => (
          <button
            className={`project project-button ${sel === i ? "selected" : ""}`}
            key={n}
            onClick={() => setSel(i)}
          >
            <div className="project-top">
              <span>{n}</span>
              <span>{v}%</span>
            </div>
            <div className="progress">
              <span style={{ width: v + "%" }} />
            </div>
            <div className="project-bottom">
              <span>{sel === i ? "Selected" : s}</span>
              <span>
                {tasks.length} tasks <ChevronRight size={12} />
              </span>
            </div>
          </button>
        ))}
      </div>
      <div className="project-detail">
        <span>SELECTED PROJECT</span>
        <strong>{p[sel][0]}</strong>
        <p>
          Current focus is driven by progress, dependencies and the next
          actionable task.
        </p>
        <div className="detail-chips">
          <span>{p[sel][1]}% ready</span>
          <span>
            {tasks.filter((t) => t.progress < 100).length} active tasks
          </span>
          <span>1 blocker</span>
        </div>
      </div>
    </>
  );
}
function Tasks({ tasks, toggle, del, add, setTasks }) {
  const [drag, setDrag] = useState(null);
  const groupFor = (t) =>
    t.progress >= 100
      ? "Done"
      : t.status === "In progress"
        ? "In progress"
        : "Todo";
  const groups = [
    ["Todo", "Todo"],
    ["In progress", "In progress"],
    ["Done", "Done"],
  ];
  const move = (id, group) =>
    setTasks((current) =>
      current.map((task) =>
        task.id === id
          ? {
              ...task,
              status: group === "Done" ? "Done" : group === "In progress" ? "In progress" : "Next",
              progress: group === "Done" ? 100 : task.progress >= 100 ? 82 : task.progress,
            }
          : task,
      ),
    );
  return (
    <>
      <Heading
        eyebrow="Tasks"
        title="Your execution queue."
        desc="Drag cards between stages, check them off, or remove them."
        action={
          <button className="small-add" onClick={add}>
            <Plus size={14} /> Add task
          </button>
        }
      />
      <div className="drag-columns">
        {groups.map(([label]) => {
          const list = tasks.filter((t) => groupFor(t) === label);
          return (
            <div
              className="drag-column"
              key={label}
              onDragOver={(e) => e.preventDefault()}
              onDrop={() => {
                if (drag) move(drag, label);
                setDrag(null);
              }}
            >
              <div className="drag-column-head">
                <span>{label}</span>
                <em>{list.length}</em>
              </div>
              <div className="drag-column-list">
                {list.map((t) => (
                  <div
                    className="drag-task"
                    draggable
                    key={t.id}
                    onDragStart={() => setDrag(t.id)}
                  >
                    <span className="drag-handle">⋮⋮</span>
                    <button
                      className={`task-check ${t.progress >= 100 ? "done" : ""}`}
                      onClick={() => toggle(t.id)}
                    >
                      {t.progress >= 100 ? (
                        <Check size={11} />
                      ) : (
                        <CircleDot size={11} />
                      )}
                    </button>
                    <div>
                      <strong className={t.progress >= 100 ? "completed" : ""}>
                        {t.name}
                      </strong>
                      <span>
                        {t.project} · {t.priority}
                      </span>
                    </div>
                    <button className="delete-task" onClick={() => del(t.id)}>
                      <Trash2 size={12} />
                    </button>
                  </div>
                ))}
                {!list.length && (
                  <div className="empty-drop">Drop a task here</div>
                )}
              </div>
            </div>
          );
        })}
      </div>
      <p className="drop-hint">
        Drag a task into another column to update its workflow stage.
      </p>
    </>
  );
}

function AI({ tasks, onFocus }) {
  const [q, setQ] = useState(""),
    [thinking, setThinking] = useState(false),
    [reply, setReply] = useState("");
  const responseTimer = useRef(null);
  useEffect(() => () => responseTimer.current && clearTimeout(responseTimer.current), []);
  const ask = (v) => {
    v = (v || q).trim();
    if (!v || thinking) return;
    setThinking(true);
    setReply("");
    responseTimer.current = setTimeout(() => {
      setThinking(false);
      setReply(
        `I found ${tasks.filter((t) => t.progress < 100).length} open tasks. Start with “${v}” and sequence the work around the highest-impact dependency.`,
      );
    }, 600);
  };
  return (
    <>
      <Heading
        eyebrow="Context-aware AI"
        title="What should happen next?"
        desc="Ask FlowForge to turn workspace context into an executable plan."
        action={
          <span className="ai-badge">
            <Sparkles size={13} /> Context aware
          </span>
        }
      />
      <div className="ai-box">
        <div className="ai-message">
          <span className="ai-avatar">
            <Bot size={14} />
          </span>
          <div>
            <strong>FlowForge AI</strong>
            <p>Use your actual workspace context, not a blank prompt.</p>
          </div>
        </div>
        <div className="prompt-row">
          <input
            value={q}
            onChange={(e) => setQ(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && ask()}
            placeholder="e.g. ship the homepage this week"
          />
          <button onClick={() => ask()} aria-label="Send AI workspace prompt">
            {thinking ? (
              <Sparkles size={14} className="spin" />
            ) : (
              <ChevronRight size={15} />
            )}
          </button>
        </div>
        <div className="prompt-chips">
          {["Plan my day", "Find blockers", "Summarize projects"].map((x) => (
            <button key={x} onClick={() => ask(x)}>
              {x}
            </button>
          ))}
        </div>
        {reply && (
          <div className="ai-reply">
            <span>AI</span>
            <p>{reply}</p>
          </div>
        )}
        <button
          className="ai-focus-button"
          onClick={() => onFocus(q || "Focus on the next highest-impact task")}
        >
          <Timer size={13} /> Turn this into a focus session
        </button>
      </div>
    </>
  );
}
function TaskRow({ task, toggle }) {
  const d = task.progress >= 100;
  return (
    <button
      className={`task-row task-button ${d ? "task-completed" : ""}`}
      onClick={toggle}
    >
      <span className={`task-check ${d ? "done" : ""}`}>
        {d ? <Check size={11} /> : <CircleDot size={11} />}
      </span>
      <span className="task-name">
        <strong>{task.name}</strong>
        <small>{task.project}</small>
      </span>
      <span className={`priority p-${task.priority.toLowerCase()}`}>
        {task.priority}
      </span>
      <span className="task-progress-inline">{task.progress}%</span>
      <ChevronRight size={14} />
    </button>
  );
}
