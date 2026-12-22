import encoredrop from "./assets/encoredrop.png";
import momento from "./assets/momento.png";
import reckoning from "./assets/reckoning.webp";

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
export const contactEmail: string = "";

export const socials: { label: string; href: string }[] = [
  { label: "GitHub", href: "https://github.com/addy1811" },
];
