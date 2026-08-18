import {
  ArrowRight,
  ArrowUpRight,
  Check,
  Sparkles,
  Target,
  Users,
  X,
} from "lucide-react";
import { useState } from "react";
import SpotlightCard from "./SpotlightCard";
import ScrollReveal from "./ScrollReveal";
import { features } from "../data/productData";
const icons = { sparkles: Sparkles, target: Target, users: Users };
function Demo({ i, close }) {
  const [v, setV] = useState(
      i === 0
        ? "Launch my portfolio"
        : i === 1
          ? "What should I prioritize?"
          : "How do I align the team?",
    ),
    [done, setDone] = useState(false);
  return (
    <div className="feature-demo">
      <div className="feature-demo-head">
        <span>INTERACTIVE DEMO</span>
        <button onClick={close} aria-label="Close interactive demo">
          <X size={14} />
        </button>
      </div>
      <p className="feature-demo-title">
        {i === 0
          ? "Turn an idea into a plan."
          : i === 1
            ? "Find your highest-impact next move."
            : "Keep everyone working from the same context."}
      </p>
      <div className="feature-demo-input">
        <input aria-label="Demo prompt" value={v} onChange={(e) => setV(e.target.value)} />
        <button onClick={() => setDone(true)} aria-label="Run demo prompt">
          <ArrowRight size={14} />
        </button>
      </div>
      {done && (
        <div className="feature-demo-result">
          {i === 0 ? (
            <>
              <span>01</span> Define outcome <Check />
              <span>02</span> Create tasks <Check />
              <span>03</span> Start first action <Check />
            </>
          ) : i === 1 ? (
            <>
              <strong>Next move</strong>
              <p>Finish the homepage hero — it unblocks 2 downstream tasks.</p>
              <button>
                Start task <ArrowRight size={12} />
              </button>
            </>
          ) : (
            <>
              <strong>Demo context synced</strong>
              <p>Shared workspace context is ready for the next step.</p>
            </>
          )}
        </div>
      )}
    </div>
  );
}
export default function FeatureSection() {
  const [open, setOpen] = useState(null);
  return (
    <section className="section feature-section" id="features">
      <div className="container">
        <ScrollReveal>
          <div className="section-intro">
            <span className="section-kicker">ONE FOCUSED WORKSPACE</span>
            <h2>
              Everything your work needs.
              <br />
              <span>Nothing it doesn't.</span>
            </h2>
            <p>
              Planning, prioritizing and execution—connected without adding
              another layer of complexity.
            </p>
          </div>
        </ScrollReveal>
        <div className="feature-grid">
          {features.map((f, i) => {
            const Icon = icons[f.icon];
            return (
              <ScrollReveal key={f.title} delay={i * 90}>
                <SpotlightCard
                  className={`feature-card ${open === i ? "is-open" : ""}`}
                >
                  <button
                    className="feature-open"
                    onClick={() => setOpen(open === i ? null : i)}
                  >
                    <div className="feature-top">
                      <span className="feature-number">{f.number}</span>
                      <span className="feature-arrow">
                        <ArrowUpRight size={18} />
                      </span>
                    </div>
                    <div className="feature-icon">
                      <Icon size={22} />
                    </div>
                    <h3>{f.title}</h3>
                    <p>{f.text}</p>
                    <div className="feature-visual">
                      {i === 0 ? (
                        <>
                          <span className="orbit o1" />
                          <span className="orbit o2" />
                          <span className="orbit o3" />
                          <div className="core">
                            <Sparkles size={17} />
                          </div>
                        </>
                      ) : i === 1 ? (
                        <div className="priority-bars">
                          <i />
                          <i />
                          <i />
                          <i />
                        </div>
                      ) : (
                        <div className="people">
                          <span>R</span>
                          <span>A</span>
                          <span>M</span>
                          <span>+</span>
                        </div>
                      )}
                    </div>
                    <span className="feature-try">
                      Try it <ArrowRight size={12} />
                    </span>
                  </button>
                  {open === i && <Demo i={i} close={() => setOpen(null)} />}
                </SpotlightCard>
              </ScrollReveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
