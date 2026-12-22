import About from "../sections/About";
import Contact from "../sections/Contact";
import Hero from "../sections/Hero";
import Interview from "../sections/Interview";
import Works from "../sections/Works";

export default function Home() {
  return (
    <>
      <Hero />
      <Works />
      <About />
      <Interview />
      <Contact />
    </>
  );
}
