import { describe, expect, it } from "vitest";
import { contactEmail, navLinks, projects, roles, socials } from "./content";

describe("content", () => {
  it("lists the current projects in order, without Sketchify", () => {
    const names = projects.map((p) => p.name);
    expect(names).toEqual(["Momento", "Reckoning", "EncoreDrop"]);
    expect(names).not.toContain("Sketchify");
  });

  it("gives every project a description, tags, image and repo", () => {
    for (const p of projects) {
      expect(p.description).not.toBe("");
      expect(p.tags.length).toBeGreaterThan(0);
      expect(p.image).toBeTruthy();
      expect(p.github).toMatch(/^https:\/\/github\.com\/addy1811\//);
    }
  });

  it("links to GitHub only", () => {
    expect(socials).toEqual([
      { label: "GitHub", href: "https://github.com/addy1811" },
    ]);
  });

  it("has the roles, nav links and contact email", () => {
    expect(roles).toEqual([
      "Web Developer",
      "Software Engineer",
      "Backend Engineer",
    ]);
    expect(navLinks.map((l) => l.id)).toEqual([
      "home",
      "work",
      "resume",
      "contact",
    ]);
    expect(contactEmail).toBe("adityamewar061@gmail.com");
  });
});
