import { useRef } from 'react';
export default function SpotlightCard({ children, className = '' }) {
  const ref = useRef(null);
  const move = (e) => {
    const r = ref.current.getBoundingClientRect();
    ref.current.style.setProperty('--mx', `${e.clientX - r.left}px`);
    ref.current.style.setProperty('--my', `${e.clientY - r.top}px`);
  };
  return <div ref={ref} onMouseMove={move} className={`spotlight-card ${className}`}>{children}</div>;
}
