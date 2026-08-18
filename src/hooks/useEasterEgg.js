import { useCallback, useEffect, useRef, useState } from "react";
import useKonamiCode from "./useKonamiCode";

const DISCOVERY_DELAY = 2000;
const EFFECT_DURATION = 3800;

export default function useEasterEgg() {
  const konamiActive = useKonamiCode(EFFECT_DURATION);
  const [discovered, setDiscovered] = useState(false);
  const [active, setActive] = useState(false);
  const discoveryTimer = useRef(null);
  const effectTimer = useRef(null);
  const activeRef = useRef(false);

  const clearDiscoveryTimer = useCallback(() => {
    if (discoveryTimer.current) {
      window.clearTimeout(discoveryTimer.current);
      discoveryTimer.current = null;
    }
  }, []);

  const discover = useCallback(() => {
    clearDiscoveryTimer();
    setDiscovered(true);
  }, [clearDiscoveryTimer]);

  const beginDiscovery = useCallback(() => {
    if (discovered || activeRef.current || discoveryTimer.current) return;
    discoveryTimer.current = window.setTimeout(discover, DISCOVERY_DELAY);
  }, [discover, discovered]);

  const trigger = useCallback(() => {
    if (!discovered || activeRef.current) return;
    activeRef.current = true;
    setActive(true);
    effectTimer.current = window.setTimeout(() => {
      activeRef.current = false;
      setActive(false);
    }, EFFECT_DURATION);
  }, [discovered]);

  useEffect(() => {
    return () => {
      clearDiscoveryTimer();
      if (effectTimer.current) window.clearTimeout(effectTimer.current);
    };
  }, [clearDiscoveryTimer]);

  return {
    active: active || konamiActive,
    discovered,
    logoProps: {
      className: discovered ? "brand easter-logo-ready" : "brand",
      onPointerEnter: beginDiscovery,
      onPointerLeave: clearDiscoveryTimer,
      onMouseEnter: beginDiscovery,
      onMouseLeave: clearDiscoveryTimer,
      onPointerDown: (event) => {
        if (event.pointerType === "touch") beginDiscovery();
      },
      onPointerUp: (event) => {
        if (event.pointerType === "touch") clearDiscoveryTimer();
      },
      onPointerCancel: clearDiscoveryTimer,
      onTouchStart: beginDiscovery,
      onTouchEnd: clearDiscoveryTimer,
      onFocus: beginDiscovery,
      onBlur: clearDiscoveryTimer,
      onClick: (event) => {
        if (discovered) {
          event.preventDefault();
          trigger();
        }
      },
      onKeyDown: (event) => {
        if (discovered && (event.key === "Enter" || event.key === " ")) {
          event.preventDefault();
          trigger();
        }
      },
    },
  };
}
