# Portfolio Redesign Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Replace the portfolio with a dark single page with a Greco-Roman statue hero and current projects.

**Architecture:** One component per section under `src/sections/`, all copy and links in `src/content.ts`, restyled routes for certificates and degree.

**Tech Stack:** React 18, Vite 5, TypeScript, Tailwind 3, GSAP, Framer Motion, React Router 6, Vitest + Testing Library.

**Spec:** `docs/superpowers/specs/2026-12-22-portfolio-redesign-design.md`

## Global Constraints

- GitHub Pages base and router basename `/3D_Portfolio/`.
- All images local; no third-party video hotlinks.
- Fonts: Inter 300-700, Instrument Serif italic 400.
- HSL tokens: bg `0 0% 4%`, surface `0 0% 8%`, text `0 0% 96%`, muted `0 0% 53%`, stroke `0 0% 12%`; accent `linear-gradient(90deg,#89AACC 0%,#4E85BF 100%)`.
- No placeholder name, city, statistics or testimonials.
- Motion reduced under `prefers-reduced-motion`.

## Review Focus

1. Reduced motion on: loader finishes at once, all content visible.
2. 375px screen: navbar fits, flag bearer stays in the hero crop.
3. `/3D_Portfolio/certificates` opened directly: page loads, not a 404.
4. EmailJS variables missing: form says it cannot send and offers email, if set.
5. Nav link used on `/certificates`: goes home, then scrolls to the section.

---

### Task 1: TypeScript, tokens and test setup

**Files:** Create `tsconfig.json`, `src/test/setup.ts`; modify `package.json`, `vite.config.js`, `tailwind.config.js`, `src/index.css`, `index.html`.

**Produces:** colours `bg`, `surface`, `text-primary`, `muted`, `stroke`; fonts `font-body`, `font-display`; class `.accent-gradient`; keyframes `scroll-down`, `role-fade-in`, `gradient-shift` as in the spec's source prompt (1.5s, 0.4s, 6s); scripts `test`, `typecheck`.

- [ ] Install `gsap tailwindcss-animate` and dev `typescript vitest jsdom @testing-library/react @testing-library/jest-dom`.
- [ ] Add the config, tokens and keyframes above; Tailwind content includes `ts,tsx`.
- [ ] Run `npm run typecheck && npm run build`. Expected: both pass.
- [ ] Commit.

### Task 2: Content and project images

**Files:** Create `src/content.ts`, `src/content.test.ts`, `src/assets/reckoning.webp`, `src/assets/encoredrop.png`, `src/assets/hero-statues.webp`.

**Produces:** `projects: {name: string; description: string; tags: string[]; image: string; github: string; live?: string}[]`; `roles: string[]`; `navLinks: {id: 'home'|'work'|'resume'|'contact'; label: string}[]`; `contactEmail: string` (empty until supplied); `socials: {label: string; href: string}[]`.

- [ ] Failing test: names equal `['Momento','Reckoning','EncoreDrop']`; `socials` includes `https://github.com/addy1811`; no project name is `Sketchify`.
- [ ] Copy screenshot 1 to Reckoning, screenshot 2 to EncoreDrop, Figma node `1:2` of file `yysMtvJIvr3daGZnFnpSml` to hero.
- [ ] Write content: Momento links unchanged; repos `addy1811/Reckoning`, `addy1811/Encoredrop`, descriptions from their READMEs; roles from the current four services.
- [ ] `npm test` passes; commit.

### Task 3: Loader and navbar

**Files:** Create `src/sections/LoadingScreen.tsx`, `Navbar.tsx`, `src/hooks/useReducedMotion.ts`, tests beside them.

**Produces:** `LoadingScreen({onComplete: () => void})`, `Navbar()`, `useReducedMotion(): boolean`.

- [ ] Failing tests: reduced motion calls `onComplete` without the 2700ms count (Review 1); clicking "Work" on `/certificates` navigates to `/` with hash `#work` (Review 5).
- [ ] Implement: rAF counter 000-100 over 2700ms, words Design/Create/Inspire every 900ms, 400ms exit delay; floating pill with logo "A", Home, Work, Resume, Say hi, shadow past 100px scroll.
- [ ] Tests pass; commit.

### Task 4: Hero

**Files:** Create `src/sections/Hero.tsx`, `src/components/LightRays.tsx`, `Hero.test.tsx`.

- [ ] Failing test: renders heading "Aditya", buttons "See Works" and "Reach out".
- [ ] Implement: artwork `object-cover object-center`, bottom fade, CSS light rays and canvas dust from the top centre, pointer parallax, GSAP entrance (name 1.2s, others blur-in 1s stagger 0.1), role change every 2s, scroll indicator. Effects off under reduced motion.
- [ ] Screenshot at 1440x900 and 375x812: statues lit, text readable, flag bearer visible (Review 2). Commit.

### Task 5: Projects

**Files:** Create `src/sections/Works.tsx`, `Works.test.tsx`.

- [ ] Failing test: three cards, each with a GitHub link; only Momento has a live link.
- [ ] Implement bento grid with spans 7/5/12, halftone overlay, hover blur and "View — *Title*" pill; links usable on touch. Commit.

### Task 6: About, video, contact and footer

**Files:** Create `src/sections/About.tsx`, `Interview.tsx`, `Contact.tsx`, `Contact.test.tsx`.

- [ ] Failing test: with no EmailJS variables, submit shows "can't send"; email link rendered only when `contactEmail` is non-empty (Review 4).
- [ ] Implement: About text and skills as a text/icon grid; existing `video1.mp4` with `preload="none"`; marquee "BUILDING THE FUTURE • " x10 (xPercent -50, 40s), form sending `to_email: contactEmail`, socials, green "Available for projects" dot. Remove the `jsmastery` recipient. Commit.

### Task 7: Routes, restyle and cleanup

**Files:** Create `src/App.tsx`, `src/main.tsx`; restyle `Certificates`, `Degree`; delete old components, canvases, unused assets, `public/desktop_pc`, `public/planet`, and three.js dependencies.

- [ ] Add a `postbuild` script copying `dist/index.html` to `dist/404.html` (Review 3).
- [ ] Wire loader and sections; page transitions; back link goes to `/`.
- [ ] Run `npm test && npm run typecheck && npm run lint && npm run build`; `dist/404.html` exists. Expected: all pass.
- [ ] Browser check of every section and both routes at both widths. Commit.
