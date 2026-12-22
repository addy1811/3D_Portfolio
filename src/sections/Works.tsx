import { motion } from "framer-motion";
import { projects, type Project } from "../content";
import { useReducedMotion } from "../hooks/useReducedMotion";

const ALL_WORK = "https://github.com/addy1811?tab=repositories";

/* Column span and screenshot framing, in the order of `projects`. The
   screenshots are about 2:1. The narrow card keeps the left edge, where its
   headline is; the full-width card shows the whole frame. */
const layouts = [
  { span: "md:col-span-7", frame: "aspect-[2/1] md:aspect-auto md:h-60 lg:h-80", position: "object-center" },
  { span: "md:col-span-5", frame: "aspect-[2/1] md:aspect-auto md:h-60 lg:h-80", position: "object-left" },
  { span: "md:col-span-12", frame: "aspect-[1893/854]", position: "object-left" },
];

function Reveal({
  reduced,
  className,
  children,
}: {
  reduced: boolean;
  className?: string;
  children: React.ReactNode;
}) {
  // A plain element, so no hidden starting style can be left behind.
  if (reduced) return <div className={className}>{children}</div>;
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 1, ease: [0.25, 0.1, 0.25, 1] }}
    >
      {children}
    </motion.div>
  );
}

const textLink =
  "rounded-full border border-stroke px-4 py-2 text-xs text-text-primary transition-colors hover:border-white/40";

function ProjectCard({
  project,
  frame,
  position,
}: {
  project: Project;
  frame: string;
  position: string;
}) {
  const { name, description, tags, image, github, live } = project;
  return (
    <article className="flex h-full flex-col overflow-hidden rounded-3xl border border-stroke bg-surface">
      <div className={`group relative overflow-hidden ${frame}`}>
        <img
          src={image}
          alt={`${name} screenshot`}
          loading="lazy"
          className={`absolute inset-0 h-full w-full object-cover ${position} transition-transform duration-700 group-hover:scale-105 motion-reduce:transition-none motion-reduce:group-hover:scale-100`}
        />
        <span className="absolute inset-0 bg-[radial-gradient(circle,#000_1px,transparent_1px)] bg-[length:4px_4px] opacity-20 mix-blend-multiply" />
        {/* Repeats the text links below, which are the accessible ones. */}
        <a
          href={live ?? github}
          target="_blank"
          rel="noreferrer"
          tabIndex={-1}
          aria-hidden="true"
          className="absolute inset-0 flex items-center justify-center bg-bg/70 opacity-0 backdrop-blur-lg transition-opacity duration-300 group-hover:opacity-100 motion-reduce:transition-none"
        >
          <span className="accent-gradient animate-gradient-shift rounded-full bg-[length:200%_200%] p-[2px]">
            <span className="block rounded-full bg-white px-5 py-2.5 text-sm text-bg">
              View — <em className="font-display text-base">{name}</em>
            </span>
          </span>
        </a>
      </div>
      <div className="flex flex-1 flex-col border-t border-stroke p-5 md:p-6">
        <h3 className="font-display text-3xl italic text-text-primary">{name}</h3>
        <p className="mt-2 max-w-2xl text-sm leading-relaxed text-muted">
          {description}
        </p>
        <ul className="mt-4 flex flex-wrap gap-2">
          {tags.map((tag) => (
            <li
              key={tag}
              className="rounded-full bg-stroke px-3 py-1 text-xs text-text-primary/80"
            >
              {tag}
            </li>
          ))}
        </ul>
        <div className="mt-auto flex flex-wrap gap-3 pt-5">
          <a
            href={github}
            target="_blank"
            rel="noreferrer"
            aria-label={`${name} on GitHub`}
            className={textLink}
          >
            GitHub ↗
          </a>
          {live && (
            <a
              href={live}
              target="_blank"
              rel="noreferrer"
              aria-label={`${name} live site`}
              className={textLink}
            >
              Live site ↗
            </a>
          )}
        </div>
      </div>
    </article>
  );
}

export default function Works() {
  const reduced = useReducedMotion();
  return (
    <section id="work" className="bg-bg py-12 md:py-16">
      <div className="mx-auto max-w-[1200px] px-6 md:px-10 lg:px-16">
        <Reveal
          reduced={reduced}
          className="mb-8 flex items-end justify-between gap-8 md:mb-12"
        >
          <div>
            <div className="flex items-center gap-3">
              <span aria-hidden="true" className="h-px w-8 bg-stroke" />
              <p className="text-xs uppercase tracking-[0.3em] text-muted">
                Selected Work
              </p>
            </div>
            <h2 className="mt-4 text-4xl text-text-primary md:text-5xl">
              Featured <em className="font-display">projects</em>
            </h2>
            <p className="mt-3 max-w-md text-sm text-muted md:text-base">
              A selection of projects I've worked on, from concept to launch.
            </p>
          </div>
          <a
            href={ALL_WORK}
            target="_blank"
            rel="noreferrer"
            className="hidden shrink-0 items-center gap-2 rounded-full border border-stroke px-6 py-3 text-sm text-text-primary transition-colors hover:border-white/40 md:inline-flex"
          >
            View all work <span aria-hidden="true">→</span>
          </a>
        </Reveal>

        <div className="grid grid-cols-1 gap-5 md:grid-cols-12 md:gap-6">
          {projects.map((project, i) => (
            <Reveal key={project.name} reduced={reduced} className={layouts[i].span}>
              <ProjectCard project={project} {...layouts[i]} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
