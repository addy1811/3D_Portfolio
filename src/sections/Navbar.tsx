import { useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { navLinks } from "../content";

type SectionId = (typeof navLinks)[number]["id"];

/** The last section whose top has passed the upper part of the screen. */
function sectionInView(): SectionId {
  const present = navLinks.filter((l) => document.getElementById(l.id));
  const page = document.documentElement;
  const atBottom =
    window.scrollY > 0 &&
    window.scrollY + window.innerHeight >= page.scrollHeight - 2;
  // The last section may be too short to ever reach the line below.
  if (atBottom && present.length) return present[present.length - 1].id;

  let current: SectionId = "home";
  for (const { id } of present) {
    const { top } = document.getElementById(id)!.getBoundingClientRect();
    if (top <= window.innerHeight * 0.4) current = id;
  }
  return current;
}

/** Scrolls to the URL's #section on the home page, even if it renders late. */
function useHashScroll() {
  const { pathname, hash, key } = useLocation();

  useEffect(() => {
    if (pathname !== "/" || !hash) return;
    const scroll = () => {
      const target = document.getElementById(hash.slice(1));
      target?.scrollIntoView();
      return Boolean(target);
    };
    if (scroll()) return;
    const observer = new MutationObserver(() => {
      if (scroll()) observer.disconnect();
    });
    observer.observe(document.body, { childList: true, subtree: true });
    return () => observer.disconnect();
    // `key` changes when the same link is used again.
  }, [pathname, hash, key]);
}

export default function Navbar() {
  const { pathname } = useLocation();
  const onHome = pathname === "/";
  const [scrolled, setScrolled] = useState(false);
  const [inView, setInView] = useState<SectionId>("home");
  useHashScroll();

  useEffect(() => {
    const update = () => {
      setScrolled(window.scrollY > 100);
      if (onHome) setInView(sectionInView());
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, [onHome]);

  // Certificates and degree are reached from the Resume section.
  const active = onHome
    ? inView
    : /^\/(certificates|degree)/.test(pathname)
      ? "resume"
      : null;

  const item =
    "block whitespace-nowrap rounded-full px-3 py-1.5 text-xs transition-colors sm:px-4 sm:py-2 sm:text-sm";
  const tone = (isActive: boolean) =>
    isActive
      ? "bg-stroke/50 text-text-primary"
      : "text-muted hover:bg-stroke/50 hover:text-text-primary";

  return (
    <nav
      aria-label="Main"
      className="fixed inset-x-0 top-0 z-50 flex justify-center px-2 pt-4 md:pt-6"
    >
      <div
        data-testid="navbar-pill"
        className={`inline-flex items-center gap-1 rounded-full border border-white/10 bg-surface px-2 py-2 backdrop-blur-md transition-shadow ${
          scrolled ? "shadow-lg shadow-black/40" : ""
        }`}
      >
        <Link
          to={{ pathname: "/", hash: "#home" }}
          aria-label="Back to top"
          className="accent-gradient h-9 w-9 shrink-0 rounded-full p-[1.5px] transition-transform hover:scale-110 hover:bg-[linear-gradient(270deg,#89AACC_0%,#4E85BF_100%)] motion-reduce:transition-none"
        >
          <span className="flex h-full w-full items-center justify-center rounded-full bg-bg font-display text-base italic text-text-primary">
            A
          </span>
        </Link>
        <span aria-hidden="true" className="mx-1 hidden h-5 w-px bg-stroke sm:block" />
        {navLinks.map(({ id, label }) => {
          const isActive = active === id;
          const shared = {
            to: { pathname: "/", hash: `#${id}` },
            "aria-current": isActive ? ("location" as const) : undefined,
          };

          if (id !== "contact") {
            return (
              <Link key={id} {...shared} className={`${item} ${tone(isActive)}`}>
                {label}
              </Link>
            );
          }
          return (
            <Link key={id} {...shared} className="group relative rounded-full">
              <span
                aria-hidden="true"
                className="accent-gradient absolute -inset-[2px] rounded-full opacity-0 transition-opacity group-hover:opacity-100 group-focus-visible:opacity-100"
              />
              <span className="relative block rounded-full bg-surface">
                <span
                  className={`${item} ${isActive ? "bg-stroke/50 text-text-primary" : "text-muted group-hover:text-text-primary"}`}
                >
                  {label} <span aria-hidden="true">↗</span>
                </span>
              </span>
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
