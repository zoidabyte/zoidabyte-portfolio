import { useCallback, useState } from "react";
import { CapabilitiesSection } from "./components/CapabilitiesSection";
import { ContactSection } from "./components/ContactSection";
import { Hero } from "./components/Hero";
import { ProfileSection } from "./components/ProfileSection";
import { ProjectGrid } from "./components/ProjectGrid";
import { ProjectModal } from "./components/ProjectModal";
import { RecognitionSection } from "./components/RecognitionSection";
import { SiteFooter } from "./components/SiteFooter";
import { SiteHeader } from "./components/SiteHeader";
import { projects } from "./data/projects";
import type { Project } from "./types/project";

/** Page composition and selected-project state live here; project copy does not. */
function App() {
  const [activeProjectId, setActiveProjectId] = useState<string | null>(null);
  const activeProject = projects.find((project) => project.id === activeProjectId) ?? null;

  const openProject = useCallback((project: Project) => {
    setActiveProjectId(project.id);
  }, []);

  const closeProject = useCallback(() => {
    setActiveProjectId(null);
  }, []);

  const moveProject = useCallback((direction: -1 | 1) => {
    setActiveProjectId((currentId) => {
      if (!currentId) return currentId;
      const currentIndex = projects.findIndex((project) => project.id === currentId);
      const nextIndex = (currentIndex + direction + projects.length) % projects.length;
      return projects[nextIndex].id;
    });
  }, []);

  return (
    <div className="site-shell" id="top">
      <SiteHeader />
      <main>
        <Hero />
        <ProfileSection />
        <ProjectGrid projects={projects} onOpen={openProject} />
        <RecognitionSection />
        <CapabilitiesSection />
        <ContactSection />
      </main>
      <SiteFooter />

      {activeProject && (
        <ProjectModal
          project={activeProject}
          onClose={closeProject}
          onPreviousProject={() => moveProject(-1)}
          onNextProject={() => moveProject(1)}
        />
      )}
    </div>
  );
}

export default App;
