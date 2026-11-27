export type ProjectCategory = "ai_ml" | "computer_vision" | "web";
export type ProjectStatus =
  | "planned"
  | "in_progress"
  | "prototype"
  | "experimental"
  | "completed"
  | "archived";
export type ImplementationState =
  | "implemented"
  | "in_progress"
  | "planned"
  | "simulated"
  | "not_implemented"
  | "unverified";

export interface ImplementationItem {
  label: string;
  state: ImplementationState;
  note?: string;
}
export interface EvaluationResult {
  label: string;
  value: string;
  note?: string;
}
export interface Screenshot {
  url: string;
  alt: string;
}

export interface ProjectSummary {
  title: string;
  slug: string;
  short_description: string;
  category: ProjectCategory;
  technologies: string[];
  status: ProjectStatus;
  thumbnail: string;
  repository_url: string;
  demo_url: string;
  featured: boolean;
  display_order: number;
}

export interface ProjectDetail extends ProjectSummary {
  description: string;
  problem_statement: string;
  objectives: string[];
  contribution: string;
  dataset_preprocessing: string;
  architecture: string;
  workflow: string;
  implementation_status: ImplementationItem[];
  evaluation_results: EvaluationResult[];
  challenges: string;
  screenshots: Screenshot[];
  created_at: string;
  updated_at: string;
}

export interface Paginated<T> {
  count: number;
  next: string | null;
  previous: string | null;
  results: T[];
}

export interface ApiErrorBody {
  error: { code: string; message: string; details?: Record<string, string[]> };
}

export type Result<T> = { ok: true; data: T } | { ok: false; message: string };

export interface ContactPayload {
  name: string;
  email: string;
  subject: string;
  message: string;
  website?: string;
}
