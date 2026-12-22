import { useEffect, useRef } from "react";

/** Where the sun sits in the artwork, as a fraction of its width and height. */
const SUN = { x: 0.485, y: 0.02 };
const MOTES = 90;
/** Half-angle of the cone of light, in radians. */
const SPREAD = 0.62;

interface Mote {
  angle: number;
  /** Distance fallen: 0 at the sun, 1 at the end of the light. */
  fall: number;
  speed: number;
  size: number;
  phase: number;
}

const newMote = (fall: number): Mote => ({
  angle: (Math.random() - 0.5) * 2 * SPREAD,
  fall,
  speed: 0.018 + Math.random() * 0.03,
  size: 0.5 + Math.random() * 1.3,
  phase: Math.random() * Math.PI * 2,
});

/** Gold dust drifting down from the sun, only while the canvas is on screen. */
function runDust(canvas: HTMLCanvasElement): (() => void) | undefined {
  const ctx = canvas.getContext("2d");
  if (!ctx) return;

  const motes = Array.from({ length: MOTES }, () => newMote(Math.random()));
  let width = 0;
  let height = 0;
  let frame = 0;
  let last = 0;

  const resize = () => {
    const ratio = Math.min(window.devicePixelRatio || 1, 2);
    width = canvas.clientWidth;
    height = canvas.clientHeight;
    canvas.width = Math.round(width * ratio);
    canvas.height = Math.round(height * ratio);
    ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
  };

  const draw = (now: number) => {
    // Capped so motes do not jump after the tab has been in the background.
    const dt = Math.min((now - last) / 1000, 0.05);
    last = now;
    ctx.clearRect(0, 0, width, height);
    ctx.fillStyle = "#ffe9bd";
    for (const mote of motes) {
      mote.fall += mote.speed * dt;
      if (mote.fall >= 1) Object.assign(mote, newMote(0));
      const sway = Math.sin(now / 2400 + mote.phase) * 0.012;
      const reach = mote.fall * height;
      const twinkle = 0.65 + 0.35 * Math.sin(now / 700 + mote.phase);
      ctx.globalAlpha = Math.sin(mote.fall * Math.PI) * twinkle * 0.8;
      ctx.beginPath();
      ctx.arc(
        SUN.x * width + Math.sin(mote.angle + sway) * reach,
        SUN.y * height + Math.cos(mote.angle + sway) * reach,
        mote.size,
        0,
        Math.PI * 2,
      );
      ctx.fill();
    }
    frame = requestAnimationFrame(draw);
  };

  const stop = () => cancelAnimationFrame(frame);
  const sizes = new ResizeObserver(resize);
  sizes.observe(canvas);
  const visibility = new IntersectionObserver((entries) => {
    stop();
    if (!entries[entries.length - 1].isIntersecting) return;
    last = performance.now();
    frame = requestAnimationFrame(draw);
  });
  visibility.observe(canvas);

  return () => {
    stop();
    sizes.disconnect();
    visibility.disconnect();
  };
}

/**
 * Light falling from the artwork's sun. Fills its parent, which must be the
 * same box as the artwork so the rays meet the painted sun at every size, and
 * which should blend with it (mix-blend-screen).
 */
export default function LightRays() {
  const canvas = useRef<HTMLCanvasElement>(null);

  useEffect(() => (canvas.current ? runDust(canvas.current) : undefined), []);

  return (
    <div
      data-testid="light-rays"
      aria-hidden="true"
      className="pointer-events-none absolute inset-0"
    >
      <div className="light-rays light-rays-wide" />
      <div className="light-rays light-rays-fine" />
      <div className="light-glow" />
      <canvas ref={canvas} className="absolute inset-0 h-full w-full" />
    </div>
  );
}
