import { SectionLabel } from "./SectionLabel";

type Tool = { name: string; mark: string };
type ToolGroup = { label: string; tools: Tool[] };

const capabilityGroups: ToolGroup[] = [
  {
    label: "01 / PROGRAMMING LANGUAGES",
    tools: [
      { name: "TypeScript", mark: "TS" },
      { name: "JavaScript", mark: "JS" },
      { name: "Python", mark: "PY" },
      { name: "C", mark: "C" },
      { name: "C++", mark: "C++" },
      { name: "Java", mark: "J" }
    ]
  },
  {
    label: "02 / EMBEDDED & ROBOTICS",
    tools: [
      { name: "Arduino", mark: "A" },
      { name: "ESP32", mark: "32" },
      { name: "Raspberry Pi", mark: "π" },
      { name: "OpenCV", mark: "CV" },
      { name: "Sensor integration", mark: "S" }
    ]
  },
  {
    label: "03 / WEB & APPLICATIONS",
    tools: [
      { name: "React", mark: "R" },
      { name: "Vite", mark: "V" },
      { name: "Flask", mark: "F" },
      { name: "Firebase", mark: "FB" },
      { name: "Firestore", mark: "FS" },
      { name: "Capacitor", mark: "C" }
    ]
  },
  {
    label: "04 / ENGINES & TOOLS",
    tools: [
      { name: "Unity", mark: "U" },
      { name: "Blender", mark: "B" },
      { name: "Tinkercad", mark: "T" },
      { name: "Roblox Studio", mark: "RB" },
      { name: "Canva", mark: "CA" }
    ]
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
            <div className="cap-group" key={group.label}>
              <span className="tool-group-label">{group.label}</span>
              <div className="tool-grid">
                {group.tools.map((tool) => (
                  <div className="tool-item" key={tool.name}>
                    <span className="tool-icon" aria-hidden="true">{tool.mark}</span>
                    <span>{tool.name}</span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
