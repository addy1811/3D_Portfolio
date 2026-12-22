# Portfolio redesign: design

## Intent
Rebuild the portfolio as a dark, cinematic single page with a Greco-Roman hero,
and feature the current projects.

## Goals
- Hero: three marble statues of athletic men reaching toward divine light from
  the sky; one holds a red flag.
- Projects: Momento, Reckoning, EncoreDrop.

## Non-goals and anti-goals
- No made-up content (placeholder name, city, statistics, testimonials).
- No rotatable 3D statues.

## Constraints
- Stays on GitHub Pages under `/3D_Portfolio/`.
- All images are local files; no third-party video hotlinks.
- Readable on phones; motion is reduced for `prefers-reduced-motion`.

## Approaches (artwork)
1. Generated still, animated in code. Realistic and light. **Chosen.**
2. Real 3D models. Rotatable, but hard to source and heavy on phones.
3. Drawn in code. Free, but does not look like sculpture.

## Design
- Stack: React, Vite, Tailwind, TypeScript, GSAP, Framer Motion.
- Tokens: Inter and Instrument Serif; background 4%, surface 8%, text 96%,
  muted 53%, stroke 12%; accent gradient #89AACC to #4E85BF.
- Loader: 000 to 100 counter over 2.7s with rotating words.
- Navbar: floating pill (Home, Work, Resume, Say hi). Resume scrolls to
  certificates and degree links.
- Hero: the artwork full screen with animated light rays, dust and slight
  parallax. Name "Aditya", rotating role line and two buttons sit on the darkened
  lower area. On phones the crop centres on the flag bearer.
- Projects: bento cards. Reckoning and EncoreDrop use the supplied screenshots;
  Momento keeps its image. Sketchify and Stress Monitor are removed.
  Reckoning and EncoreDrop link to their GitHub repos (no live demo found).
- Then: About and skills, mock interview video, contact and footer (marquee,
  form, email button, social links).
- Certificates and degree pages stay, restyled.

## Removed
Testimonials, Journal, Explorations gallery, statistics, and the old 3D computer,
globe, skill balls and star field.

## Open
- Which address the contact form and email button should use.
- Which social profiles besides GitHub to link.

## Left to the builder
Component layout, animation timing not given above, copy for section headers.
