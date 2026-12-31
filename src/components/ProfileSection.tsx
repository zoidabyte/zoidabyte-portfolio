import { SectionLabel } from "./SectionLabel";

export function ProfileSection() {
  return (
    <section className="intro section-wrap" id="about">
      <SectionLabel number="01">PROFILE / OVERVIEW</SectionLabel>
      <div className="intro-grid">
        <h2>
          I like working
          <br />
          <i>close to the system.</i>
        </h2>
        <div>
          <p className="large-copy">
            I enjoy figuring out how things work, then building the hardware
            and software needed to make an idea useful.
          </p>
          <p className="muted-copy">
            My projects range from sensor-driven robotics and embedded control
            to Android applications and web-based tools. I pay attention to the
            full path: what the system senses, what it decides, and what a
            person can do with the result.
          </p>
        </div>
      </div>
    </section>
  );
}
