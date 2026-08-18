import { useRef } from 'react';
export default function Magnet({ children, className = '' }) {
  const ref = useRef(null);
  const move = (e) => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const r = ref.current.getBoundingClientRect();
    const x = (e.clientX - (r.left + r.width / 2)) * 0.12;
    const y = (e.clientY - (r.top + r.height / 2)) * 0.12;
    ref.current.style.transform = `translate(${x}px, ${y}px)`;
  };
  const reset = () => { if (ref.current) ref.current.style.transform = ''; };
  return <span ref={ref} onMouseMove={move} onMouseLeave={reset} className={`magnet ${className}`}>{children}</span>;
}
