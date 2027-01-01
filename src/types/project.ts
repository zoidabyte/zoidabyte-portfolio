export type ProjectMedia = {
  src: string;
  label: string;
  alt: string;
  kind?: "image" | "video";
};

/** One record powers the project card, overview, specs, links, and media gallery. */
export type Project = {
  id: string;
  title: string;
  category: string;
  status: string;
  year: string;
  summary: string;
  overview: string;
  problem: string;
  implementation: string;
  focus: string;
  role?: string;
  proof: string[];
  stack: string[];
  repo?: string;
  live?: string;
  media: ProjectMedia[];
};
