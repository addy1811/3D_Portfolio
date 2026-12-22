import { act, fireEvent, render, screen } from "@testing-library/react";
import { MemoryRouter, Route, Routes, useLocation } from "react-router-dom";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import Navbar from "./Navbar";

const scrolled: string[] = [];

beforeEach(() => {
  scrolled.length = 0;
  Element.prototype.scrollIntoView = function () {
    scrolled.push(this.id);
  };
});
afterEach(() => {
  delete (Element.prototype as Partial<Element>).scrollIntoView;
  window.scrollY = 0;
});

function Where() {
  const { pathname, hash } = useLocation();
  return <output>{pathname + hash}</output>;
}

const setup = (path: string, home = <div id="work" />) =>
  render(
    <MemoryRouter initialEntries={[path]}>
      <Navbar />
      <Routes>
        <Route path="/" element={home} />
        <Route path="*" element={<p>Other page</p>} />
      </Routes>
      <Where />
    </MemoryRouter>,
  );

const link = (name: string) => screen.getByRole("link", { name });

describe("Navbar", () => {
  it("goes home from /certificates and scrolls to the section", () => {
    setup("/certificates");
    fireEvent.click(link("Work"));
    expect(screen.getByRole("status")).toHaveTextContent("/#work");
    expect(scrolled).toEqual(["work"]);
  });

  it("scrolls again when the same link is used twice", () => {
    setup("/");
    fireEvent.click(link("Work"));
    fireEvent.click(link("Work"));
    expect(scrolled).toEqual(["work", "work"]);
  });

  it("waits for a target that renders late", async () => {
    const { container } = setup("/#work", <div />);
    expect(scrolled).toEqual([]);
    const late = document.createElement("div");
    late.id = "work";
    await act(async () => void container.appendChild(late));
    expect(scrolled).toEqual(["work"]);
  });

  it("offers the logo and the four links", () => {
    setup("/");
    for (const name of ["Home", "Work", "Resume", "Say hi"]) {
      expect(link(name)).toHaveAttribute(
        "href",
        expect.stringMatching(/^\/#/),
      );
    }
    expect(link("Back to top")).toHaveTextContent("A");
  });

  it("marks the section in view as active", () => {
    setup(
      "/",
      <>
        <div id="home" />
        <div id="work" />
      </>,
    );
    const place = (id: string, top: number) =>
      vi
        .spyOn(document.getElementById(id)!, "getBoundingClientRect")
        .mockReturnValue({ top } as DOMRect);
    place("home", -900);
    place("work", 10);
    vi.spyOn(document.documentElement, "scrollHeight", "get").mockReturnValue(
      5000,
    );
    fireEvent.scroll(window);
    expect(link("Work")).toHaveAttribute("aria-current", "location");
    expect(link("Home")).not.toHaveAttribute("aria-current");
    vi.restoreAllMocks();
  });

  it("marks Resume active on the certificates page", () => {
    setup("/certificates");
    expect(link("Resume")).toHaveAttribute("aria-current", "location");
  });

  it("adds a shadow past 100px of scroll", () => {
    setup("/");
    const pill = screen.getByTestId("navbar-pill");
    expect(pill.className).not.toContain("shadow-");
    window.scrollY = 101;
    fireEvent.scroll(window);
    expect(pill.className).toContain("shadow-");
  });
});
