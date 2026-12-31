import { SectionLabel } from "./SectionLabel";

const capabilityGroups = [
  {
    label: "01 / PROGRAMMING",
    tools: "TypeScript · JavaScript · Python · C · C++ · Java"
  },
  {
    label: "02 / EMBEDDED & ROBOTICS",
    tools: "Arduino · ESP32 · Raspberry Pi · OpenCV · Sensor integration"
  },
  {
    label: "03 / WEB & APPLICATIONS",
    tools: "React · Vite · Flask · Firebase · Firestore · Capacitor"
  },
  {
    label: "04 / DESIGN & 3D",
    tools: "Blender · Tinkercad · Unity · Roblox Studio · Canva"
  }
];

export function CapabilitiesSection() {
  return (
    <section className="capabilities section-wrap" id="capabilities">
      <SectionLabel number="03">CAPABILITIES / TOOLING</SectionLabel>
      <div className="cap-grid">
        <h2>
          Tools are
          <br />
          <i>means, not ends.</i>
        </h2>
        <div className="cap-list">
          {capabilityGroups.map((group) => (
            <div key={group.label}>
              <span>{group.label}</span>
              <p>{group.tools}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
