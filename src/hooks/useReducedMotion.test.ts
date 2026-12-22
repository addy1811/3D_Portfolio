import { act, renderHook } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import { stubReducedMotion } from "../test/matchMedia";
import { useReducedMotion } from "./useReducedMotion";

afterEach(() => vi.unstubAllGlobals());

describe("useReducedMotion", () => {
  it("reads the preference and follows changes", () => {
    const set = stubReducedMotion(true);
    const { result } = renderHook(() => useReducedMotion());
    expect(result.current).toBe(true);
    act(() => set(false));
    expect(result.current).toBe(false);
  });

  it("is false where matchMedia does not exist", () => {
    const { result } = renderHook(() => useReducedMotion());
    expect(result.current).toBe(false);
  });
});
