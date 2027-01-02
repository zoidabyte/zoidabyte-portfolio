import { SectionLabel } from "./SectionLabel";
import { BrandIcon } from "./BrandIcon";

type Tool = { name: string; slug?: string };
type ToolGroup = { label: string; tools: Tool[] };

const capabilityGroups: ToolGroup[] = [
  {
    label: "01 / PROGRAMMING LANGUAGES",
    tools: [
      { name: "TypeScript", slug: "typescript" },
      { name: "JavaScript", slug: "javascript" },
      { name: "Python", slug: "python" },
      { name: "C", slug: "c" },
      { name: "C++", slug: "cplusplus" },
      { name: "Java", slug: "java" }
    ]
  },
  {
    label: "02 / EMBEDDED & ROBOTICS",
    tools: [
      { name: "Arduino", slug: "arduino" },
      { name: "ESP32", slug: "espressif" },
      { name: "Raspberry Pi", slug: "raspberrypi" },
      { name: "OpenCV", slug: "opencv" },
      { name: "Sensor integration" }
    ]
  },
  {
    label: "03 / WEB & APPLICATIONS",
    tools: [
      { name: "React", slug: "react" },
      { name: "Vite", slug: "vite" },
      { name: "Flask", slug: "flask" },
      { name: "Firebase", slug: "firebase" },
      { name: "Firestore" },
      { name: "Capacitor", slug: "capacitor" }
    ]
  },
  {
    label: "04 / ENGINES & TOOLS",
    tools: [
      { name: "Unity", slug: "unity" },
      { name: "Blender", slug: "blender" },
      { name: "Tinkercad" },
      { name: "Roblox Studio", slug: "roblox" },
      { name: "Canva", slug: "canva" }
    ]
  }
];

export function CapabilitiesSection() {
  return (
    <section className="capabilities section-wrap" id="capabilities">
      <SectionLabel number="04">CAPABILITIES / TOOLING</SectionLabel>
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
                    <span className="tool-icon">
                      <BrandIcon name={tool.name} slug={tool.slug} />
                    </span>
                    <span className="tool-name">{tool.name}</span>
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
