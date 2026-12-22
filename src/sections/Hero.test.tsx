import { act, render, screen } from "@testing-library/react";
import { StrictMode } from "react";
import { MemoryRouter } from "react-router-dom";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { roles } from "../content";
import { stubReducedMotion } from "../test/matchMedia";
import Hero from "./Hero";

const renderHero = () =>
  render(
    <StrictMode>
      <MemoryRouter>
        <Hero />
      </MemoryRouter>
    </StrictMode>,
  );
const advance = (ms: number) => act(() => void vi.advanceTimersByTime(ms));
const heading = () => screen.getByRole("heading", { level: 1 });

describe("Hero", () => {
  // jsdom has no canvas; the dust must cope with a missing context.
  beforeEach(() => {
    vi.spyOn(HTMLCanvasElement.prototype, "getContext").mockReturnValue(null);
  });
  afterEach(() => {
    vi.useRealTimers();
    vi.unstubAllGlobals();
    vi.restoreAllMocks();
  });

  it("renders the name inside the #home section", () => {
    renderHero();
    expect(heading()).toHaveTextContent("Aditya");
    expect(heading().closest("section")).toHaveAttribute("id", "home");
  });

  it("links to the work and contact sections", () => {
    renderHero();
    expect(screen.getByRole("link", { name: "See Works" })).toHaveAttribute(
      "href",
      "/#work",
    );
    expect(screen.getByRole("link", { name: "Reach out" })).toHaveAttribute(
      "href",
      "/#contact",
    );
  });

  it("describes the artwork", () => {
    renderHero();
    expect(screen.getByRole("img", { name: /statues/i })).toBeInTheDocument();
  });

  it("changes the role every 2 seconds and wraps around", () => {
    vi.useFakeTimers();
    renderHero();
    for (const role of [...roles, roles[0]]) {
      expect(screen.getByText(`A ${role}.`)).toHaveClass(
        "animate-role-fade-in",
      );
      advance(2000);
    }
  });

  it("shows everything at once, without effects, under reduced motion", () => {
    vi.useFakeTimers();
    stubReducedMotion(true);
    renderHero();
    expect(screen.queryByTestId("light-rays")).not.toBeInTheDocument();
    expect(heading()).not.toHaveAttribute("style");
    advance(5000);
    expect(screen.getByText(`A ${roles[0]}.`)).toBeInTheDocument();
  });

  it("drops the effects and reveals content if reduced motion is turned on", () => {
    const setReduced = stubReducedMotion(false);
    renderHero();
    expect(screen.getByTestId("light-rays")).toBeInTheDocument();
    expect(heading().style.opacity).toBe("0");
    act(() => setReduced(true));
    expect(screen.queryByTestId("light-rays")).not.toBeInTheDocument();
    expect(heading().style.opacity).toBe("");
  });
});
