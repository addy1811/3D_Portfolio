import emailjs from "@emailjs/browser";
import { gsap } from "gsap";
import { useEffect, useRef, useState } from "react";
import Reveal from "../components/Reveal";
import SectionHeading from "../components/SectionHeading";
import { contactEmail, socials } from "../content";
import { useReducedMotion } from "../hooks/useReducedMotion";

const MARQUEE = "BUILDING THE FUTURE • ".repeat(10);

function Marquee({ reduced }: { reduced: boolean }) {
  const track = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (reduced) return;
    const context = gsap.context(() => {
      gsap.to(track.current, {
        xPercent: -50,
        duration: 40,
        ease: "none",
        repeat: -1,
      });
    });
    return () => context.revert();
  }, [reduced]);

  return (
    <div aria-hidden="true" className="overflow-hidden border-y border-stroke py-6">
      <div
        ref={track}
        data-testid="marquee-track"
        className="w-max whitespace-pre font-display text-5xl italic text-text-primary/80 md:text-7xl"
      >
        {MARQUEE}
      </div>
    </div>
  );
}

type Status = "idle" | "sending" | "sent" | "unavailable" | "failed";

const messages: Partial<Record<Status, string>> = {
  sent: "Thanks, your message was sent.",
  unavailable: "Sorry, this form can't send messages right now.",
  failed: "Sorry, we can't send your message right now. Please try again later.",
};

const pill =
  "rounded-full border border-stroke px-6 py-3 text-sm text-text-primary transition-colors hover:border-white/40";
const input =
  "mt-2 w-full rounded-2xl border border-stroke bg-surface px-4 py-3 text-base text-text-primary focus:border-white/40 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#89AACC]";

function ContactForm() {
  const [status, setStatus] = useState<Status>("idle");

  async function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const {
      VITE_APP_EMAILJS_SERVICE_ID: service,
      VITE_APP_EMAILJS_TEMPLATE_ID: template,
      VITE_APP_EMAILJS_PUBLIC_KEY: publicKey,
    } = import.meta.env;
    if (!service || !template || !publicKey) {
      setStatus("unavailable");
      return;
    }

    const data = new FormData(form);
    setStatus("sending");
    try {
      await emailjs.send(
        service,
        template,
        {
          from_name: data.get("name"),
          from_email: data.get("email"),
          message: data.get("message"),
          to_name: "Aditya",
          to_email: contactEmail,
        },
        { publicKey },
      );
      form.reset();
      setStatus("sent");
    } catch (error) {
      console.error(error);
      setStatus("failed");
    }
  }

  const cannotSend = status === "unavailable" || status === "failed";

  return (
    <form onSubmit={submit} className="space-y-4">
      <label className="block text-sm text-muted">
        Name
        <input name="name" required autoComplete="name" className={input} />
      </label>
      <label className="block text-sm text-muted">
        Email
        <input
          name="email"
          type="email"
          required
          autoComplete="email"
          className={input}
        />
      </label>
      <label className="block text-sm text-muted">
        Message
        <textarea name="message" required rows={5} className={input} />
      </label>
      <button
        type="submit"
        disabled={status === "sending"}
        className="accent-gradient rounded-full px-8 py-3 text-sm font-medium text-bg transition-opacity hover:opacity-90 disabled:opacity-50"
      >
        {status === "sending" ? "Sending…" : "Send message"}
      </button>
      <p role="status" className="text-sm text-text-primary">
        {messages[status]}
        {cannotSend && contactEmail && (
          <>
            {" "}
            <a href={`mailto:${contactEmail}`} className="underline">
              Email me instead
            </a>
          </>
        )}
      </p>
    </form>
  );
}

export default function Contact() {
  const reduced = useReducedMotion();
  return (
    <section id="contact" className="bg-bg pb-8 pt-12 md:pt-16">
      <Marquee reduced={reduced} />

      <div className="mx-auto max-w-[1200px] px-6 md:px-10 lg:px-16">
        <Reveal
          reduced={reduced}
          className="grid grid-cols-1 gap-10 py-12 md:grid-cols-2 md:py-16"
        >
          <div>
            <SectionHeading eyebrow="Contact">
              Say <em className="font-display">hi</em>
            </SectionHeading>
            <p className="mt-3 max-w-md text-sm text-muted md:text-base">
              Have a project in mind? Send me a message.
            </p>
            {contactEmail && (
              <a href={`mailto:${contactEmail}`} className={`mt-6 inline-block ${pill}`}>
                Email me
              </a>
            )}
          </div>
          <ContactForm />
        </Reveal>

        <footer className="flex flex-wrap items-center justify-between gap-4 border-t border-stroke pt-6">
          <ul className="flex flex-wrap gap-3">
            {socials.map(({ label, href }) => (
              <li key={label}>
                <a
                  href={href}
                  target="_blank"
                  rel="noreferrer"
                  className="text-sm text-muted transition-colors hover:text-text-primary"
                >
                  {label}
                </a>
              </li>
            ))}
          </ul>
          <p className="flex items-center gap-2 text-sm text-muted">
            <span
              aria-hidden="true"
              className="h-2 w-2 animate-pulse rounded-full bg-green-500 motion-reduce:animate-none"
            />
            Available for projects
          </p>
        </footer>
      </div>
    </section>
  );
}
