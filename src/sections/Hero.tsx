import { gsap } from "gsap";
import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import statues from "../assets/hero-statues.webp";
import LightRays from "../components/LightRays";
import { roles } from "../content";
import { useReducedMotion } from "../hooks/useReducedMotion";

const ROLE_MS = 2000;

/** The light breaks through first, then the name and the rest appear. */
function useEntrance(
  root: React.RefObject<HTMLElement>,
  reduced: boolean,
) {
  useLayoutEffect(() => {
    if (reduced) return;
    const ctx = gsap.context(() => {
      gsap
        .timeline({ defaults: { ease: "power3.out" } })
        .from("[data-hero=art]", { opacity: 0.2, duration: 2.4, ease: "power2.inOut" }, 0)
        .from("[data-hero=light]", { opacity: 0, duration: 2.6, ease: "power2.inOut" }, 0.3)
        .from("[data-hero=name]", { opacity: 0, y: 50, duration: 1.2 }, 0.1)
        .from(
          "[data-hero=blur-in]",
          { opacity: 0, y: 20, filter: "blur(10px)", duration: 1, stagger: 0.1, clearProps: "filter" },
          0.3,
        );
    }, root);
    return () => ctx.revert();
  }, [root, reduced]);
}

/** The artwork leans gently toward a mouse; the light moves a little more. */
function usePointerParallax(
  root: React.RefObject<HTMLElement>,
  reduced: boolean,
) {
  useEffect(() => {
    const section = root.current;
    if (reduced || !section) return;
    let move: ((event: PointerEvent) => void) | undefined;
    let leave: (() => void) | undefined;
    const ctx = gsap.context(() => {
      const layer = (selector: string, distance: number) => {
        const options = { duration: 1.2, ease: "power3.out" };
        const x = gsap.quickTo(selector, "x", options);
        const y = gsap.quickTo(selector, "y", options);
        return (dx: number, dy: number) => {
          x(dx * distance);
          y(dy * distance * 0.5);
        };
      };
      const stage = layer("[data-hero=stage]", -20);
      const light = layer("[data-hero=light]", -8);
      const shift = (dx: number, dy: number) => {
        stage(dx, dy);
        light(dx, dy);
      };
      move = (event) => {
        if (event.pointerType !== "mouse") return;
        const box = section.getBoundingClientRect();
        shift(
          (event.clientX - box.left) / box.width - 0.5,
          (event.clientY - box.top) / box.height - 0.5,
        );
      };
      leave = () => shift(0, 0);
      section.addEventListener("pointermove", move);
      section.addEventListener("pointerleave", leave);
    }, root);
    return () => {
      if (move) section.removeEventListener("pointermove", move);
      if (leave) section.removeEventListener("pointerleave", leave);
      ctx.revert();
    };
  }, [root, reduced]);
}

/** Cycles through the roles; stays on the first under reduced motion. */
function useRoleIndex(reduced: boolean) {
  const [index, setIndex] = useState(0);
  useEffect(() => {
    if (reduced) return;
    const timer = window.setInterval(
      () => setIndex((i) => (i + 1) % roles.length),
      ROLE_MS,
    );
    return () => window.clearInterval(timer);
  }, [reduced]);
  return index;
}

const button =
  "relative block rounded-full px-7 py-3.5 text-sm transition-colors";

function HeroLink({
  to,
  className,
  children,
}: {
  to: string;
  className: string;
  children: string;
}) {
  return (
    <Link
      to={{ pathname: "/", hash: to }}
      className="group relative inline-block rounded-full transition-transform duration-300 hover:scale-105 motion-reduce:transition-none motion-reduce:hover:scale-100"
    >
      <span
        aria-hidden="true"
        className="accent-gradient absolute -inset-[2px] rounded-full opacity-0 transition-opacity group-hover:opacity-100 group-focus-visible:opacity-100"
      />
      <span className={`${button} ${className}`}>{children}</span>
    </Link>
  );
}

export default function Hero() {
  const root = useRef<HTMLElement>(null);
  const reduced = useReducedMotion();
  const role = useRoleIndex(reduced);
  useEntrance(root, reduced);
  usePointerParallax(root, reduced);

  return (
    <section
      ref={root}
      id="home"
      className="relative flex min-h-[max(100svh,30rem)] flex-col items-center justify-end overflow-hidden bg-bg px-6 pb-6 pt-28 short:pb-3 text-center"
    >
      <div className="hero-art absolute inset-x-0 top-0 overflow-hidden">
        <div data-hero="stage" className="hero-stage">
          <img
            data-hero="art"
            src={statues}
            width={1536}
            height={864}
            alt="Three marble statues reaching up to light breaking through dark clouds; the middle one holds a red flag"
            className="h-full w-full"
          />
          {!reduced && (
            <div
              data-hero="light"
              className="absolute inset-0 mix-blend-screen">
              <LightRays />
            </div>
          )}
        </div>
        <div className="hero-fade absolute inset-x-0 bottom-0" />
      </div>

      <div className="relative flex flex-col items-center">
        <h1
          data-hero="name"
          className="font-display text-6xl italic leading-[0.9] tracking-tight text-text-primary md:text-8xl lg:text-9xl lg:short:text-8xl"
        >
          Aditya
        </h1>
        <p
          data-hero="blur-in"
          className="mt-4 text-base text-text-primary/80 md:text-lg"
        >
          <span key={role} className="inline-block animate-role-fade-in">
            {`A ${roles[role]}.`}
          </span>
        </p>
        <div
          data-hero="blur-in"
          className="mt-7 flex flex-wrap short:mt-5 justify-center gap-4"
        >
          <HeroLink
            to="#work"
            className="bg-text-primary text-bg group-hover:bg-bg group-hover:text-text-primary"
          >
            See Works
          </HeroLink>
          <HeroLink
            to="#contact"
            className="bg-bg text-text-primary ring-1 ring-inset ring-white/20 group-hover:ring-transparent"
          >
            Reach out
          </HeroLink>
        </div>
        <div
          data-hero="blur-in"
          aria-hidden="true"
          className="mt-8 flex flex-col items-center gap-2 short:mt-4"
        >
          <span className="text-xs uppercase tracking-[0.2em] text-muted">
            SCROLL
          </span>
          <span className="relative h-10 w-px short:h-5 overflow-hidden bg-stroke">
            <span className="accent-gradient absolute inset-x-0 top-0 h-1/2 animate-scroll-down" />
          </span>
        </div>
      </div>
    </section>
  );
}
