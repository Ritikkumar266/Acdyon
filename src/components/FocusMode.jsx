import { useEffect, useMemo, useRef, useState } from "react";
import {
  ArrowLeft,
  Check,
  CheckCircle2,
  Clock3,
  Pause,
  Play,
  TimerReset,
  X,
  Zap,
} from "lucide-react";

const SESSION_SECONDS = 25 * 60;
const EXTENSION_SECONDS = 5 * 60;
const progressSteps = [0, 25, 50, 75, 100];

export default function FocusMode({
  tasks,
  initialTask,
  onUpdateTask,
  onCompleteTask,
  onSessionComplete,
  onClose,
}) {
  const initialId = useMemo(() => {
    const fallback = tasks.find((task) => task.progress < 100)?.id ?? null;
    if (typeof initialTask === "number") return initialTask;
    if (typeof initialTask === "string")
      return tasks.find((task) => task.name === initialTask && task.progress < 100)?.id ?? fallback;
    return fallback;
  }, [initialTask, tasks]);
  const [selectedId, setSelectedId] = useState(initialId);
  const [seconds, setSeconds] = useState(SESSION_SECONDS);
  const [totalSeconds, setTotalSeconds] = useState(SESSION_SECONDS);
  const [running, setRunning] = useState(false);
  const [state, setState] = useState("selecting");
  const recorded = useRef(false);
  const selectedTask = tasks.find((task) => task.id === selectedId);
  const elapsed = totalSeconds - seconds;
  const timerProgress = totalSeconds ? elapsed / totalSeconds : 0;

  useEffect(() => {
    if (!running || state !== "active") return undefined;
    const timer = setInterval(() => {
      setSeconds((current) => {
        if (current <= 1) {
          clearInterval(timer);
          setRunning(false);
          setState("expired");
          return 0;
        }
        return current - 1;
      });
    }, 1000);
    return () => clearInterval(timer);
  }, [running, state]);

  useEffect(() => {
    const onKeyDown = (event) => {
      if (event.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [onClose]);

  const start = () => {
    if (!selectedTask) return;
    setState("active");
    setRunning(true);
  };
  const recordSession = () => {
    if (recorded.current) return;
    recorded.current = true;
    onSessionComplete(elapsed);
  };
  const finish = () => {
    setRunning(false);
    recordSession();
    setState("finished");
  };
  const complete = () => {
    if (!selectedTask) return;
    recordSession();
    onCompleteTask(selectedTask.id);
    onClose();
  };
  const continueTask = () => {
    setState("active");
    setRunning(true);
  };
  const changeTask = () => {
    setRunning(false);
    setSeconds(SESSION_SECONDS);
    setTotalSeconds(SESSION_SECONDS);
    setState("selecting");
  };
  const continueFiveMinutes = () => {
    setTotalSeconds(EXTENSION_SECONDS);
    setSeconds(EXTENSION_SECONDS);
    setState("active");
    setRunning(true);
  };
  const updateProgress = (progress) => {
    if (!selectedTask) return;
    onUpdateTask(selectedTask.id, {
      progress,
      status: progress === 100 ? "Done" : progress > 0 ? "In progress" : "Next",
    });
  };
  const minutesSpent = Math.max(1, Math.round(elapsed / 60));
  const timeLabel = `${String(Math.floor(seconds / 60)).padStart(2, "0")}:${String(seconds % 60).padStart(2, "0")}`;

  return (
    <div
      className="focus-overlay"
      role="dialog"
      aria-modal="true"
      aria-labelledby="focus-title"
    >
      <div className="focus-card focus-workspace">
        <button
          className="focus-close"
          onClick={onClose}
          aria-label="Exit focus mode"
        >
          <X size={17} />
        </button>
        <div className="focus-workspace-header">
          <div className="focus-orbit">
            <Zap size={18} />
          </div>
          <div>
            <span className="focus-kicker">FOCUS MODE</span>
            <p className="focus-header-note">One task. No context switching.</p>
          </div>
        </div>

        {state === "selecting" ? (
          <div className="focus-selection">
            <div className="focus-selection-heading">
              <div>
                <span className="focus-kicker">CHOOSE YOUR NEXT MOVE</span>
                <h2 id="focus-title">What deserves your attention?</h2>
              </div>
              <span className="focus-selection-count">
                {tasks.filter((task) => task.progress < 100).length} open
              </span>
            </div>
            <div
              className="focus-task-list"
              role="listbox"
              aria-label="Tasks available for focus mode"
            >
              {tasks.filter((task) => task.progress < 100).map((task) => (
                <button
                  className={`focus-task-option ${selectedId === task.id ? "selected" : ""}`}
                  key={task.id}
                  onClick={() => setSelectedId(task.id)}
                  role="option"
                  aria-selected={selectedId === task.id}
                >
                  <span className="focus-task-check">
                    {selectedId === task.id && <Check size={13} />}
                  </span>
                  <span className="focus-task-copy">
                    <strong>{task.name}</strong>
                    <small>
                      {task.project} · {task.status}
                    </small>
                  </span>
                  <span className="focus-task-meta">
                    <em className={`priority p-${task.priority.toLowerCase()}`}>
                      {task.priority}
                    </em>
                    <b>{task.progress}%</b>
                  </span>
                </button>
              ))}
            </div>
            <button
              className="btn btn-primary focus-start-button"
              disabled={!selectedTask}
              onClick={start}
            >
              <Play size={14} /> Start focus session
            </button>
          </div>
        ) : (
          <>
            <div className="focus-current-task">
              <div>
                <span className="focus-kicker">CURRENT TASK</span>
                <h2 id="focus-title">{selectedTask?.name}</h2>
                <p>
                  {selectedTask?.project} · {selectedTask?.priority} priority ·{" "}
                  {selectedTask?.progress}% complete
                </p>
              </div>
              <button
                className="focus-change-task"
                onClick={changeTask}
              >
                <ArrowLeft size={13} /> Change task
              </button>
            </div>
            <div className="focus-session-grid">
              <div className="focus-timer focus-timer-compact">
                <svg viewBox="0 0 220 220" aria-hidden="true">
                  <circle className="timer-track" cx="110" cy="110" r="96" />
                  <circle
                    className="timer-progress"
                    cx="110"
                    cy="110"
                    r="96"
                    style={{ strokeDashoffset: 603 - timerProgress * 603 }}
                  />
                </svg>
                <div>
                  <strong>{timeLabel}</strong>
                  <span>
                    {state === "expired"
                      ? "time complete"
                      : running
                        ? "in focus"
                        : "paused"}
                  </span>
                </div>
              </div>
              <div className="focus-session-controls">
                <div className="focus-progress-control">
                  <div>
                    <span>Task progress</span>
                    <strong>{selectedTask?.progress}%</strong>
                  </div>
                  <div className="focus-progress-steps">
                    {progressSteps.map((progress) => (
                      <button
                        key={progress}
                        className={
                          selectedTask?.progress === progress ? "active" : ""
                        }
                        onClick={() => updateProgress(progress)}
                        aria-label={`Set task progress to ${progress}%`}
                      >
                        {progress}
                      </button>
                    ))}
                  </div>
                </div>
                <div className="focus-actions">
                  {state === "active" && (
                    <button
                      className="btn btn-ghost"
                      onClick={() => setRunning((value) => !value)}
                    >
                      {running ? <Pause size={14} /> : <Play size={14} />}{" "}
                      {running ? "Pause" : "Resume"}
                    </button>
                  )}
                  {state === "active" && (
                    <button className="btn btn-primary" onClick={finish}>
                      <Clock3 size={14} /> Finish session
                    </button>
                  )}
                  {state === "expired" && (
                    <button className="btn btn-primary" onClick={complete}>
                      <CheckCircle2 size={14} /> Complete task
                    </button>
                  )}
                </div>
                {state === "active" && (
                  <button className="focus-complete-task" onClick={complete}>
                    <Check size={14} /> Complete task and return to workspace
                  </button>
                )}
              </div>
            </div>
            {state === "finished" && (
              <div className="focus-result">
                <span className="focus-result-icon">
                  <Check size={15} />
                </span>
                <div>
                  <strong>Focus session complete</strong>
                  <p>
                    You spent {minutesSpent} minute
                    {minutesSpent === 1 ? "" : "s"} focused on{" "}
                    {selectedTask?.name}.
                  </p>
                </div>
                <div className="focus-result-actions">
                  <button className="btn btn-ghost" onClick={continueTask}>
                    Continue task
                  </button>
                  <button className="btn btn-primary" onClick={onClose}>
                    Back to workspace
                  </button>
                </div>
              </div>
            )}
            {state === "expired" && (
              <div className="focus-result">
                <span className="focus-result-icon">
                  <TimerReset size={15} />
                </span>
                <div>
                  <strong>Time is up</strong>
                  <p>
                    Your 25-minute focus block is complete. Keep the momentum
                    going.
                  </p>
                </div>
                <div className="focus-result-actions">
                  <button
                    className="btn btn-ghost"
                    onClick={continueFiveMinutes}
                  >
                    Continue for 5 min
                  </button>
                  <button className="btn btn-primary" onClick={onClose}>
                    Back to workspace
                  </button>
                </div>
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
}
