import { useEffect, useRef, useState } from "react";
import { useReducedMotion } from "../hooks/useReducedMotion";

const COUNT_MS = 2700;
const WORD_MS = 900;
const EXIT_MS = 400;
const WORDS = ["Design", "Create", "Inspire"];

export default function LoadingScreen({
  onComplete,
}: {
  onComplete: () => void;
}) {
  const reduced = useReducedMotion();
  const [elapsed, setElapsed] = useState(0);
  // Held in a ref so a new callback from the parent does not restart the count.
  const complete = useRef(onComplete);
  complete.current = onComplete;

  useEffect(() => {
    if (reduced) {
      complete.current();
      return;
    }
    let frame = 0;
    let exit: number | undefined;
    let start: number | undefined;
    const tick = (now: number) => {
      start ??= now;
      const next = Math.min(now - start, COUNT_MS);
      setElapsed(next);
      if (next < COUNT_MS) frame = requestAnimationFrame(tick);
      else exit = window.setTimeout(() => complete.current(), EXIT_MS);
    };
    frame = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(frame);
      window.clearTimeout(exit);
    };
  }, [reduced]);

  if (reduced) return null;

  const progress = elapsed / COUNT_MS;
  const percent = Math.floor(progress * 100);
  const word =
    WORDS[Math.min(Math.floor(elapsed / WORD_MS), WORDS.length - 1)];

  return (
    <div className="fixed inset-0 z-[9999] bg-bg">
      <span className="absolute left-6 top-6 text-xs uppercase tracking-[0.3em] text-muted md:left-10 md:top-10">
        Portfolio
      </span>
      <div className="flex h-full items-center justify-center">
        <span
          key={word}
          className="animate-role-fade-in font-display text-4xl italic text-text-primary/80 md:text-6xl lg:text-7xl"
        >
          {word}
        </span>
      </div>
      <span className="absolute bottom-8 right-6 font-display text-6xl tabular-nums text-text-primary md:right-10 md:text-8xl lg:text-9xl">
        {String(percent).padStart(3, "0")}
      </span>
      <div
        role="progressbar"
        aria-label="Loading"
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={percent}
        className="absolute inset-x-0 bottom-0 h-[3px] bg-stroke/50"
      >
        <div
          className="accent-gradient h-full origin-left shadow-[0_0_8px_rgba(137,170,204,0.35)]"
          style={{ transform: `scaleX(${progress})` }}
        />
      </div>
    </div>
  );
}
