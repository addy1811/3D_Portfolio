import video from "../assets/video/video1.mp4";
import Reveal from "../components/Reveal";
import SectionHeading from "../components/SectionHeading";
import { useReducedMotion } from "../hooks/useReducedMotion";

export default function Interview() {
  const reduced = useReducedMotion();
  return (
    <section id="interview" className="bg-bg py-12 md:py-16">
      <div className="mx-auto max-w-[1200px] px-6 md:px-10 lg:px-16">
        <Reveal reduced={reduced}>
          <SectionHeading eyebrow="Video">
            Mock <em className="font-display">Interview</em>
          </SectionHeading>
          <div className="mt-8 overflow-hidden rounded-3xl border border-stroke bg-surface">
            <video
              src={video}
              title="Mock Interview"
              controls
              playsInline
              preload="none"
              className="aspect-video w-full"
            />
          </div>
        </Reveal>
      </div>
    </section>
  );
}
