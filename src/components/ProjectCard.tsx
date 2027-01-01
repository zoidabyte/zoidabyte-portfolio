import type { Project } from "../types/project";

type ProjectCardProps = {
  project: Project;
  onOpen: (project: Project) => void;
};

export function ProjectCard({ project, onOpen }: ProjectCardProps) {
  const cardImage = project.media.find((item) => item.kind !== "video");

  return (
    <button
      className="project-card"
      type="button"
      onClick={() => onOpen(project)}
      aria-label={`Open ${project.title} case study`}
      aria-haspopup="dialog"
    >
      <div className="card-media">
        {cardImage ? (
          <img
            className={project.id === "02" && cardImage.label === "Safe to spend" ? "safe-to-spend-image" : undefined}
            src={cardImage.src}
            alt={cardImage.alt}
            loading="lazy"
            decoding="async"
          />
        ) : (
          <div className="abstract-art">
            <span>{project.id}</span>
            <b>{project.status}</b>
            <i>PROJECT RECORD / MEDIA NOT ATTACHED</i>
          </div>
        )}
        <span className={`card-id${project.id === "06" ? " card-id--bench" : ""}`}>FIG. {project.id}</span>
        <span className="card-open" aria-hidden="true">↗</span>
      </div>

      <div className="card-body">
        <div className="card-meta">
          <span>{project.category}</span>
          <span>{project.year}</span>
        </div>
        <span className="card-status">{project.status}</span>
        <h3>{project.title}</h3>
        <p>{project.summary}</p>
        <div className="card-foot">
          <span>{project.stack.slice(0, 3).join(" / ")}</span>
          <span>INSPECT ↗</span>
        </div>
      </div>
    </button>
  );
}
