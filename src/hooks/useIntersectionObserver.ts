import { useEffect, useRef, useState } from "react";

export function useIntersectionObserver(opts?: IntersectionObserverInit) {
  const ref = useRef<HTMLDivElement>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    if (!ref.current) return;

    const obs = new IntersectionObserver(([e]) => setIsVisible(e.isIntersecting), opts);
    obs.observe(ref.current);

    return () => obs.disconnect();
  }, [opts]);

  return { ref, isVisible };
}
