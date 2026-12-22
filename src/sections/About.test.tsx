import { render, screen, within } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { skills } from "../content";
import { stubReducedMotion } from "../test/matchMedia";
import About from "./About";

const renderAbout = () =>
  render(
    <MemoryRouter>
      <About />
    </MemoryRouter>,
  );

describe("About", () => {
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

  it("is the #resume section with the introduction", () => {
    renderAbout();
    const heading = screen.getByRole("heading", { level: 2 });
    expect(heading.closest("section")).toHaveAttribute("id", "resume");
    expect(
      screen.getByText(/skilled software developer/),
    ).toBeInTheDocument();
  });

  it("links to the certificates and degree pages", () => {
    renderAbout();
    expect(
      screen.getByRole("link", { name: /certificates/i }),
    ).toHaveAttribute("href", "/certificates");
    expect(screen.getByRole("link", { name: /degree/i })).toHaveAttribute(
      "href",
      "/degree",
    );
  });

  it("lists every skill as an icon with its name", () => {
    renderAbout();
    const items = within(
      screen.getByRole("list", { name: "Skills" }),
    ).getAllByRole("listitem");
    expect(items.map((li) => li.textContent)).toEqual(
      skills.map((s) => s.name),
    );
    expect(skills).toHaveLength(13);
    items.forEach((li, i) =>
      expect(li.querySelector("img")).toHaveAttribute("src", skills[i].icon),
    );
  });

  it("inverts the black Three JS icon so it shows on the dark tile", () => {
    const { container } = renderAbout();
    const inverted = container.querySelectorAll("img.invert");
    expect(inverted).toHaveLength(1);
    expect(inverted[0].parentElement).toHaveTextContent("Three JS");
  });

  it("shows everything at once under reduced motion", () => {
    stubReducedMotion(true);
    const { container } = renderAbout();
    expect(container.querySelector("[style*='opacity']")).toBeNull();
  });
});
