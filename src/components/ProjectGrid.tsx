import type { Project } from "../types/project";
import { ProjectCard } from "./ProjectCard";
import { SectionLabel } from "./SectionLabel";

type ProjectGridProps = {
  projects: Project[];
  onOpen: (project: Project) => void;
};

export function ProjectGrid({ projects, onOpen }: ProjectGridProps) {
  return (
    <section className="work-section section-wrap" id="work">
      <SectionLabel number="02">PROJECT INDEX / 01—06</SectionLabel>

      <div className="section-heading">
        <div>
          <h2>
            Selected <i>work.</i>
          </h2>
          <p>
            Research, robotics, applications, and interface concepts. Open a
            project record to inspect its implementation, technical evidence, and media.
          </p>
        </div>
        <span className="index-stamp">
          {String(projects.length).padStart(2, "0")}
          <small>PROJECTS</small>
        </span>
      </div>

      <div className="project-grid">
        {projects.map((project) => (
          <ProjectCard key={project.id} project={project} onOpen={onOpen} />
        ))}
      </div>
    </section>
  );
}
