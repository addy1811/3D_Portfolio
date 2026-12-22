import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { Link } from "react-router-dom";

interface Item {
  title: string;
  image: string;
}

/** The full image over the page. A click or Escape closes it. */
function Preview({ item, onClose }: { item: Item; onClose: () => void }) {
  const close = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const opener = document.activeElement as HTMLElement | null;
    close.current?.focus();
    const key = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
      // The close button is the only control, so focus stays on it.
      if (event.key === "Tab") event.preventDefault();
    };
    window.addEventListener("keydown", key);
    return () => {
      window.removeEventListener("keydown", key);
      opener?.focus();
    };
  }, [onClose]);

  // In <body>: the page transition's wrapper would otherwise keep this under
  // the navbar.
  return createPortal(
    <div
      role="dialog"
      aria-modal="true"
      aria-label={`${item.title} preview`}
      onClick={onClose}
      className="fixed inset-0 z-[60] flex items-center justify-center bg-bg/95 p-4"
    >
      <button
        ref={close}
        type="button"
        aria-label="Close preview"
        className="absolute right-4 top-4 h-11 w-11 rounded-full border border-stroke bg-surface text-2xl leading-none text-text-primary hover:border-white/40"
      >
        ×
      </button>
      <img
        src={item.image}
        alt={item.title}
        className="max-h-[80vh] max-w-full object-contain"
      />
    </div>,
    document.body,
  );
}

export default function Gallery({
  word,
  items,
  width,
}: {
  word: string;
  items: Item[];
  width: string;
}) {
  const [selected, setSelected] = useState<Item | null>(null);
  // Stable, so the preview's effect runs once per opening.
  const [close] = useState(() => () => setSelected(null));

  return (
    <div className="min-h-screen bg-bg px-6 pb-16 pt-24 md:px-10 md:pt-32">
      <div className={`mx-auto ${width}`}>
        <Link
          to="/"
          className="inline-block rounded-full border border-stroke px-5 py-2.5 text-sm text-text-primary transition-colors hover:border-white/40"
        >
          <span aria-hidden="true">←</span> Return
        </Link>
        <h1 className="mt-8 text-4xl text-text-primary md:text-5xl">
          My <em className="font-display">{word}</em>
        </h1>
        <ul className="mt-8 grid grid-cols-1 items-start gap-5 md:grid-cols-2 md:gap-6">
          {items.map((item) => (
            <li key={item.title}>
              <button
                type="button"
                onClick={() => setSelected(item)}
                className="block w-full rounded-3xl border border-stroke bg-surface p-3 transition-colors hover:border-white/40"
              >
                <img
                  src={item.image}
                  alt=""
                  className="h-auto w-full rounded-2xl"
                />
                <span className="mt-3 block font-display text-2xl italic text-text-primary">
                  {item.title}
                </span>
              </button>
            </li>
          ))}
        </ul>
      </div>
      {selected && <Preview item={selected} onClose={close} />}
    </div>
  );
}
