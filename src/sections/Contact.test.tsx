import emailjs from "@emailjs/browser";
import { act, fireEvent, render, screen } from "@testing-library/react";
import { gsap } from "gsap";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { stubReducedMotion } from "../test/matchMedia";
import Contact from "./Contact";

const email = vi.hoisted(() => ({ value: "" }));

vi.mock("../content", async (importOriginal) => ({
  ...(await importOriginal<typeof import("../content")>()),
  get contactEmail() {
    return email.value;
  },
}));
vi.mock("@emailjs/browser", () => ({ default: { send: vi.fn() } }));

const send = vi.mocked(emailjs.send);
const KEYS = [
  "VITE_APP_EMAILJS_SERVICE_ID",
  "VITE_APP_EMAILJS_TEMPLATE_ID",
  "VITE_APP_EMAILJS_PUBLIC_KEY",
] as const;

const configure = () => KEYS.forEach((key) => vi.stubEnv(key, `id-${key}`));
const field = (label: string) =>
  screen.getByLabelText(label) as HTMLInputElement;

function fill() {
  fireEvent.change(field("Name"), { target: { value: "Ada" } });
  fireEvent.change(field("Email"), { target: { value: "ada@example.com" } });
  fireEvent.change(field("Message"), { target: { value: "Hello" } });
}

const submit = () =>
  act(async () => {
    fireEvent.click(screen.getByRole("button", { name: /send/i }));
  });

const mailLinks = () =>
  Array.from(document.querySelectorAll('a[href^="mailto:"]'));
const track = () => screen.getByTestId("marquee-track");

describe("Contact", () => {
  beforeEach(() => {
    email.value = "";
    send.mockReset();
    KEYS.forEach((key) => vi.stubEnv(key, ""));
    vi.stubGlobal(
      "IntersectionObserver",
      class {
        observe() {}
        unobserve() {}
        disconnect() {}
      },
    );
  });
  afterEach(() => {
    vi.unstubAllEnvs();
    vi.unstubAllGlobals();
  });

  it("is the #contact section with socials and availability", () => {
    render(<Contact />);
    expect(
      screen.getByRole("heading", { level: 2 }).closest("section"),
    ).toHaveAttribute("id", "contact");
    expect(screen.getByRole("link", { name: "GitHub" })).toHaveAttribute(
      "href",
      "https://github.com/addy1811",
    );
    expect(screen.getByText("Available for projects")).toBeInTheDocument();
  });

  it("says it can't send, without calling EmailJS, when unconfigured", async () => {
    render(<Contact />);
    expect(screen.queryByText(/can't send/i)).toBeNull();
    fill();
    await submit();
    expect(screen.getByRole("status")).toHaveTextContent(/can't send/i);
    expect(send).not.toHaveBeenCalled();
    expect(mailLinks()).toHaveLength(0);
    expect(field("Message").value).toBe("Hello");
  });

  it.each(KEYS)("does not send when only %s is missing", async (missing) => {
    configure();
    vi.stubEnv(missing, "");
    render(<Contact />);
    fill();
    await submit();
    expect(screen.getByRole("status")).toHaveTextContent(/can't send/i);
    expect(send).not.toHaveBeenCalled();
  });

  it("offers email when an address is set", async () => {
    email.value = "me@example.com";
    render(<Contact />);
    expect(mailLinks()).toHaveLength(1);
    fill();
    await submit();
    expect(mailLinks()).toHaveLength(2);
    for (const link of mailLinks()) {
      expect(link).toHaveAttribute("href", "mailto:me@example.com");
    }
  });

  it("renders no email link without an address", () => {
    render(<Contact />);
    expect(mailLinks()).toHaveLength(0);
  });

  it("sends the message and clears the form", async () => {
    configure();
    email.value = "me@example.com";
    send.mockResolvedValue({ status: 200, text: "OK" });
    render(<Contact />);
    fill();
    await submit();
    expect(send).toHaveBeenCalledExactlyOnceWith(
      "id-VITE_APP_EMAILJS_SERVICE_ID",
      "id-VITE_APP_EMAILJS_TEMPLATE_ID",
      {
        from_name: "Ada",
        from_email: "ada@example.com",
        message: "Hello",
        to_name: "Aditya",
        to_email: "me@example.com",
      },
      { publicKey: "id-VITE_APP_EMAILJS_PUBLIC_KEY" },
    );
    expect(screen.getByRole("status")).toHaveTextContent(/sent/i);
    expect(field("Name").value).toBe("");
    expect(field("Message").value).toBe("");
  });

  it("keeps the message when sending fails", async () => {
    configure();
    send.mockRejectedValue(new Error("nope"));
    const log = vi.spyOn(console, "error").mockImplementation(() => {});
    render(<Contact />);
    fill();
    await submit();
    expect(screen.getByRole("status")).toHaveTextContent(/can't send/i);
    expect(field("Message").value).toBe("Hello");
    expect(log).toHaveBeenCalled();
    log.mockRestore();
  });

  it("blocks a second submit while sending", async () => {
    configure();
    send.mockReturnValue(new Promise(() => {}));
    render(<Contact />);
    fill();
    await submit();
    expect(screen.getByRole("button", { name: /sending/i })).toBeDisabled();
  });

  it("requires every field", () => {
    render(<Contact />);
    for (const label of ["Name", "Email", "Message"]) {
      expect(field(label)).toBeRequired();
    }
    expect(field("Email")).toHaveAttribute("type", "email");
  });

  it("scrolls the marquee and stops it on unmount", () => {
    const { unmount } = render(<Contact />);
    const element = track();
    expect(element.textContent).toBe("BUILDING THE FUTURE • ".repeat(10));
    const [tween] = gsap.getTweensOf(element) as gsap.core.Tween[];
    expect(tween.vars).toMatchObject({
      xPercent: -50,
      duration: 40,
      ease: "none",
      repeat: -1,
    });
    unmount();
    expect(gsap.getTweensOf(element)).toHaveLength(0);
  });

  it("holds the marquee still under reduced motion", () => {
    const setReduced = stubReducedMotion(true);
    render(<Contact />);
    expect(gsap.getTweensOf(track())).toHaveLength(0);
    act(() => setReduced(false));
    expect(gsap.getTweensOf(track())).toHaveLength(1);
    act(() => setReduced(true));
    expect(gsap.getTweensOf(track())).toHaveLength(0);
    expect(track().style.transform).toBe("");
  });

  it("does not use a video in the footer", () => {
    const { container } = render(<Contact />);
    expect(container.querySelector("video, iframe")).toBeNull();
  });
});
