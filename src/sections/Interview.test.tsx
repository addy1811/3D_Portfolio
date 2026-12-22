import { render, screen } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { stubReducedMotion } from "../test/matchMedia";
import Interview from "./Interview";

describe("Interview", () => {
  beforeEach(() => {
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
    vi.unstubAllGlobals();
  });

  it("shows the local video, loading nothing until played", () => {
    const { container } = render(<Interview />);
    expect(
      screen.getByRole("heading", { level: 2, name: "Mock Interview" }),
    ).toBeInTheDocument();
    expect(container.querySelector("section")).toHaveAttribute(
      "id",
      "interview",
    );
    const video = container.querySelector("video")!;
    expect(video).toHaveAttribute("title", "Mock Interview");
    expect(video).toHaveAttribute("preload", "none");
    expect(video).toHaveAttribute("controls");
    expect(video.getAttribute("src")).toMatch(/video1.*\.mp4$/);
    expect(video).not.toHaveAttribute("autoplay");
  });

  it("shows everything at once under reduced motion", () => {
    stubReducedMotion(true);
    const { container } = render(<Interview />);
    expect(container.querySelector("[style*='opacity']")).toBeNull();
  });
});
