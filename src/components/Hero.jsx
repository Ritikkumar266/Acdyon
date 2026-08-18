import { useState } from "react";
import {
  ArrowDown,
  ArrowRight,
  Check,
  Command,
  Search,
  Sparkles,
} from "lucide-react";
import Aurora from "./Aurora";
import ShinyText from "./ShinyText";
import Magnet from "./Magnet";
export default function Hero({ onDemo, onFocus }) {
  const [q, setQ] = useState(""),
    [plan, setPlan] = useState(false);
  const go = () =>
    document.querySelector("#product")?.scrollIntoView({ behavior: "smooth" });
  return (
    <section className="hero" id="home">
      <Aurora />
      <div className="hero-inner container">
        <div className="announcement">
          <Sparkles size={14} />
          <span>AI-native workspace for focused teams</span>
          <i />
        </div>
        <h1>
          Work should <ShinyText>flow.</ShinyText>
          <br />
          <span className="hero-muted">Not fight back.</span>
        </h1>
        <p className="hero-copy">
          FlowForge turns scattered work into a clear, focused path from idea to
          execution.
        </p>
        <div className="hero-actions">
          <Magnet>
            <button className="btn btn-primary" onClick={onDemo}>
              Try the interactive demo <ArrowRight size={17} />
            </button>
          </Magnet>
          <button className="btn btn-ghost" onClick={go}>
            See how it works <ArrowDown size={16} />
          </button>
        </div>
        <div className="hero-command">
          <div className="hero-command-top">
            <span>
              <Sparkles size={14} /> ASK FLOWFORGE
            </span>
            <kbd>
              <Command size={10} /> K
            </kbd>
          </div>
          <div className="hero-command-input">
            <Search size={15} />
            <input
              aria-label="Ask FlowForge for a plan"
              value={q}
              onChange={(e) => {
                setQ(e.target.value);
                setPlan(false);
              }}
              onKeyDown={(e) => e.key === "Enter" && q.trim() && setPlan(true)}
              placeholder="What are you trying to accomplish?"
            />
            <button onClick={() => q.trim() && setPlan(true)} aria-label="Generate plan">
              <ArrowRight size={15} />
            </button>
          </div>
          <div className="hero-suggestions">
            <button onClick={() => setQ("Ship the homepage today")}>
              Ship the homepage
            </button>
            <button onClick={() => setQ("Prepare my launch plan")}>
              Prepare a launch plan
            </button>
            <button onClick={() => setQ("Find blockers")}>Find blockers</button>
          </div>
          {plan && (
            <div className="hero-plan">
              <div className="plan-heading">
                <span>
                  <Check size={12} /> PLAN GENERATED
                </span>
                <small>Context-aware</small>
              </div>
              <p>
                Here's a focused path for <strong>“{q}”</strong>.
              </p>
              <div className="plan-mini">
                <span>01</span> Define the outcome <Check />
                <span>02</span> Break into tasks <Check />
                <span>03</span> Start the first action <Check />
              </div>
              <button className="text-action" onClick={() => onFocus(q)}>
                Start focus mode <ArrowRight size={13} />
              </button>
            </div>
          )}
        </div>
        <div className="hero-meta">
          <span>
            <i className="status-dot" /> Built for focused teams
          </span>
          <span>Plan · Build · Review · Ship</span>
        </div>
      </div>
    </section>
  );
}
