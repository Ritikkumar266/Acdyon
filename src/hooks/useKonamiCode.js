import { useEffect, useRef, useState } from "react";

const sequence = [
  "ArrowUp",
  "ArrowUp",
  "ArrowDown",
  "ArrowDown",
  "ArrowLeft",
  "ArrowRight",
  "ArrowLeft",
  "ArrowRight",
  "b",
  "a",
];

export default function useKonamiCode(duration = 2800) {
  const [active, setActive] = useState(false);
  const activeRef = useRef(false);
  const timeoutRef = useRef(null);
  const keysRef = useRef([]);

  useEffect(() => {
    const onKeyDown = (event) => {
      const target = event.target;
      if (
        activeRef.current ||
        ["INPUT", "TEXTAREA", "SELECT"].includes(target?.tagName) ||
        target?.isContentEditable
      ) {
        return;
      }

      keysRef.current = [...keysRef.current, event.key].slice(-sequence.length);
      const matches = keysRef.current.every(
        (key, index) => key.toLowerCase() === sequence[index].toLowerCase(),
      );
      if (keysRef.current.length !== sequence.length || !matches) return;

      keysRef.current = [];
      activeRef.current = true;
      setActive(true);
      timeoutRef.current = window.setTimeout(() => {
        activeRef.current = false;
        setActive(false);
      }, duration);
    };

    window.addEventListener("keydown", onKeyDown);
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      if (timeoutRef.current) window.clearTimeout(timeoutRef.current);
    };
  }, [duration]);

  return active;
}
