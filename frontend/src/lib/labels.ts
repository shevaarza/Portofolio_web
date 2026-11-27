import type { ImplementationState, ProjectCategory, ProjectStatus } from "@/types";

export const categoryLabels: Record<ProjectCategory, string> = {
  ai_ml: "AI / Machine Learning",
  computer_vision: "Computer Vision",
  web: "Web Development",
};

export const statusLabels: Record<ProjectStatus, string> = {
  planned: "Planned",
  in_progress: "In progress",
  prototype: "Prototype",
  experimental: "Experimental",
  completed: "Completed",
  archived: "Archived",
};

export const stateLabels: Record<ImplementationState, string> = {
  implemented: "Implemented",
  in_progress: "In progress",
  planned: "Planned",
  simulated: "Simulated data",
  not_implemented: "Not implemented",
  unverified: "To be confirmed",
};
