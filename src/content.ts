import encoredrop from "./assets/encoredrop.png";
import momento from "./assets/momento.webp";
import reckoning from "./assets/reckoning.webp";
import html from "./assets/tech/html.png";
import css from "./assets/tech/css.png";
import javascript from "./assets/tech/javascript.png";
import typescript from "./assets/tech/typescript.png";
import reactjs from "./assets/tech/reactjs.png";
import redux from "./assets/tech/redux.png";
import tailwind from "./assets/tech/tailwind.png";
import nodejs from "./assets/tech/nodejs.png";
import mongodb from "./assets/tech/mongodb.png";
import threejs from "./assets/tech/threejs.svg";
import git from "./assets/tech/git.png";
import figma from "./assets/tech/figma.png";
import docker from "./assets/tech/docker.png";

export interface Project {
  name: string;
  description: string;
  tags: string[];
  image: string;
  github: string;
  live?: string;
}

export const projects: Project[] = [
  {
    name: "Momento",
    description:
      "A memory storage web app for capturing, organizing and preserving personal moments such as trips, events and special memories.",
    tags: ["React", "Cloudinary", "Vercel"],
    image: momento,
    github: "https://github.com/addy1811/momento",
    live: "https://momento-ebon-phi.vercel.app",
  },
  {
    name: "Reckoning",
    description:
      "Chases overdue invoices with an AI agent that only proposes actions. The backend decides whether each one runs, records every step, checks what really happened and can undo a whole run.",
    tags: ["FastAPI", "Python", "React", "TypeScript"],
    image: reckoning,
    github: "https://github.com/addy1811/Reckoning",
  },
  {
    name: "EncoreDrop",
    description:
      "A concert ticket flash-drop platform built as Java microservices, simulating thousands of users competing for limited seats. It uses a virtual waiting room, distributed locking and a Kafka-driven saga for order fulfillment.",
    tags: ["Java", "Spring Boot", "Kafka", "Redis", "React"],
    image: encoredrop,
    github: "https://github.com/addy1811/Encoredrop",
  },
];

export const roles: string[] = [
  "Web Developer",
  "React Native Developer",
  "Backend Developer",
  "Digital Marketer",
];

export const navLinks: {
  id: "home" | "work" | "resume" | "contact";
  label: string;
}[] = [
  { id: "home", label: "Home" },
  { id: "work", label: "Work" },
  { id: "resume", label: "Resume" },
  { id: "contact", label: "Say hi" },
];

// Empty until an address is supplied.
export const contactEmail: string = "adityamewar061@gmail.com";

export const socials: { label: string; href: string }[] = [
  { label: "GitHub", href: "https://github.com/addy1811" },
];

export const about: string =
  "I'm a skilled software developer with experience in JavaScript, and expertise in frameworks like React, Node.js, and Three.js. I'm a quick learner and collaborate closely with clients to create efficient, scalable, and user-friendly solutions that solve real-world problems. Let's work together to bring your ideas to life!";

// `invert` is for black artwork, which would vanish on the dark background.
export const skills: { name: string; icon: string; invert?: boolean }[] = [
  { name: "HTML 5", icon: html },
  { name: "CSS 3", icon: css },
  { name: "JavaScript", icon: javascript },
  { name: "TypeScript", icon: typescript },
  { name: "React JS", icon: reactjs },
  { name: "Redux Toolkit", icon: redux },
  { name: "Tailwind CSS", icon: tailwind },
  { name: "Node JS", icon: nodejs },
  { name: "MongoDB", icon: mongodb },
  { name: "Three JS", icon: threejs, invert: true },
  { name: "Git", icon: git },
  { name: "Figma", icon: figma },
  { name: "Docker", icon: docker },
];
