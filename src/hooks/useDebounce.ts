import { useRef, useCallback } from "react";

// debounce - delays execution until user stops triggering
export function useDebounce<T extends (...args: unknown[]) => void>(fn: T, delay: number) {
  const timeout = useRef<ReturnType<typeof setTimeout>>(undefined);

  return useCallback(
    (...args: Parameters<T>) => {
      if (timeout.current) clearTimeout(timeout.current);
      timeout.current = setTimeout(() => fn(...args), delay);
    },
    [fn, delay]
  );
}
