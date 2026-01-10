import { useRef, useCallback } from "react";

// throttle fn calls - useful for scroll handlers etc
export function useThrottle<T extends (...args: unknown[]) => void>(fn: T, delay: number) {
  const lastCall = useRef(0);

  return useCallback((...args: Parameters<T>) => {
    const now = Date.now();
    if (now - lastCall.current >= delay) {
      lastCall.current = now;
      fn(...args);
    }
  }, [fn, delay]);
}
