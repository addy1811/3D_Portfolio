import { fireEvent, render, screen } from "@testing-library/react";
import { StrictMode } from "react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import App from "./App";
import { stubReducedMotion } from "./test/matchMedia";

beforeEach(() => {
  window.scrollTo = vi.fn();
});
afterEach(() => vi.unstubAllGlobals());

const open = (path: string, reduced = true) => {
  stubReducedMotion(reduced);
  window.history.pushState({}, "", `/3D_Portfolio${path}`);
  return render(
    <StrictMode>
      <App />
    </StrictMode>,
  );
};

describe("App", () => {
  it("shows only the loader until it finishes", () => {
    const { container } = open("/", false);
    expect(screen.getByRole("progressbar")).toBeInTheDocument();
    expect(screen.queryByRole("navigation")).not.toBeInTheDocument();
    expect(container.querySelector("#home, a, button, input")).toBeNull();
  });

  it("shows every section at once under reduced motion", () => {
    const { container } = open("/");
    expect(screen.queryByRole("progressbar")).not.toBeInTheDocument();
    for (const id of ["home", "work", "resume", "interview", "contact"]) {
      expect(container.querySelector(`#${id}`)).not.toBeNull();
    }
  });

  it.each([
    ["/certificates", "My Certificates"],
    ["/degree", "My Degrees"],
  ])("opens %s directly, with the navbar", (path, heading) => {
    open(path);
    expect(screen.getByRole("heading", { level: 1 })).toHaveTextContent(heading);
    expect(screen.getByRole("navigation")).toBeInTheDocument();
    expect(screen.getByRole("link", { name: /return/i })).toHaveAttribute(
      "href",
      "/3D_Portfolio",
    );
  });

  it("sends unknown paths home", () => {
    const { container } = open("/nope");
    expect(container.querySelector("#home")).not.toBeNull();
  });

  it("closes the preview with Escape and returns focus", () => {
    open("/certificates");
    const thumbnail = screen.getByRole("button", { name: /certificate 1/i });
    thumbnail.focus();
    fireEvent.click(thumbnail);
    expect(screen.getByRole("dialog")).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Close preview" })).toHaveFocus();
    fireEvent.keyDown(window, { key: "Escape" });
    expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
    expect(thumbnail).toHaveFocus();
  });

  it("closes the preview on a click", () => {
    open("/degree");
    fireEvent.click(screen.getByRole("button", { name: /degree 2/i }));
    // Outside the page wrapper, so it can cover the navbar.
    expect(screen.getByRole("dialog").parentElement).toBe(document.body);
    fireEvent.click(screen.getByRole("dialog"));
    expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
  });
});
