import { useEffect, useState } from "react";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import ProductPreview from "./components/ProductPreview";
import FeatureSection from "./components/FeatureSection";
import WorkflowSection from "./components/WorkflowSection";
import Principles from "./components/Principles";
import CTA from "./components/CTA";
import Footer from "./components/Footer";
import CommandPalette from "./components/CommandPalette";
import FocusMode from "./components/FocusMode";
import EasterEgg from "./components/EasterEgg";
import { initialTasks } from "./data/tasks";
import useEasterEgg from "./hooks/useEasterEgg";
export default function App() {
  const [focus, setFocus] = useState(false),
    [focusTask, setFocusTask] = useState(null),
    [tasks, setTasks] = useState(initialTasks),
    [focusStats, setFocusStats] = useState({ sessions: 0, seconds: 0 }),
    [toast, setToast] = useState(""),
    [theme, setTheme] = useState("dark");
  const easterEgg = useEasterEgg();
  useEffect(() => {
    document.documentElement.dataset.theme = theme;
  }, [theme]);
  const openFocus = (t) => {
    setFocusTask(t || null);
    setFocus(true);
  };
  const updateTask = (id, changes) =>
    setTasks((current) =>
      current.map((item) => (item.id === id ? { ...item, ...changes } : item)),
    );
  const completeTask = (id) => {
    updateTask(id, { progress: 100, status: "Done" });
    setToast("Task completed - nice work.");
    setTimeout(() => setToast(""), 2600);
  };
  const recordFocusSession = (seconds) =>
    setFocusStats((current) => ({
      sessions: current.sessions + 1,
      seconds: current.seconds + seconds,
    }));
  const action = (id) => {
    if (id === "focus") openFocus();
    if (id === "workflow")
      document
        .querySelector("#workflow")
        ?.scrollIntoView({ behavior: "smooth" });
    if (id === "tasks" || id === "ai" || id === "next") {
      document
        .querySelector("#product")
        ?.scrollIntoView({ behavior: "smooth" });
      setTimeout(
        () => dispatchEvent(new CustomEvent("flowforge-view", { detail: id })),
        500,
      );
    }
  };
  return (
    <>
      <Navbar theme={theme} setTheme={setTheme} easterEgg={easterEgg} />
      <CommandPalette onAction={action} />
      <EasterEgg active={easterEgg.active} />
      <main>
        <Hero
          onDemo={() =>
            document
              .querySelector("#product")
              ?.scrollIntoView({ behavior: "smooth" })
          }
          onFocus={openFocus}
        />
        <ProductPreview
          tasks={tasks}
          setTasks={setTasks}
          focusStats={focusStats}
          onFocus={openFocus}
        />
        <FeatureSection />
        <WorkflowSection />
        <Principles />
        <CTA onFocus={openFocus} />
      </main>
      <Footer />
      {focus && (
        <FocusMode
          tasks={tasks}
          initialTask={focusTask}
          onUpdateTask={updateTask}
          onCompleteTask={completeTask}
          onSessionComplete={recordFocusSession}
          onClose={() => setFocus(false)}
        />
      )}
      {toast && (
        <div className="product-toast success-toast" role="status">
          {toast}
        </div>
      )}
    </>
  );
}
