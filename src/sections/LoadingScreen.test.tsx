import { act, render, screen } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { stubReducedMotion } from "../test/matchMedia";
import LoadingScreen from "./LoadingScreen";

const advance = (ms: number) => act(() => void vi.advanceTimersByTime(ms));

describe("LoadingScreen", () => {
  beforeEach(() => vi.useFakeTimers());
  afterEach(() => {
    vi.useRealTimers();
    vi.unstubAllGlobals();
  });

  it("finishes at once under reduced motion", () => {
    stubReducedMotion(true);
    const onComplete = vi.fn();
    const { container } = render(<LoadingScreen onComplete={onComplete} />);
    expect(onComplete).toHaveBeenCalledTimes(1);
    expect(container).toBeEmptyDOMElement();
  });

  it("counts from 000 to 100, then completes after a 400ms exit delay", () => {
    const onComplete = vi.fn();
    render(<LoadingScreen onComplete={onComplete} />);
    expect(screen.getByText("Portfolio")).toBeInTheDocument();
    expect(screen.getByText("000")).toBeInTheDocument();
    advance(2750);
    expect(screen.getByText("100")).toBeInTheDocument();
    expect(onComplete).not.toHaveBeenCalled();
    advance(450);
    expect(onComplete).toHaveBeenCalledTimes(1);
  });

  it("rotates the words every 900ms and stops on the last", () => {
    render(<LoadingScreen onComplete={() => {}} />);
    expect(screen.getByText("Design")).toBeInTheDocument();
    advance(950);
    expect(screen.getByText("Create")).toBeInTheDocument();
    advance(900);
    expect(screen.getByText("Inspire")).toBeInTheDocument();
    advance(2000);
    expect(screen.getByText("Inspire")).toBeInTheDocument();
  });

  it("does not restart when the parent passes a new callback", () => {
    const first = vi.fn();
    const second = vi.fn();
    const { rerender } = render(<LoadingScreen onComplete={first} />);
    advance(2000);
    rerender(<LoadingScreen onComplete={second} />);
    advance(1200);
    expect(second).toHaveBeenCalledTimes(1);
    expect(first).not.toHaveBeenCalled();
  });
});
