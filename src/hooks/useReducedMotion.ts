import { useEffect, useState } from "react";

const QUERY = "(prefers-reduced-motion: reduce)";

const media = () => window.matchMedia?.(QUERY);

export function useReducedMotion(): boolean {
  const [reduced, setReduced] = useState(() => media()?.matches ?? false);

  useEffect(() => {
    const query = media();
    if (!query) return;
    const update = () => setReduced(query.matches);
    update();
    query.addEventListener("change", update);
    return () => query.removeEventListener("change", update);
  }, []);

  return reduced;
}
