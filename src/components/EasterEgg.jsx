import { useEffect } from "react";

const particles = Array.from({ length: 16 }, (_, index) => index);
const paths = [
  "M 0 0 C 18 -90 24 -180 50 -290",
  "M 0 0 C 90 -55 190 -85 350 -130",
  "M 0 0 C 65 35 165 100 330 170",
  "M 0 0 C -80 20 -185 95 -350 155",
  "M 0 0 C -45 -85 -120 -180 -245 -290",
];

export default function EasterEgg({ active }) {
  useEffect(() => {
    document.body.classList.toggle("flow-unlocked", active);
    return () => document.body.classList.remove("flow-unlocked");
  }, [active]);

  if (!active) return null;

  return (
    <div className="easter-egg" role="status" aria-live="polite">
      <div className="flow-origin" aria-hidden="true">
        <span className="flow-ring ring-one" />
        <span className="flow-ring ring-two" />
        <span className="flow-ring ring-three" />
      </div>
      <svg
        className="flow-lines"
        viewBox="0 0 1000 700"
        preserveAspectRatio="none"
        aria-hidden="true"
      >
        <g transform="translate(500 44)">
          {paths.map((path, index) => (
            <path key={index} d={path} style={{ "--path": index }} />
          ))}
        </g>
      </svg>
      <div className="easter-particles" aria-hidden="true">
        {particles.map((particle) => (
          <i key={particle} style={{ "--particle": particle }} />
        ))}
      </div>
      <div className="flow-reveal">
        <span className="flow-reveal-star">✦</span>
        <strong>HIDDEN FLOW UNLOCKED</strong>
        <p>You found something hidden.</p>
        <small>FLOW STATE: UNLOCKED</small>
      </div>
    </div>
  );
}
