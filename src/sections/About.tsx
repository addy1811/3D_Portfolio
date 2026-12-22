import { Link } from "react-router-dom";
import Reveal from "../components/Reveal";
import SectionHeading from "../components/SectionHeading";
import { about, skills } from "../content";
import { useReducedMotion } from "../hooks/useReducedMotion";

const pages = [
  { to: "/certificates", label: "Certificates" },
  { to: "/degree", label: "Degree" },
];

export default function About() {
  const reduced = useReducedMotion();
  return (
    <section id="resume" className="bg-bg py-12 md:py-16">
      <div className="mx-auto max-w-[1200px] px-6 md:px-10 lg:px-16">
        <Reveal reduced={reduced}>
          <SectionHeading eyebrow="Resume">
            About <em className="font-display">me</em>
          </SectionHeading>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-muted">
            {about}
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            {pages.map(({ to, label }) => (
              <Link
                key={to}
                to={to}
                className="rounded-full border border-stroke px-6 py-3 text-sm text-text-primary transition-colors hover:border-white/40"
              >
                {label} <span aria-hidden="true">→</span>
              </Link>
            ))}
          </div>
        </Reveal>

        <Reveal reduced={reduced} className="mt-10 md:mt-12">
          <ul
            aria-label="Skills"
            className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5"
          >
            {skills.map(({ name, icon, invert }) => (
              <li
                key={name}
                className="flex items-center gap-3 rounded-2xl border border-stroke bg-surface px-4 py-3 text-sm text-text-primary"
              >
                <img
                  src={icon}
                  alt=""
                  loading="lazy"
                  className={`h-7 w-7 shrink-0 object-contain ${invert ? "invert" : ""}`}
                />
                {name}
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  );
}
