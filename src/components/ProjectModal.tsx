import { useEffect, useRef, useState } from "react";
import type { Project } from "../types/project";
import { DetailBlock } from "./DetailBlock";
import { MediaGallery } from "./MediaGallery";

type ProjectModalProps = {
  project: Project;
  onClose: () => void;
  onPreviousProject: () => void;
  onNextProject: () => void;
};

export function ProjectModal({
  project,
  onClose,
  onPreviousProject,
  onNextProject
}: ProjectModalProps) {
  const [mediaIndex, setMediaIndex] = useState(0);
  const [tab, setTab] = useState<"overview" | "specs">("overview");
  const modalRef = useRef<HTMLElement | null>(null);
  const closeButtonRef = useRef<HTMLButtonElement | null>(null);

  useEffect(() => {
    setMediaIndex(0);
    setTab("overview");
  }, [project.id]);

  // Manage body scroll and restore focus only when the modal unmounts.
  useEffect(() => {
    const previousFocus =
      document.activeElement instanceof HTMLElement ? document.activeElement : null;
    const previousOverflow = document.body.style.overflow;
    const frame = window.requestAnimationFrame(() => closeButtonRef.current?.focus());

    document.body.style.overflow = "hidden";

    return () => {
      window.cancelAnimationFrame(frame);
      document.body.style.overflow = previousOverflow;
      previousFocus?.focus();
    };
  }, []);

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      const target = event.target as HTMLElement | null;
      const isTypingTarget =
        target?.tagName === "INPUT" ||
        target?.tagName === "TEXTAREA" ||
        target?.isContentEditable;

      if (event.key === "Escape") {
        event.preventDefault();
        onClose();
        return;
      }

      if (!isTypingTarget && event.key === "ArrowRight" && project.media.length > 1) {
        event.preventDefault();
        setMediaIndex((index) => (index + 1) % project.media.length);
      }

      if (!isTypingTarget && event.key === "ArrowLeft" && project.media.length > 1) {
        event.preventDefault();
        setMediaIndex(
          (index) => (index - 1 + project.media.length) % project.media.length
        );
      }

      if (event.key === "Tab") {
        const modal = modalRef.current;
        const nodes = modal?.querySelectorAll<HTMLElement>(
          'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])'
        );
        const focusable = nodes
          ? Array.from(nodes).filter((node) => node.getClientRects().length > 0)
          : [];

        if (focusable.length === 0) return;

        const first = focusable[0];
        const last = focusable[focusable.length - 1];

        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault();
          last.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault();
          first.focus();
        }
      }
    };

    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [onClose, project.media.length]);

  const previousMedia = () => {
    if (project.media.length < 2) return;
    setMediaIndex((index) => (index - 1 + project.media.length) % project.media.length);
  };

  const nextMedia = () => {
    if (project.media.length < 2) return;
    setMediaIndex((index) => (index + 1) % project.media.length);
  };

  return (
    <div
      className="modal-backdrop"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <section
        className="project-modal"
        ref={modalRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby="modal-title"
        tabIndex={-1}
      >
        <header className="modal-head">
          <div className="modal-heading">
            <span>PROJECT / {project.id}</span>
            <b>{project.title}</b>
          </div>
          <div className="modal-controls">
            <button
              type="button"
              onClick={onPreviousProject}
              aria-label="Previous project"
              title="Previous project"
            >
              ←
            </button>
            <button
              type="button"
              onClick={onNextProject}
              aria-label="Next project"
              title="Next project"
            >
              →
            </button>
            <button
              type="button"
              ref={closeButtonRef}
              onClick={onClose}
              aria-label="Close project"
              title="Close project"
            >
              ×
            </button>
          </div>
        </header>

        <div className="modal-layout">
          <MediaGallery
            media={project.media}
            activeIndex={mediaIndex}
            onSelect={setMediaIndex}
            onPrevious={previousMedia}
            onNext={nextMedia}
          />

          <div className="modal-content">
            <div className="modal-kicker">
              <span>{project.category}</span>
              <span>{project.status}</span>
            </div>
            <h2 id="modal-title">{project.title}</h2>
            <p className="modal-summary">{project.summary}</p>

            <div className="tab-switch" role="tablist" aria-label="Project detail view">
              <button
                className={tab === "overview" ? "active" : ""}
                type="button"
                onClick={() => setTab("overview")}
                role="tab"
                aria-selected={tab === "overview"}
                aria-controls="project-detail-panel"
                id="overview-tab"
              >
                OVERVIEW
              </button>
              <button
                className={tab === "specs" ? "active" : ""}
                type="button"
                onClick={() => setTab("specs")}
                role="tab"
                aria-selected={tab === "specs"}
                aria-controls="project-detail-panel"
                id="specs-tab"
              >
                SPECS / EVIDENCE
              </button>
            </div>

            {tab === "overview" ? (
              <div
                className="detail-sections"
                id="project-detail-panel"
                role="tabpanel"
                aria-labelledby="overview-tab"
              >
                <DetailBlock number="01" title="Project snapshot" text={project.overview} />
                <DetailBlock number="02" title="The problem" text={project.problem} />
                <DetailBlock number="03" title="Implementation" text={project.implementation} />
                <DetailBlock number="04" title="Engineering focus" text={project.focus} />
                {project.role && (
                  <DetailBlock number="05" title="My role" text={project.role} />
                )}
              </div>
            ) : (
              <div
                className="detail-sections"
                id="project-detail-panel"
                role="tabpanel"
                aria-labelledby="specs-tab"
              >
                <div className="detail-block">
                  <span>05 / PROJECT RECORD</span>
                  <ul>
                    {project.proof.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </div>
                <div className="detail-block">
                  <span>06 / TECHNOLOGIES & TOOLS</span>
                  <div className="chips">
                    {project.stack.map((item) => (
                      <b key={item}>{item}</b>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {project.repo && (
              <a className="repo-link" href={project.repo} target="_blank" rel="noreferrer">
                OPEN REPOSITORY ↗
              </a>
            )}
          </div>
        </div>
      </section>
    </div>
  );
}
