import { act, render, screen, within } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { projects } from "../content";
import { stubReducedMotion } from "../test/matchMedia";
import Works from "./Works";

const cards = () => screen.getAllByRole("article");
const heading = () => screen.getByRole("heading", { level: 2 });

describe("Works", () => {
  // jsdom has no IntersectionObserver; nothing ever scrolls into view.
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

  it("introduces the #work section", () => {
    render(<Works />);
    expect(heading()).toHaveTextContent("Featured projects");
    expect(heading().closest("section")).toHaveAttribute("id", "work");
    expect(screen.getByText("Selected Work")).toBeInTheDocument();
    expect(
      screen.getByRole("link", { name: "View all work" }),
    ).toHaveAttribute("href", "https://github.com/addy1811?tab=repositories");
  });

  it("shows each project's title, description, tags and image", () => {
    render(<Works />);
    expect(cards()).toHaveLength(3);
    projects.forEach((project, i) => {
      const card = within(cards()[i]);
      expect(
        card.getByRole("heading", { level: 3, name: project.name }),
      ).toBeInTheDocument();
      expect(card.getByText(project.description)).toBeInTheDocument();
      for (const tag of project.tags) {
        expect(card.getByText(tag)).toBeInTheDocument();
      }
      expect(card.getByRole("img")).toHaveAttribute("src", project.image);
    });
  });

  it("links every card to GitHub and only Momento to a live site", () => {
    render(<Works />);
    projects.forEach((project, i) => {
      expect(
        within(cards()[i]).getByRole("link", {
          name: `${project.name} on GitHub`,
        }),
      ).toHaveAttribute("href", project.github);
    });
    const live = screen.getAllByRole("link", { name: /live site/i });
    expect(live).toHaveLength(1);
    expect(live[0]).toHaveAccessibleName("Momento live site");
    expect(live[0]).toHaveAttribute("href", projects[0].live);
  });

  it("lays the cards out in 7, 5 and 12 columns", () => {
    render(<Works />);
    ["md:col-span-7", "md:col-span-5", "md:col-span-12"].forEach((span, i) =>
      expect(cards()[i].parentElement).toHaveClass(span),
    );
  });

  it("waits for scrolling before revealing content", () => {
    render(<Works />);
    expect(cards()[0].parentElement?.style.opacity).toBe("0");
  });

  it("shows everything at once under reduced motion", () => {
    stubReducedMotion(true);
    render(<Works />);
    for (const element of [heading(), ...cards()]) {
      expect(element.closest("[style*='opacity']")).toBeNull();
    }
  });

  it("reveals content if reduced motion is turned on", () => {
    const setReduced = stubReducedMotion(false);
    render(<Works />);
    act(() => setReduced(true));
    expect(cards()[0].closest("[style*='opacity']")).toBeNull();
  });
});
