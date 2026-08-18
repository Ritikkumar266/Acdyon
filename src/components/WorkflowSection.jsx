import {
  ArrowRight,
  Brain,
  Check,
  FileText,
  Lightbulb,
  MessageSquare,
  Send,
  Sparkles,
  Wand2,
} from "lucide-react";
import { useState } from "react";
import ScrollReveal from "./ScrollReveal";
const inputs = [
    ["Ideas", Lightbulb],
    ["Notes", FileText],
    ["Tasks", Check],
    ["Messages", MessageSquare],
  ],
  steps = [
    ["01", "PLAN", "Turn a vague goal into a clear sequence."],
    ["02", "BUILD", "Keep execution focused on the next move."],
    ["03", "REVIEW", "Surface blockers before they become delays."],
    ["04", "SHIP", "Move finished work into the world."],
  ];
export default function WorkflowSection() {
  const [a, setA] = useState(0),
    [s, setS] = useState(52);
  return (
    <section className="section workflow-section" id="workflow">
      <div className="container">
        <ScrollReveal>
          <div className="workflow-heading">
            <div>
              <span className="section-kicker">THE FLOW</span>
              <h2>
                From scattered work
                <br />
                <span>to clear execution.</span>
              </h2>
            </div>
            <p>
              FlowForge brings context together, finds the signal, and gives the
              next move a place to land.
            </p>
          </div>
        </ScrollReveal>
        <ScrollReveal delay={60}>
          <div className="workflow-stage">
            <span className="scatter-label">SCATTERED INPUTS</span>
            <div className="scatter-grid">
              {inputs.map(([n, I], i) => (
                <div className={`scatter-item si-${i}`} key={n}>
                  <I size={14} />
                  <span>{n}</span>
                </div>
              ))}
            </div>
            <div className="transformer">
              <div className="transform-ring">
                <Brain size={22} />
              </div>
              <span>context</span>
              <i />
            </div>
            <span className="clear-label">CLEAR EXECUTION</span>
            <div className="steps">
              {steps.map(([n, l, d], i) => (
                <button
                  className={`flow-step ${a === i ? "active" : ""}`}
                  key={l}
                  onClick={() => setA(i)}
                >
                  <span className="step-number">{n}</span>
                  <strong>{l}</strong>
                  <small>{d}</small>
                  {i < 3 && <ArrowRight className="step-arrow" size={15} />}
                </button>
              ))}
            </div>
            <div className="workflow-detail">
              <div>
                <span>ACTIVE STAGE</span>
                <strong>{steps[a][1]}</strong>
                <p>{steps[a][2]}</p>
              </div>
              <div className="workflow-detail-meter">
                <span style={{ width: (a + 1) * 25 + "%" }} />
              </div>
              <div className="workflow-detail-status">
                <Wand2 size={13} />
                {a === 3 ? "Ready to ship" : "Next action identified"}
              </div>
            </div>
          </div>
        </ScrollReveal>
        <ScrollReveal delay={100}>
          <div className="before-after">
            <div className="ba-header">
              <div>
                <span className="section-kicker">SEE THE DIFFERENCE</span>
                <h3>Chaos in. Clarity out.</h3>
              </div>
              <span>Drag the line</span>
            </div>
            <div className="ba-viewport">
              <div className="ba-chaos">
                <span className="ba-tag">BEFORE</span>
                <div className="chaos-note n1">Slack message</div>
                <div className="chaos-note n2">Launch idea</div>
                <div className="chaos-note n3">3 open tasks</div>
                <div className="chaos-note n4">Meeting notes</div>
                <div className="chaos-note n5">API blocker</div>
              </div>
              <div
                className="ba-clarity"
                style={{ clipPath: `inset(0 0 0 ${s}%)` }}
              >
                <span className="ba-tag">AFTER</span>
                <div className="clarity-flow">
                  <span>PLAN</span>
                  <ArrowRight />
                  <span>BUILD</span>
                  <ArrowRight />
                  <span>REVIEW</span>
                  <ArrowRight />
                  <span>SHIP</span>
                </div>
                <div className="clarity-card">
                  <Check size={14} />
                  <div>
                    <strong>Homepage launch</strong>
                    <small>3 focused actions · 82% ready</small>
                  </div>
                </div>
              </div>
              <input
                className="ba-slider"
                type="range"
                min="0"
                max="100"
                value={s}
                onChange={(e) => setS(+e.target.value)}
              />
              <div className="ba-handle" style={{ left: s + "%" }}>
                <span>↔</span>
              </div>
            </div>
          </div>
        </ScrollReveal>
        <div className="workflow-footer">
          <div className="workflow-quote">
            <Sparkles size={16} />
            <span>Less context switching. More meaningful progress.</span>
          </div>
          <span className="workflow-chip">
            <Send size={12} /> Keep moving
          </span>
        </div>
      </div>
    </section>
  );
}
